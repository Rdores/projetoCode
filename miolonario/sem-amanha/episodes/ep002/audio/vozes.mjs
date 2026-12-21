import fs from "node:fs";
import { execFileSync } from "node:child_process";
const script = fs.readFileSync("roteiro.md", "utf8").split("\n");
for (const [id, name, voice, style] of [
  [
    "K",
    "crianca",
    "Puck",
    "Fictional little Brazilian boy aged six, tiny light prepubescent register, fragile breath and uneven words, sobbing softly at first then hopeful, confused, scared, finally crying and begging. No adult resonance, no cartoon.",
  ],
  [
    "D",
    "dante",
    "Fenrir",
    "Young Brazilian guy aged 21, impulsive, energetic, breathless. First urgently commanding, second incredulous, third sardonic, fourth shouting with joy, fifth tense mutter, last desperate loud shout across parking lot.",
  ],
  [
    "C",
    "clara",
    "Leda",
    "Young Brazilian woman aged 19, lively spontaneous. First urgent breathless shout, then unsure, then dry sarcastic humor, friendly intro, then concerned, checking on friend, calling softly, last pleading with quiet urgency.",
  ],
  [
    "L",
    "lucas",
    "Zubenelgenubi",
    "Brazilian guy aged 20, introspective casual. First curious, second teasing his buddy, third intimate sad internal monologue, then shaken, hesitant and gentle to frightened child.",
  ],
  [
    "K",
    "teste",
    "Zephyr",
    "Fictional Brazilian little boy aged six. Small light natural treble, scared, trembling and crying, pleading quietly. No caricature.",
  ],
]) {
  let file =
    name === "teste" ? "/tmp/opencode/test-zephyr" : "audio/original/" + name;
  if (fs.existsSync(file + ".wav")) continue;
  let text = script
    .filter((l) => l.match(new RegExp("^" + id + "0")))
    .map((l) => l.split(": ")[1])
    .slice(0, name === "teste" ? 2 : 10)
    .join("\n\n");
  let model = "gemini-3.8-flash-tts",
    direction = `Brazilian Portuguese. ${style} Dramatic realistic acting, not narration. One second pause between paragraphs.`;
  try {
    execFileSync(
      "node",
      ["../../../../scripts/gemini_tts.mjs", file + ".wav", voice, direction],
      { input: text, stdio: ["pipe", "ignore", "pipe"] },
    );
    fs.writeFileSync(
      file + ".json",
      JSON.stringify({ voice, model, direction, text }, null, 2),
    );
    console.log(name);
  } catch (e) {
    console.log(e.stderr.toString().match(/quota|429|invalid|503|400/gi));
    break;
  }
}
