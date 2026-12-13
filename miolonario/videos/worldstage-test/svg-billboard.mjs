import * as THREE from './assets/runtime/three.module.js';

// The source uses only groups, paths, rounded rectangles and ellipses.
// Compile those primitives once, preserving inherited paint and document order.
function compileShape(node) {
  const number = name => Number(node.getAttribute(name));
  switch (node.localName) {
    case 'path':
      return new Path2D(node.getAttribute('d'));
    case 'rect': {
      const path = new Path2D();
      path.roundRect(number('x'), number('y'), number('width'), number('height'), number('rx'));
      return path;
    }
    case 'ellipse': {
      const path = new Path2D();
      path.ellipse(number('cx'), number('cy'), number('rx'), number('ry'), 0, 0, Math.PI * 2);
      return path;
    }
    default:
      throw new Error(`Elemento SVG não suportado: ${node.localName}`);
  }
}

const paintAttributes = {
  fill: 'fill', stroke: 'stroke', 'stroke-width': 'lineWidth',
  'stroke-linejoin': 'lineJoin', 'stroke-linecap': 'lineCap',
};

export function createSvgBillboard(source, pivots, { height, sole, paddingX = 0, resolution = 2 }) {
  const svg = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
  if (svg.localName !== 'svg') throw new Error('SVG inválido');
  const [left, top, width, viewHeight] = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  const joints = Object.fromEntries(Object.keys(pivots).map(id => [id, 0]));
  const found = new Set();

  function compile(node, parentPaint) {
    if (node.hasAttribute('transform')) throw new Error('Transformação SVG de origem não suportada');
    const paint = { ...parentPaint };
    for (const [attribute, property] of Object.entries(paintAttributes)) {
      if (node.hasAttribute(attribute)) paint[property] = node.getAttribute(attribute);
    }
    const { id } = node;
    const pivot = Object.hasOwn(pivots, id) ? pivots[id] : null;
    if (pivot) {
      if (found.has(id)) throw new Error(`Junta duplicada: ${id}`);
      found.add(id);
    }
    const children = ['svg', 'g'].includes(node.localName)
      ? [...node.children].map(child => compile(child, paint))
      : null;
    const shape = children ? null : compileShape(node);

    return function draw(ctx) {
      if (pivot) {
        const [x, y] = pivot;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(THREE.MathUtils.degToRad(joints[id]));
        ctx.translate(-x, -y);
      }
      if (children) {
        for (const child of children) child(ctx);
      } else {
        if (paint.fill !== 'none') {
          ctx.fillStyle = paint.fill;
          ctx.fill(shape);
        }
        if (paint.stroke !== 'none') {
          ctx.strokeStyle = paint.stroke;
          ctx.lineWidth = Number(paint.lineWidth);
          ctx.lineJoin = paint.lineJoin;
          ctx.lineCap = paint.lineCap;
          ctx.stroke(shape);
        }
      }
      if (pivot) ctx.restore();
    };
  }

  const draw = compile(svg, { fill: '#000', stroke: 'none', lineWidth: 1, lineJoin: 'miter', lineCap: 'butt' });
  for (const id of Object.keys(pivots)) {
    if (!found.has(id)) throw new Error(`Junta ausente: ${id}`);
  }

  const canvas = document.createElement('canvas');
  const paddedWidth = width + 2 * paddingX;
  canvas.width = paddedWidth * resolution;
  canvas.height = viewHeight * resolution;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const scale = height / (sole - top);
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(paddedWidth * scale, viewHeight * scale),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, alphaTest: 0.01, depthWrite: false }),
  );
  plane.position.y = (sole - top - viewHeight / 2) * scale;
  const actor = new THREE.Group();
  actor.add(plane);

  return {
    actor, joints,
    drawFacing(camera) {
      // Yaw only: the feet stay on the floor when camera elevation changes.
      actor.rotation.y = Math.atan2(camera.position.x - actor.position.x, camera.position.z - actor.position.z);
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(resolution, 0, 0, resolution, (paddingX - left) * resolution, -top * resolution);
      draw(ctx);
      texture.needsUpdate = true;
    },
  };
}
