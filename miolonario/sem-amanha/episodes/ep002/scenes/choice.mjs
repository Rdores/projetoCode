import { r, pi } from "./v04/kit.mjs";
export function choice(p, t) {
  p.fillStyle = "#040707";
  p.fillRect(0, 0, 720, 1280);
  if (t < 136.54) return;
  p.save();
  p.globalAlpha = r(t, 136.54, 136.91) * (1 - r(t, 146.49, 147));
  let bg = p.createLinearGradient(0, 0, 560, 1280);
  bg.addColorStop(0, "#163634");
  bg.addColorStop(0.8, "#081515");
  p.fillStyle = bg;
  p.fillRect(0, 0, 720, 1280);
  function text(
    s,
    x,
    y,
    size,
    color = "#ffefdb",
    align = "center",
    width = 572,
  ) {
    p.font = `bold ${size}px Arial`;
    p.fillStyle = color;
    p.textAlign = align;
    p.fillText(s, x, y, width);
  }
  p.strokeStyle = "#34514a";
  p.lineWidth = 3;
  for (let m of [120, 105]) {
    p.beginPath();
    p.arc(360, 286, m, 0, 2 * pi);
    p.stroke();
    p.setLineDash([3, 9]);
  }
  p.setLineDash([]);
  p.beginPath();
  p.moveTo(360, 197);
  p.lineTo(360, 287);
  p.lineTo(428, 340);
  p.stroke();
  text("S E M", 360, 265, 41);
  text("AMANHÃ", 360, 336, 83);
  text("(minissérie interativa)", 360, 373, 22, "#b4c5b6");
  p.fillStyle = "#d84c3d";
  p.fillRect(115, 397, 490, 5);
  text("EP 02   /   AINDA ESTAMOS VIVOS", 360, 444, 23, "#bbd0c4");
  text("O que você vai fazer?", 360, 554, 49);
  for (let [i, lines] of [
    ["A", ["Descobrir onde a criança", "está e tentar resgatá-la."]],
    ["B", ["Entrar no carro e escapar", "com Dante e Clara."]],
  ]) {
    let y = i === "A" ? 675 : 838;
    text(i, 109, y + 19, 67, "#ffbd53");
    lines.forEach((s, j) =>
      text(s, 167, y + j * 46, 36, "#fff1dd", "left", 475),
    );
  }
  p.fillStyle = "#c04a3b";
  p.fillRect(80, 963, 560, 4);
  text("Comente A ou B.", 360, 1056, 48, "#ffbd53");
  p.restore();
}
