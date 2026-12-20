import { T, V, pi, H, r, pulse, cl, sin, cos, add, key } from "./kit.mjs";
import { home, street, campus } from "./sets.mjs";
import { bedroom, view, body } from "./pov.mjs";
import { company } from "./acting.mjs";
import { D, L, C, P, Z, move } from "./routes.mjs";
let canvas = document.getElementById("plano"),
  ctx = canvas.getContext("2d", { alpha: false }),
  renderer = new T.WebGLRenderer({
    antialias: false,
    preserveDrawingBuffer: true,
  });
renderer.setSize(720, 1280, false);
let room = new T.Scene(),
  city = new T.Scene(),
  uni = new T.Scene(),
  cam = new T.PerspectiveCamera(69, 9 / 16, 0.018, 74);
let keys = home(room),
  traffic = street(city),
  set = campus(uni),
  cast = company(uni, city, set),
  wake = bedroom(room, cam, keys),
  arms = body(cam);
const text = (str, x, y, size, c = "#fff5de", center = true) => {
  ctx.textAlign = center ? "center" : "left";
  ctx.fillStyle = c;
  ctx.font = `bold ${size}px Arial`;
  ctx.fillText(str, x, y, center ? 576 : 490);
};
function title() {
  ctx.fillStyle = "#101816";
  ctx.fillRect(0, 0, 720, 1280);
  ctx.strokeStyle = "#314438";
  ctx.lineWidth = 4;
  for (let radius of [162, 144]) {
    ctx.beginPath();
    ctx.arc(360, 606, radius, 0, 2 * pi);
    ctx.stroke();
    ctx.setLineDash([4, 14]);
  }
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(360, 491);
  ctx.lineTo(360, 606);
  ctx.lineTo(459, 675);
  ctx.stroke();
  text("M I O L O N Á R I O    A P R E S E N T A", 360, 464, 21, "#aab3a9");
  text("S E M", 360, 582, 74, "#d9dfd6");
  text("AMANHÃ", 360, 689, 121, "#e5eadf");
  text("(minissérie interativa)", 360, 731, 27, "#aab3a9");
  ctx.fillStyle = "#bf4d3f";
  ctx.fillRect(86, 756, 548, 5);
  text("E P I S Ó D I O   0 1", 360, 824, 31);
}
function end(t) {
  ctx.globalAlpha = r(t, 134, 134.37);
  let gr = ctx.createLinearGradient(0, 185, 0, 1110);
  gr.addColorStop(0, "#08171822");
  gr.addColorStop(0.21, "#081718cc");
  gr.addColorStop(1, "#081718ed");
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 720, 1280);
  text("Você é Lucas.", 360, 397, 53);
  text("O que vai fazer?", 360, 459, 53);
  let a = "#ffb93e";
  text("A", 100, 604, 63, a);
  text("Permanecer na universidade", 148, 581, 32, "#fff7e8", false);
  text("e aguardar o resgate.", 148, 625, 32, "#fff7e8", false);
  text("B", 100, 773, 63, a);
  text("Tentar escapar antes que os", 148, 725, 32, "#fff7e8", false);
  text("infectados invadam a sala.", 148, 769, 32, "#fff7e8", false);
  ctx.fillStyle = "#ee6451";
  ctx.fillRect(82, 849, 556, 4);
  text("Comente A ou B.", 360, 937, 45, a);
  text("O destino dos três está", 360, 994, 34);
  text("nas suas mãos.", 360, 1037, 34);
  ctx.globalAlpha = 1;
}
function frame(t, draw = true) {
  if ((t >= 26 && t < 29) || t >= 144.76) {
    ctx.fillStyle = "#030403";
    ctx.fillRect(0, 0, 720, 1280);
    if (t > 26.14 && t < 29) title();
    return;
  }
  let scene = t < 18 ? room : t < 26 ? city : uni;
  if (cam.parent !== scene) scene.add(cam);
  cam.fov =
    t < 15
      ? 62
      : t < 18
        ? 65
        : t < 29
          ? 72
          : 73 -
            16 * pulse(t, 31, 35.98, 0.54) -
            13 * pulse(t, 57.25, 60.37, 0.61) -
            11 * pulse(t, 60.91, 67.18, 0.68) -
            16 * pulse(t, 121, 126.39, 0.72) -
            11 * pulse(t, 114.2, 119.67, 0.46);
  cam.updateProjectionMatrix();
  cam.rotation.set(0, 0, 0);
  let state;
  if (t < 18) {
    wake(t);
    arms(t, 0, 0);
  } else if (t < 26) {
    traffic(t);
    cast.walk(t);
    let z = (t - 18) * 1.33;
    cam.position.set(0.12, 1.631 + 0.023 * sin(t * 12.32), z);
    cam.lookAt(
      ...key(t, [
        [18, 1.3, 1.64, z + 8],
        [20, 2.81, 1.3, z + 7],
        [21.96, 4.21, 1.32, 10],
        [22.69, 4.09, 1.31, 5.51],
        [23.36, 5.7, 1.38, z + 1.29],
        [24.61, 1.76, 1.52, z + 7],
        [26, 0.1, 1.18, z + 6],
      ]),
    );
    arms(t, t * 0.98, 0.68);
  } else {
    set.update(t);
    state = cast.play(t);
    view(cam, t, ...state);
    arms(t, state[0].cycle, cl(state[0].v / 2.73));
  }
  if (draw) {
    renderer.render(scene, cam);
    if (window.fast && t < 134) return renderer.domElement;
    ctx.drawImage(renderer.domElement, 0, 0);
    if (t >= 134) end(t);
  }
  return state;
}
window.capture = (t) => {
  window.fast = true;
  let b = frame(t);
  window.fast = false;
  return (b instanceof HTMLCanvasElement ? b : canvas).toDataURL(
    "image/jpeg",
    0.963,
  );
};
window.paint = frame;
frame(0);
window.done = true;
window.qa = () => {
  let qa = { frames: 0, stance: [], handle: [], continuity: [], seek: [] },
    prev = {};
  for (
    let n = 29 * 30;
    n <= 144 * 30;
    n += n < 69 * 30 || n > 96 * 30 ? 15 : 1
  ) {
    let t = n / 30,
      out = frame(t, false);
    qa.frames++;
    let stats = out.map(({ x, y, z, yaw, v }) =>
      [x, y, z, yaw, v].map((a) => +a.toFixed(3)),
    );
    for (let [j, a] of cast.actors.entries()) {
      if (!a.root.visible) continue;
      stats[j + 1].push(
        +a.root.rotation.y.toFixed(3),
        ...a.bones.Head.getWorldDirection(V())
          .toArray()
          .map((x) => +x.toFixed(3)),
      );
      if (j > 1) continue;
      let m = out[j + 1];
      for (let [i, [foot, q, h]] of a.feet.entries()) {
        let p = foot.getWorldPosition(V()),
          k = j + "-" + i,
          u = (m.cycle + i * 0.5) % 1;
        if (
          m.v > 1 &&
          u < 0.32 &&
          prev[k] &&
          prev[k].n == n - 1 &&
          t > 72 &&
          t < 89
        )
          qa.stance.push([t, k, +p.distanceTo(prev[k].p).toFixed(5), m.stairs]);
        prev[k] = u < 0.32 ? { p, n } : null;
      }
      if (j == 0 && ((t >= 90 && t <= 91.1) || (t >= 94.35 && t <= 95.45)))
        qa.handle.push([
          t,
          +a.bones.hand_l
            .getWorldPosition(V())
            .distanceTo(
              set.handle.localToWorld(
                V(t < 92 ? -0.15 : 0.15, t < 92 ? 0 : 0.04, -0.076),
              ),
            )
            .toFixed(3),
        ]);
    }
    if (n % 30 === 0)
      qa.continuity.push([t, stats, +set.door.rotation.y.toFixed(3)]);
  }
  let hashes = {};
  for (let t of [80, 114, 32, 67.3, 123, 94.7, 32, 123, 80, 67.3, 114, 94.7]) {
    frame(t);
    let data = ctx.getImageData(0, 0, 720, 1280).data,
      h = 0;
    for (let i = 0; i < data.length; i += 47) h = (h * 31 + data[i]) | 0;
    if (hashes[t] != null) qa.seek.push([t, h === hashes[t]]);
    hashes[t] = h;
  }
  return qa;
};
