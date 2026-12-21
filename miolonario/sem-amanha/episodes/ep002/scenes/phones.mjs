import { T, group, box, ink, phone, paper, panel, pi } from "./v04/kit.mjs";
export function mobile(parent, portrait) {
  let g = phone(parent),
    screen = g.children[2],
    cache = {};
  g.show = (mode, time = 0) => {
    let id = mode + time;
    if (!cache[id])
      cache[id] = paper(480, 960, (p, w, h) => {
        let grad = p.createLinearGradient(0, 0, 0, 960);
        grad.addColorStop(0, "#153442");
        grad.addColorStop(1, "#092028");
        p.fillStyle = grad;
        p.fillRect(0, 0, w, h);
        function label(s, y, size, c = "#fff4de") {
          p.textAlign = "center";
          p.fillStyle = c;
          p.font = `bold ${size}px Arial`;
          p.fillText(s, 240, y, 450);
        }
        function circle(x, y, r, c) {
          p.beginPath();
          p.arc(x, y, r, 0, 2 * pi);
          p.fillStyle = c;
          p.fill();
        }
        label("09:17                         ▴▴▴   ▰", 46, 26);
        let failed = mode === "fail",
          own = failed || mode === "dial",
          ring = mode === "ring",
          msg = mode === "msg";
        if (own) {
          circle(240, 282, 108, "#ba6658");
          label("M", 322, 134);
        } else {
          p.save();
          p.beginPath();
          p.arc(240, 276, 174, 0, 2 * pi);
          p.clip();
          p.drawImage(portrait, 66, 102, 348, 348);
          p.restore();
        }
        label(own ? "Mãe" : "Meu pequeno", 515, own ? 78 : 51);
        if (!own) label("♥", 585, 71, "#ff6155");
        label(
          own
            ? failed
              ? "Falha na chamada"
              : "Chamando…"
            : msg
              ? "Mensagem de voz"
              : ring
                ? "Chamada recebida"
                : `00:${String(time).padStart(2, "0")}`,
          663,
          own ? 46 : 38,
          failed ? "#ff967d" : "#b8e5cb",
        );
        if (msg) {
          for (let i = 0; i < 39; i++) {
            p.fillStyle = "#8cf2be";
            let a = 13 + 47 * Math.abs(Math.sin(i * 4));
            p.fillRect(48 + i * 10, 786 - a, 6, a * 2);
          }
        } else {
          circle(240, 816, 69, ring || failed ? "#1ca675" : "#dd483c");
          label(ring ? "Atender" : failed ? "Ligar" : "Fim", 827, 30);
        }
      });
    screen.material = cache[id];
    screen.material.depthWrite = true;
    screen.material.transparent = false;
  };
  return g;
}
