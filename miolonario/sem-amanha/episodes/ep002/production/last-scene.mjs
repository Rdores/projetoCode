// Restore inside the EP002 document. State is passed in by the host, never fetched during a seek.
export const lastFrame = 4079;
const time = lastFrame / 30;
function pose(o) {
  return [
    ...o.position.toArray(),
    ...o.quaternion.toArray(),
    ...o.scale.toArray(),
    Number(o.visible),
  ];
}
function index(world) {
  const list = [];
  world.traverse((o) => list.push(o));
  return list;
}
function location(o) {
  return o.matrixWorld.toArray().slice(12, 15);
}
export function save(stage) {
  const { world, cam, d, c, A, B, ending, frame, set } = stage;
  frame(time);
  world.updateMatrixWorld(true);
  const list = index(world),
    id = (o) => list.indexOf(o);
  function actor(a) {
    return {
      node: id(a.root),
      xyz: location(a.root),
      rig: id(a.rig),
      bones: Object.fromEntries(
        Object.entries(a.bones).map(([n, o]) => [n, id(o)]),
      ),
    };
  }
  function vehicle(v) {
    return {
      node: id(v.root),
      xyz: location(v.root),
      hinge: id(v.door),
      doorAngle: v.door.rotation.y,
      key: id(v.key),
      horn: id(v.horn),
      seats: 5,
      doors: 4,
    };
  }
  return {
    schema: "sem-amanha/scene/1",
    episode: "ep002",
    frame: lastFrame,
    fps: 30,
    seconds: time,
    day: 1,
    previousChoice: "B",
    choice: null,
    units: "m, Y up",
    camera: {
      node: id(cam),
      xyz: location(cam),
      fov: cam.fov,
      near: cam.near,
      far: cam.far,
      pov: "lucas",
    },
    lights: list
      .filter((o) => o.isLight)
      .map((o) => ({
        node: id(o),
        color: o.color.toArray(),
        intensity: o.intensity,
      })),
    cast: {
      dante: actor(d),
      clara: actor(c),
      mother: actor(ending.woman),
      infected: ending.enemies.map(actor),
    },
    shelter: { P1: id(set.door), P2: id(set.p2), threat: "atrás da P1" },
    cars: {
      A: { ...vehicle(A), driver: "dante", motor: "on", hornPressed: false },
      B: { ...vehicle(B), rearDoor: "open", seatsOccupied: 0 },
    },
    phone: {
      node: id(ending.device),
      owner: "mother",
      heldBy: "lucas",
      contact: "Meu pequeno ♥",
      status: "connected",
      displaySeconds: 38,
      xyz: location(ending.device),
    },
    layout:
      "scene traversal preorder; local [x,y,z,qx,qy,qz,qw,sx,sy,sz,visible]",
    poses: list.map(pose),
  };
}
export function restore(state, stage = window.ep002Stage) {
  if (
    state.schema !== "sem-amanha/scene/1" ||
    state.frame !== lastFrame ||
    !stage
  )
    throw Error("EP002: incompatible checkpoint");
  const { world, cam, renderer, ctx } = stage;
  // Re-evaluate material choices, textures (including the call), fog and skinned bindings.
  stage.frame(state.seconds);
  const list = index(world);
  if (list.length !== state.poses.length || list[state.camera.node] !== cam)
    throw Error("EP002: graph changed");
  state.poses.forEach((p, i) => {
    let o = list[i];
    o.position.fromArray(p);
    o.quaternion.fromArray(p, 3);
    o.scale.fromArray(p, 7);
    o.visible = Boolean(p[10]);
  });
  for (let light of state.lights) {
    let o = list[light.node];
    o.color.fromArray(light.color);
    o.intensity = light.intensity;
  }
  cam.fov = state.camera.fov;
  cam.updateProjectionMatrix();
  world.updateMatrixWorld(true);
  renderer.render(world, cam);
  ctx.drawImage(renderer.domElement, 0, 0);
  return stage;
}
