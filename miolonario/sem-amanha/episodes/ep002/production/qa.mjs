export function audit() {
  const { d, c, set, cam, A, B, left, right, ending, world, frame } =
    window.ep002Stage;
  const report = { seeks: [], contacts: [], legs: [], display: [] };
  const xyz = (obj) => obj.getWorldPosition(cam.position.clone());
  function contact(t, label, a, b) {
    frame(t);
    world.updateMatrixWorld(true);
    const distance = xyz(a).distanceTo(xyz(b));
    report.contacts.push({ t, label, centresCm: +(100 * distance).toFixed(2) });
  }
  contact(4.8, "D/P2", d.bones.hand_r, set.latch);
  for (let t of [73.82, 76.28, 81.04])
    contact(t, "D/ignition", d.bones.hand_r, A.key.children[1]);
  contact(90.41, "L/rear-door", left.palm, B.handle);
  contact(106.72, "C/L", c.bones.hand_r, left.palm);
  contact(115.5, "D/horn", d.bones.hand_l, A.horn);
  for (let t of [35, 35.32, 35.67, 36, 36.31, 36.7, 37.04, 37.36]) {
    frame(t);
    report.legs.push({
      t,
      feet: d.feet.map(([f]) =>
        xyz(f)
          .toArray()
          .map((n) => +n.toFixed(3)),
      ),
    });
  }
  const first = {};
  for (const t of [
    135.96666666666667, 5.42, 24, 74, 97.7, 109.52, 24, 135.96666666666667, 74,
    109.52, 97.7, 5.42,
  ]) {
    const jpeg = window.capture(t);
    if (first[t]) report.seeks.push({ t, identical: jpeg === first[t] });
    else first[t] = jpeg;
  }
  for (const t of [92, 95.88, 97.85, 108, 135.96666666666667]) {
    frame(t);
    report.display.push({
      t,
      xyz: xyz(ending.device).toArray(),
      worldCam: xyz(cam).toArray(),
    });
  }
  return report;
}
