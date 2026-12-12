/* global gsap */
        (function () {
          "use strict";
          window.__timelines = window.__timelines || {};
          var tl = gsap.timeline({ paused: true });
          window.__timelines["character-scene"] = tl;
          var PIECES = [
            ["#camera", 640, 360],
            ["#scene-bg", 640, 360],
            ["#scene-mid", 640, 360],
            ["#actor", 640, 360],
            ["#torso", 545, 500],
            ["#head", 552, 330],
            ["#neck", 550, 350],
            ["#eyes", 556, 272],
            ["#pupils", 556, 274],
            ["#brows", 556, 250],
            ["#lid-near", 528, 258],
            ["#lid-far", 582, 258],
            ["#upperArmL", 494, 358], ["#forearmL", 446, 426], ["#handL", 430, 490],
            ["#upperArmR", 596, 358], ["#forearmR", 644, 424], ["#handR", 630, 490],
            ["#thighR", 512, 498], ["#shinR", 648, 532], ["#footR", 632, 632],
            ["#thighL", 552, 504], ["#shinL", 702, 540], ["#footL", 680, 636],
            ["#mouth-rest", 562, 303], ["#mouth-wide", 562, 303],
            ["#mouth-round", 562, 303], ["#mouth-open", 562, 303]
          ];
          PIECES.forEach(function (p) { gsap.set(p[0], { svgOrigin: p[1] + " " + p[2] }); });
          var MOUTHS = ["#mouth-rest", "#mouth-wide", "#mouth-round", "#mouth-open"];
          gsap.set(MOUTHS, { scaleY: 0 });
          gsap.set("#mouth-rest", { scaleY: 1 });
          gsap.set(["#lid-near", "#lid-far"], { scaleY: 0 });
          /* ---------- CÂMERA: push-in contínuo e motivado ---------- */
          tl.fromTo("#camera",
            { scale: 1, x: 0, y: 0 },
            { scale: 1.075, x: -16, y: -7, duration: 5, ease: "sine.inOut" }, 0);
          tl.to("#scene-bg", { x: -11, duration: 5, ease: "sine.inOut" }, 0);
          tl.to("#scene-mid", { x: -4, y: -2, duration: 5, ease: "sine.inOut" }, 0);
          /* ---------- 0–1 s: ambiente, respiração, piscada ---------- */
          tl.to("#torso", { scaleY: 1.014, duration: 1.15, ease: "sine.inOut", repeat: 1, yoyo: true }, 0);
          tl.to("#head", { y: -2.5, duration: 1.15, ease: "sine.inOut", repeat: 1, yoyo: true }, 0.08);
          function blink(t) {
            tl.to(["#lid-near", "#lid-far"], { scaleY: 1, duration: 0.07, ease: "power2.in" }, t);
            tl.to(["#lid-near", "#lid-far"], { scaleY: 0, duration: 0.11, ease: "power2.out" }, t + 0.08);
          }
          blink(0.42); blink(1.78); blink(2.98); blink(4.72);
          /* ---------- 1–2 s: olhar à câmera, sobrancelhas, antecipação ---------- */
          tl.to("#pupils", { x: 7, y: -2, duration: 0.45, ease: "sine.out" }, 0.9);
          tl.to("#brows", { y: -9, duration: 0.45, ease: "power2.out" }, 1.0);
          tl.to("#torso", { rotation: -2.2, x: -6, duration: 0.55, ease: "back.out(1.2)" }, 1.0);
          tl.to("#head", { rotation: 2, duration: 0.5, ease: "sine.out" }, 1.05);
          /* ---------- 1,25–4,23 s: fala com gestos ----------
             Ombro lidera, cotovelo acompanha, mão finaliza. */
          tl.to("#upperArmL", { rotation: 10, duration: 0.55, ease: "back.out(1.4)" }, 1.28);
          tl.to("#forearmL", { rotation: -120, duration: 0.5, ease: "power2.out" }, 1.36);
          tl.to("#handL", { rotation: -12, duration: 0.4, ease: "sine.out" }, 1.44);
          tl.to("#upperArmL", { rotation: 46, duration: 0.72, ease: "power2.inOut" }, 2.18);
          tl.to("#forearmL", { rotation: -132, duration: 0.66, ease: "power2.inOut" }, 2.24);
          tl.to("#handL", { rotation: 12, duration: 0.6, ease: "sine.inOut" }, 2.3);
          tl.to("#upperArmL", { rotation: -8, duration: 0.62, ease: "sine.inOut" }, 3.5);
          tl.to("#forearmL", { rotation: -80, duration: 0.62, ease: "sine.inOut" }, 3.55);
          tl.to("#handL", { rotation: 0, duration: 0.55, ease: "sine.inOut" }, 3.6);
          tl.to("#upperArmR", { rotation: -7, duration: 0.6, ease: "sine.inOut" }, 2.4);
          tl.to("#forearmR", { rotation: 9, duration: 0.6, ease: "sine.inOut" }, 2.48);
          tl.to("#upperArmR", { rotation: 0, duration: 0.7, ease: "sine.inOut" }, 3.58);
          tl.to("#forearmR", { rotation: 0, duration: 0.7, ease: "sine.inOut" }, 3.64);
          /* ---------- Sincronia labial aproximada ----------
             faster-whisper fornece timestamps de palavras, não fonemas. Rhubarb
             não está instalado; os visemas abaixo são uma aproximação por palavra,
             ancorada nos tempos reais medidos do áudio Gemini. */
          var OFFSET = 1.25;
          var VIS = [
            [0.00, 0.16, "#mouth-wide"],   // e
            [0.16, 0.36, "#mouth-wide"],   // se
            [0.36, 0.50, "#mouth-round"],  // o
            [0.50, 0.84, "#mouth-wide"],   // dinheiro
            [0.84, 1.44, "#mouth-wide"],   // perder
            [1.44, 1.78, "#mouth-wide"],   // -se
            [1.78, 2.26, "#mouth-round"],  // todo
            [2.26, 2.62, "#mouth-round"],  // seu
            [2.62, 2.98, "#mouth-open"]    // valor
          ];
          VIS.forEach(function (v) {
            var t = OFFSET + v[0];
            var dur = v[1] - v[0];
            var shape = v[2];
            tl.set(MOUTHS, { scaleY: 0 }, t);
            tl.set(shape, { scaleY: 1 }, t);
            tl.to(shape, { scaleY: 1.16, duration: Math.min(0.08, dur * 0.32), ease: "sine.out" }, t + 0.01);
            tl.to(shape, { scaleY: 1, duration: Math.min(0.1, dur * 0.35), ease: "sine.inOut" }, t + Math.min(0.1, dur * 0.42));
          });
          // Boca em repouso durante o silêncio final.
          tl.set(MOUTHS, { scaleY: 0 }, 4.23);
          tl.set("#mouth-rest", { scaleY: 1 }, 4.23);
          // Abertura surpresa após a pergunta, voltando ao repouso.
          tl.set(MOUTHS, { scaleY: 0 }, 4.25);
          tl.set("#mouth-open", { scaleY: 1 }, 4.25);
          tl.set(MOUTHS, { scaleY: 0 }, 4.7);
          tl.set("#mouth-rest", { scaleY: 1 }, 4.7);
          /* ---------- Legendas: blocos e palavra ativa ---------- */
          var CAPS = [
            ["#cap-0", 1.25, 2.09], ["#cap-1", 2.09, 3.51], ["#cap-2", 3.51, 4.23]
          ];
          CAPS.forEach(function (c) {
            tl.fromTo(c[0],
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, c[1]);
            tl.to(c[0], { opacity: 0, y: -10, duration: 0.16, ease: "power2.in" }, c[2] - 0.14);
          });
          var WORDS = [
            ["#w0", 1.25, 1.41], ["#w1", 1.41, 1.61], ["#w2", 1.61, 1.75],
            ["#w3", 1.75, 2.09], ["#w4", 2.09, 3.03], ["#w5", 3.03, 3.51],
            ["#w6", 3.51, 3.87], ["#w7", 3.87, 4.23]
          ];
          WORDS.forEach(function (w) {
            tl.to(w[0], { color: "#ffd166", scale: 1.1, duration: 0.06, ease: "power2.out" }, w[1]);
            tl.to(w[0], { color: "#fff6e6", scale: 1, duration: 0.08, ease: "sine.inOut" }, Math.max(w[1] + 0.07, w[2] - 0.06));
          });
          /* ---------- 4,23–5 s: surpresa, recuperação e fechamento ---------- */
          tl.to("#brows", { y: -16, duration: 0.25, ease: "power3.out" }, 4.24);
          tl.to("#eyes", { scaleY: 1.1, scaleX: 1.04, duration: 0.2, ease: "power2.out" }, 4.24);
          tl.to("#head", { rotation: -6, y: -5, duration: 0.3, ease: "back.out(1.5)" }, 4.24);
          tl.to("#torso", { rotation: 2.5, x: 4, duration: 0.35, ease: "power2.out" }, 4.26);
          tl.to("#upperArmL", { rotation: 20, duration: 0.35, ease: "power2.out" }, 4.3);
          tl.to("#forearmL", { rotation: -105, duration: 0.35, ease: "power2.out" }, 4.32);
          tl.to("#brows", { y: -8, duration: 0.34, ease: "sine.inOut" }, 4.62);
          tl.to("#eyes", { scaleY: 1, scaleX: 1, duration: 0.34, ease: "sine.inOut" }, 4.62);
          tl.to("#head", { rotation: 0, y: 0, duration: 0.38, ease: "sine.inOut" }, 4.6);
          tl.to("#torso", { rotation: 0, x: 0, duration: 0.38, ease: "sine.inOut" }, 4.62);
          tl.to("#upperArmL", { rotation: 6, duration: 0.38, ease: "sine.inOut" }, 4.66);
          tl.to("#forearmL", { rotation: -70, duration: 0.38, ease: "sine.inOut" }, 4.68);
          tl.to("#pupils", { x: 4, y: 0, duration: 0.4, ease: "sine.inOut" }, 4.6);
          // Garante que o timeline possa ser buscado em qualquer instante.
          tl.to({}, { duration: 0.01 }, 4.99);
        })();
