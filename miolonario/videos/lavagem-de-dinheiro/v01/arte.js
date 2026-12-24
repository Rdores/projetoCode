const ctx = document.querySelector("#arte").getContext("2d"),
  sub = document.querySelector("#legendas").getContext("2d");
let c = ctx;
const navy = "#102733",
  dark = "#081b26",
  ivory = "#f3e8cd",
  red = "#9e3029",
  gold = "#ffbc61",
  cyan = "#80dedb",
  mute = "#52636a",
  white = "#fffaf0",
  tau = Math.PI * 2;
const sat = (x) => Math.max(0, Math.min(1, x)),
  sine = (x) => 0.5 - 0.5 * Math.cos(Math.PI * sat(x)),
  fast = (x) => 1 - (1 - sat(x)) ** 3,
  frac = (x) => x - Math.floor(x),
  rand = (i) => frac(Math.sin(i * 7.421 + 23.55) * 9357);
function rect(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function dot(x, y, r, f) {
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fillStyle = f;
  c.fill();
}
function path(v, f, w = 2, p = 1) {
  c.beginPath();
  let len = 0;
  for (let i = 0; i < v.length; i += 2) {
    if (i) {
      len += Math.hypot(v[i] - v[i - 2], v[i + 1] - v[i - 1]);
      c.lineTo(v[i], v[i + 1]);
    } else c.moveTo(v[i], v[i + 1]);
  }
  c.strokeStyle = f;
  c.lineWidth = w;
  c.lineJoin = c.lineCap = "round";
  if (p < 1) c.setLineDash([Math.max(0.001, len * sat(p)), len + 1]);
  c.stroke();
  c.setLineDash([]);
}
function label(
  s,
  x,
  y,
  n,
  f = navy,
  b = 700,
  max = 556,
  align = "center",
  family = "Space",
) {
  c.fillStyle = f;
  c.textAlign = align;
  c.font = `${b} ${n}px ${family},sans-serif`;
  c.fillText(s, x, y, max);
}
function local(x, y, a, z, fn) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(z, z);
  fn();
  c.restore();
}
function fade(v, fn) {
  if (v <= 0) return;
  c.save();
  c.globalAlpha *= sat(v);
  fn();
  c.restore();
}
function grad(x, y, a, b, colors) {
  let g = c.createLinearGradient(x, y, a, b);
  colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
  return g;
}
function grain() {
  let m = document.createElement("canvas");
  m.width = m.height = 512;
  let g = m.getContext("2d"),
    pixels = g.createImageData(512, 512);
  for (let i = 0; i < pixels.data.length; i += 4) {
    pixels.data[i] =
      pixels.data[i + 1] =
      pixels.data[i + 2] =
        rand(i) > 0.5 ? 255 : 0;
    pixels.data[i + 3] = rand(i + 1) * 19;
  }
  g.putImageData(pixels, 0, 0);
  return c.createPattern(m, "repeat");
}
const fibers = grain();
function desktop() {
  rect(
    0,
    0,
    720,
    1280,
    grad(0, 0, 720, 1040, ["#341f1b", "#905636", "#391e19"]),
  );
  for (let i = 0; i < 430; i++) {
    let y = rand(i) * 1280;
    path(
      [0, y, 285, y - 8 * rand(i + 1), 720, y + 4],
      i % 2 ? "#25100829" : "#ffe69b11",
      rand(i + 7) * 4,
    );
  }
  for (let i = 0; i < 6; i++) rect(0, 75 + i * 225, 720, 3, "#20100da8");
  local(362, 613, -0.106, 1, () => {
    rect(-353, -455, 640, 1000, "#b4753f");
    rect(-353, -492, 250, 48, "#c08044");
    rect(-349, -448, 693, 945, "#d8974c");
  });
}
function sheet(w, h, f = ivory) {
  c.save();
  c.shadowColor = "#10080087";
  c.shadowBlur = 26;
  c.shadowOffsetY = 16;
  rect(-w / 2, -h / 2, w, h, f);
  c.restore();
  rect(
    -w / 2,
    -h / 2,
    w,
    h,
    grad(-w / 2, -h / 2, w / 2, h / 2, ["#ffffff2e", "#f9d58a04", "#7a431a23"]),
  );
  rect(-w / 2, -h / 2, w, h, fibers);
}
function bars(x, y, w, n = 4) {
  for (let i = 0; i < n; i++)
    rect(x, y + i * 18, w * (0.46 + 0.54 * rand(i)), 5, "#39444440");
}
function header(title, num) {
  label(title, -252, -318, 23, mute, 700, 414, "left");
  label(num, 250, -318, 23, red, 700, 115, "right");
  rect(-252, -296, 504, 3, navy);
  rect(-252, -288, 504, 1, navy);
}
function ring(x, y, w, h, p) {
  if (p <= 0) return;
  c.beginPath();
  c.ellipse(x, y, w, h, -0.081, -0.32, -0.32 + tau * 1.035 * sat(p));
  c.strokeStyle = red;
  c.lineWidth = 5;
  c.stroke();
}
function stamp(txt, y, u, n = 43, w = 458) {
  if (u < 0) return;
  local(0, y, -0.073, 1 + 0.41 * (1 - fast(u * 6)), () => {
    c.strokeStyle = red;
    c.lineWidth = 5;
    c.strokeRect(-w / 2, -47, w, 88);
    label(txt, 0, 12, n, red, 700, w - 26);
  });
}
function barcode(x, y, w) {
  for (let i = 0; i < w; i += 5) rect(x + i, y, 1 + rand(i + 4) * 3, 44, navy);
}
function dossier(t, end) {
  desktop();
  let u = t - (end ? 113 : 9.6),
    sw = end ? 1 - sine((u - 3.34) / 0.88) : sine((u - 3.64) / 0.86);
  local(
    360,
    593 + 475 * (1 - fast(u / 0.47)),
    -0.035 + 0.047 * sine(u / 8),
    0.98 + 0.05 * sine(u / 5) + 0.018 * sat((u - 5) / 4),
    () => {
      sheet(623, 874);
      header("ORIGEM DOS RECURSOS", "01 / 02");
      label("VALOR SOB ANÁLISE", 0, -198, 24, mute);
      label("R$ 10.000.000,00", 0, -118, 59);
      path([0, -77, 0, 44], red, 4, fast((u - (end ? 3.52 : 1.18)) / 0.75));
      label("Origem criminosa", 0, 114, 49);
      bars(-239, 210, 454, 5);
      barcode(-239, 329, 150);
      let progress = (u - (end ? 4.2 : 1.86)) / 0.86;
      ring(0, 98, 241, 57, sine(progress));
      let angle = -0.32 + tau * 1.035 * sine(progress);
      pencil(
        241 * Math.cos(angle) + 4.6 * Math.sin(angle),
        98 + 57 * Math.sin(angle) - 19.5 * Math.cos(angle),
        (progress + 0.32) / 1.62,
      );
      if (sw > 0)
        local(720 * (1 - sw), 3, 0.014, 1, () => {
          sheet(623, 874);
          header("VERSÃO DECLARADA", "02 / 02");
          label("VALOR SOB ANÁLISE", 0, -198, 24, mute);
          label("R$ 10.000.000,00", 0, -118, 59);
          label("Suposta origem", 0, 13, 44);
          label("comercial", 0, 74, 57);
          bars(-239, 150, 463, 7);
          barcode(-239, 329, 150);
          if (!end && u > 8.37) {
            rect(-260, 157, 524, 133, ivory);
            stamp("LAVAGEM DE DINHEIRO", 219, u - 8.37, 39, 509);
          }
        });
    },
  );
}
function shop(x, y, z, f = navy) {
  local(x, y, 0, z, () => {
    rect(-86, -31, 172, 107, f);
    rect(-72, -13, 79, 63, ivory);
    rect(22, -13, 47, 89, ivory);
    rect(-86, -78, 172, 25, f);
    for (let i = 0; i < 7; i++) {
      let a = -93 + i * 27,
        b = i % 2 ? "#df8b44" : f;
      rect(a, -49, 27, 24, b);
      dot(a + 13, -23, 13.5, b);
    }
    path([-64, 37, -35, 4, -23, 4, -39, 24], f, 3);
  });
}
function carton(x, y, z, f = navy) {
  local(x, y, 0, z, () => {
    rect(-47, -35, 94, 76, f);
    rect(-54, -43, 108, 19, f);
    rect(-8, -43, 16, 84, ivory);
    rect(-50, -26, 100, 4, ivory);
  });
}
function comparison(t) {
  let u = t < 30 ? t - 20.8 : t < 33.2 ? t - 30.4 : t - 35.6,
    receipt = t >= 30.4 && t < 33.2,
    first = t < 30;
  desktop();
  local(
    360,
    600 + 550 * (1 - fast(u * 2.3)),
    0.025 - 0.046 * sine(u / 6),
    1 + 0.045 * sine(u / 5),
    () => {
      sheet(620, 860);
      header(
        receipt ? "RECEITA DECLARADA" : "EMPRESAS FICTÍCIAS",
        receipt ? "B" : "A + B",
      );
      if (receipt) {
        label("Empresa B", 0, -174, 65);
        for (let i = 0; i < 3; i++) {
          let l = fast((u - i * 0.2) * 3);
          fade(l, () => {
            carton(-181, -59 + i * 109, 0.72);
            bars(-107, -73 + i * 109, 299, 2);
            if (i)
              path(
                [-228, -66 + i * 109, 211, -66 + i * 109],
                red,
                6,
                fast((u - 1.17 - i * 0.17) * 2.6),
              );
          });
        }
        label("Parte das vendas não ocorreu.", 0, 307, 30, red);
        return;
      }
      for (let i = 0; i < 2; i++)
        local(i ? 136 : -136, -98, 0, fast((u - 0.22 * i) * 2.8), () => {
          shop(0, -33, 0.95);
          label("Empresa " + (i ? "B" : "A"), 0, 103, 35);
          rect(-101, 144, 202 * fast((u - 0.77 - i * 0.12) * 1.6), 19, navy);
        });
      fade((u - 1.13) * 3, () => label("=", 0, -105, 59, red));
      label("Mesmo faturamento declarado", 0, 139, 31);
      if (!first) {
        let k = sine((u - 2.52) / 0.57);
        local(0, 242, 0, 1, () => {
          for (let i = 0; i < 6; i++) {
            let x = (i < 3 ? -136 : 136) + ((i % 3) - 1) * 72;
            fade(k, () => {
              if (i < 4) carton(x, 0, 0.55);
              else {
                c.setLineDash([6, 6]);
                c.strokeStyle = red;
                c.lineWidth = 3;
                c.strokeRect(x - 26, -22, 52, 44);
                c.setLineDash([]);
                path(
                  [x - 28, 27, x + 28, -28],
                  red,
                  4,
                  fast((u - 4.27 - 0.23 * (i - 4)) * 2),
                );
              }
            });
          }
          fade((u - 4.73) * 3, () =>
            label("Vendas fictícias em B", 0, 98, 35, red),
          );
        });
      } else bars(-238, 228, 428, 5);
    },
  );
}
function control(t) {
  let u = t - 55;
  desktop();
  local(
    360,
    604 + 400 * (1 - fast(u * 3)),
    -0.025 + 0.045 * sine(u / 7),
    1,
    () => {
      sheet(625, 887);
      header("QUEM CONTROLA?", "BR");
      shop(-149, -176, 0.57);
      label("Negócio", -149, -87, 31);
      path([-73, -174, 69, -174], navy, 4, sat((u - 0.4) * 2));
      fade((u - 0.84) * 3, () => {
        rect(100, -239, 94, 108, navy);
        for (let j = 0; j < 4; j++)
          for (let i = 0; i < 3; i++)
            rect(111 + i * 27, -226 + 23 * j, 15, 12, ivory);
        label("Empresa", 148, -87, 31);
      });
      path([149, -63, 149, -19, 0, -19, 0, 37], navy, 3, sat((u - 1.42) * 1.7));
      fade((u - 2) * 3, () => {
        rect(-221, 45, 442, 87, "#d8cdb4");
        label("Nome no documento", 0, 102, 34);
      });
      fade((u - 4) * 3, () => label("pode não indicar", 0, 199, 33, red));
      fade((u - 4.56) * 2, () => {
        label("Controle efetivo", 0, 283, 46);
        ring(0, 269, 213, 52, fast((u - 5.34) / 0.9));
      });
      label("A estrutura, por si só, não prova crime.", 0, 380, 25, mute);
    },
  );
}
function report(t) {
  let u = t - 67.4;
  rect(0, 0, 720, 1280, grad(0, 0, 540, 1250, [navy, "#31505b", dark]));
  rect(0, 140, 720, 110, "#537583");
  rect(27, 215, 666, 67, "#051621");
  local(360, 650 - 880 * (1 - fast(u / 1.43)), 0, 1, () => {
    sheet(602, 829);
    header("INTELIGÊNCIA FINANCEIRA", "BR");
    label("Relatório", 0, -162, 72);
    bars(-230, -103, 458, 5);
    for (let i = -1; i <= 1; i++) {
      dot(i * 157, 59, 12, navy);
      path([i * 157, 59, 0, 157], red, 3, sat((u - 1.38 - i * 0.15) / 0.72));
    }
    dot(0, 157, 15, red);
    label("Indícios de crime", 0, 228, 40);
    bars(-225, 279, 460, 4);
    fade((u - 2.55) * 3, () => {
      rect(-249, 256, 498, 99, navy);
      label("Às autoridades competentes", 0, 318, 31, ivory);
    });
  });
  rect(0, 0, 720, 228, grad(0, 0, 0, 228, ["#4a6875", "#102531"]));
  dot(614, 175, 6, cyan);
  rect(0, 228, 720, 62, grad(0, 228, 0, 290, ["#0009", "#0000"]));
}
function network(t) {
  let u = t - 73.4;
  rect(0, 0, 720, 1280, grad(0, 0, 490, 1300, [dark, "#103d4a", "#071624"]));
  let points = [];
  for (let j = 0; j < 85; j++) {
    let z =
        1.1 + ((rand(j) * 8 + 16 - u * 0.37 - 1.8 * sine((u - 2.6) / 1.8)) % 8),
      x = 360 + (3300 * (rand(j + 234) - 0.5)) / z,
      y = 561 + (4500 * (rand(j + 89) - 0.5)) / z;
    points.push([x, y, z]);
    if (j) {
      let [a, b] = points[j - 1];
      path([x, y, a, b], "#72c3cb51", 1.9);
    }
    dot(x, y, 13 / z, j % 5 ? cyan : gold);
    if (j % 4 === 0 && x > 0 && x < 585)
      label(
        Math.floor(rand(j) * 16777215)
          .toString(16)
          .toUpperCase(),
        x + 17,
        y + 7,
        22,
        "#88cfce88",
        500,
        166,
        "left",
      );
  }
  if (u < 3.6) {
    let k = sine((u - 2.57) / 1.04);
    fade(1 - k, () =>
      local(360, 570, -0.026, 1 + 1.8 * k, () => {
        sheet(610, 352);
        label("CONTA BANCÁRIA", 0, -62, 36);
        barcode(-186, -16, 372);
        label("?", 0, 133, 96, red);
      }),
    );
    fade(k, () => {
      dot(360, 541, 145 * k, "#0b2532");
      c.beginPath();
      c.arc(360, 541, 143 * k, 0, tau);
      c.strokeStyle = gold;
      c.lineWidth = 4;
      c.stroke();
      label("B", 360, 605, 188 * k, gold);
    });
  } else {
    let v = u - 3.6;
    local(360, 541, 0, 1 + 0.06 * sine(v / 7), () => {
      dot(0, 0, 145, "#0b2532");
      for (let r of [134, 143]) {
        c.beginPath();
        c.arc(0, 0, r, 0, tau);
        c.strokeStyle = gold;
        c.lineWidth = 3;
        c.stroke();
      }
      label("B", 0, 64, 188, gold);
      rect(-24, -87, 10, 23, gold);
      rect(5, -87, 10, 23, gold);
      rect(-24, 59, 10, 22, gold);
      rect(5, 59, 10, 22, gold);
      label("BITCOIN", 0, -211, 49, ivory);
      let q = sine((v - 3.71) / 0.68);
      rect(-278, 189, 556, 138, dark);
      fade(1 - q, () => {
        label("Endereço público", 0, 244, 43, white);
        label("Identidade nem sempre visível", 0, 295, 29, cyan);
      });
      fade(q, () => {
        label("Transações", 0, 246, 47, gold);
        label("REGISTRO PÚBLICO", 0, 295, 32, white);
      });
    });
  }
}
function evidence(t) {
  let u = t - 84.5,
    v = sine((u - 5.56) / 1.06),
    w = sine((u - 15.22) / 0.73);
  rect(
    0,
    0,
    720,
    1280,
    grad(0, 0, 720, 1280, ["#153e49", "#0e222e", "#06131b"]),
  );
  for (let i = 0; i < 31; i++)
    path([0, i * 44 - u * 2, 720, i * 44 - u * 2], "#9be2d413", 1);
  rect(83, 167, 49, 6, gold);
  label("CASO REAL   /   EUA", 85, 222, 28, gold, 700, 537, "left");
  label("Bitfinex", 81, 312, 82, ivory, 700, 510, "left");
  path([86, 406, 635, 406], "#719797", 2);
  for (let i = 0; i < 3; i++) {
    let x = 97 + i * 261;
    dot(x, 406, 7, "#719797");
    label(["2016", "2022", "2024"][i], x, 459, 25, ivory);
  }
  dot(97 + (v + w) * 261, 406, 14, gold);
  if (u < 11.57) {
    local(360, 730, 0, 1, () => {
      let count = 120 - Math.floor(25 * v);
      for (let j = 0; j < 120; j++) {
        let x = ((j % 15) - 7) * 33,
          y = Math.floor(j / 15) * 26 - 173;
        const h = fast((u - 0.7 - j * 0.008) * 3);
        fade(h, () => {
          dot(x, y + (1 - h) * 84, 9, j < count ? gold : "#435962");
          let pulse =
            1 - Math.abs((u - 1.57) * 3 - (j % 15) + Math.floor(j / 15) * 0.3);
          if (pulse > 0) dot(x, y, 9 + 3 * pulse, white);
        });
      }
      label(v > 0.5 ? "≈ 95 mil BTC" : "≈ 120 mil BTC", 0, 151, 70, white);
      label(
        v > 0.5 ? "APREENDIDOS NOS EUA" : "ROUBADOS DA CORRETORA",
        0,
        220,
        30,
        cyan,
      );
    });
  } else if (u < 15.55) {
    let k = fast((u - 11.57) / 0.55);
    local(360, 712, 0, 0.79 + 0.21 * k + 0.036 * sat((u - 12) / 3.5), () => {
      label("VALOR NA APREENSÃO", 0, -107, 32, cyan);
      label("US$ 3,6", 0, 39, 138, gold);
      label("bilhões", 0, 149, 94, ivory);
    });
  } else
    local(360, 750 + 494 * (1 - fast((u - 15.55) * 2.36)), -0.038, 0.99, () => {
      sheet(551, 460);
      label("RESPONSÁVEL PELO ATAQUE", 0, -139, 25);
      bars(-222, -109, 427, 4);
      stamp("CONDENADO", 24, u - 18.41, 50, 430);
      fade((u - 18.91) * 3, () => {
        label("Conspiração para", 0, 132, 33);
        label("lavagem de dinheiro", 0, 175, 33);
      });
    });
  label("Fonte: Departamento de Justiça dos EUA", 360, 1008, 23, "#a5c0c3");
}
function brand(t) {
  let k = sine((t - 121.17) / 1.68);
  fade(k, () => {
    rect(0, 0, 720, 1280, navy);
    local(360, 530 + 36 * (1 - k), 0, 0.97 + 0.05 * sine((t - 121) / 7), () => {
      label("Miolonário", 0, -217, 88, ivory);
      label("ENRIQUEÇA SUA MENTE", 0, -156, 26, gold);
      path([-248, -87, 248, -87], gold, 3, k);
      [
        "Quer criar vídeos com IA",
        "pelo celular usando",
        "ferramentas gratuitas?",
      ].forEach((s, i) => label(s, 0, 3 + i * 55, 42, ivory));
      label("Conheça o Estúdio de Bolso IA.", 0, 242, 36, gold);
      label("Link na bio.", 0, 305, 39, white);
    });
  });
}
function phone(t) {
  // A tela ocupa o mesmo plano da malha de vidro, até o corte no quadro 33.
  let f = Math.floor((t - 3) * 30 + 0.001);
  if (f < 0 || f >= 33) return;
  let dx = 19.2 * Math.sin(f * 1.8);
  local(354 + dx, 654, 0.133, 1, () => {
    c.transform(1, 0, -0.25, 0.9, 0, 0);
    dot(0, -56, 62, "#286477");
    dot(0, -69, 22, white);
    local(0, -25, 0, 1, () => {
      c.beginPath();
      c.arc(0, 8, 35, Math.PI, tau);
      c.fillStyle = white;
      c.fill();
    });
    label("Número privado", 0, 46, 25, navy, 700, 227);
    for (let i of [-1, 1]) {
      dot(i * 68, 116, 29, i < 0 ? red : "#196343");
      local(i * 68, 116, i < 0 ? 0.7 : -0.73, 1, () => {
        path([-12, -3, -8, 4, 8, 4, 12, -3], white, 7);
      });
    }
  });
}
function pencil(x, y, p) {
  if (p < 0 || p >= 1) return;
  local(
    x + 450 * (1 - fast(p * 5)) + 480 * fast((p - 0.84) / 0.16),
    y + 265 * (1 - fast(p * 5)) + 210 * fast((p - 0.84) / 0.16),
    0.77 + 0.045 * Math.sin(p * 8),
    1,
    () => {
      c.shadowColor = "#20100377";
      c.shadowBlur = 14;
      c.shadowOffsetY = 9;
      rect(36, -13, 522, 26, "#84261b");
      c.shadowColor = "transparent";
      rect(36, -11, 522, 7, "#dc6456");
      rect(36, 3, 522, 8, "#62190e");
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(37, -13);
      c.lineTo(37, 13);
      c.closePath();
      c.fillStyle = "#dcae72";
      c.fill();
      path([0, 0, 9, 0], red, 5);
    },
  );
}
function tag(s) {
  rect(72, 137, 38, 5, gold);
  label(s, 73, 180, 25, white, 700, 556, "left");
}
function titles(t) {
  c = sub;
  c.clearRect(0, 0, 720, 1280);
  let a = falas.find((q) => t >= q[0][0] && t < q.at(-1)[1]);
  if (a) {
    let n = 42;
    c.font = `800 ${n}px Manrope`;
    let widths = a.map((x) => c.measureText(x[2]).width),
      sum = widths.reduce((p, v) => p + v, 0) + (a.length - 1) * 17;
    let scale = Math.min(1, 517 / sum);
    local(360, 1092, 0, scale, () => {
      rect(-sum / 2 - 22, -53, sum + 44, 78, "#081822f5");
      let x = -sum / 2;
      for (let i = 0; i < a.length; i++) {
        let [s, e, word] = a[i];
        let active = t >= s && t < e;
        local(
          x + widths[i] / 2,
          0,
          0,
          active ? 1 + 0.1 * (1 - fast((t - s) / 0.17)) : 1,
          () =>
            label(
              word,
              0,
              0,
              n,
              active ? gold : white,
              800,
              600,
              "center",
              "Manrope",
            ),
        );
        x += widths[i] + 17;
      }
    });
  }
  c = ctx;
}
function draw(t) {
  c = ctx;
  c.clearRect(0, 0, 720, 1280);
  if (t < 9.6) {
    phone(t);
    if (t < 3) tag("DRAMATIZAÇÃO");
  } else if (t < 20.8) dossier(t, false);
  else if (t < 24.2) comparison(t);
  else if (t < 30.4) {
    rect(0, 0, 720, 210, grad(0, 0, 0, 210, ["#071521d9", "#07152100"]));
    tag(
      t < 27.4
        ? "EMPRESA A   /   VENDA REAL"
        : "EMPRESA B   /   EXEMPLO FICTÍCIO",
    );
  } else if (t < 33.2) comparison(t);
  else if (t < 35.6) {
  } else if (t < 43) comparison(t);
  else if (t < 49.4) {
    fade(sine((t - 45) / 0.45), () => {
      rect(0, 804, 720, 161, "#0b2331ee");
      label("Uma empresa real também", 360, 869, 38, ivory);
      label("pode estar envolvida.", 360, 922, 40, gold);
    });
  } else if (t < 55) {
    const h = sine((t - 51.51) / 0.83);
    const offset = (t - 51.51) * 5;
    local(222 + offset, 940 - offset, 0.39, 1, () => {
      if (h > 0) {
        c.beginPath();
        c.ellipse(0, 0, 121, 47, 0, 0, tau * h);
        c.strokeStyle = red;
        c.lineWidth = 6;
        c.stroke();
      }
      pencil(
        121 * Math.cos(tau * h),
        47 * Math.sin(tau * h),
        (t - 51.24) / 1.4,
      );
    });
  } else if (t < 62.2) control(t);
  else if (t < 67.4) {
    rect(0, 780, 720, 230, grad(0, 780, 0, 1010, ["#08182200", "#081822ef"]));
    label("BRASIL   /   COAF", 83, 875, 47, ivory, 700, 530, "left");
    label("Inteligência financeira", 83, 934, 36, cyan, 700, 530, "left");
  } else if (t < 73.4) report(t);
  else if (t < 84.5) network(t);
  else if (t < 106.4) evidence(t);
  else if (t < 113) {
    if (t < 109.4) tag("DE VOLTA À DRAMATIZAÇÃO");
  } else if (t < 119) dossier(t, true);
  else brand(t);
  titles(t);
}
const state = { t: 0 };
const tl = gsap.timeline({ paused: true });
tl.to(
  state,
  { t: 128, duration: 128, ease: "none", onUpdate: () => draw(state.t) },
  0,
);
window.__timelines = window.__timelines || {};
window.__timelines.origem = tl;
document.fonts.load("700 42px Space");
document.fonts.load("800 42px Manrope");
document.fonts.ready.then(() => draw(state.t));
draw(0);
