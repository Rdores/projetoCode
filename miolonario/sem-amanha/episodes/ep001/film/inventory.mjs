// Audit both revisions without making new API calls or copying private masters.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const json = (path) => JSON.parse(fs.readFileSync(path, "utf8"));
const episode = (path) => "../" + path;
const timing = json(episode("production/timing.json")),
  alignment = json(episode("production/alignment.json"));
const previous = Object.values(
  json(episode("audio/falas.json")).characters,
).flatMap((q) => q.lines);
const current = json(episode("production/v04-measured-cuts.json")).cuts;
const script = fs.readFileSync(episode("roteiro.md"), "utf8");
const lines = [...script.matchAll(/^- ([LCD]\d\d) \| .*?: "(.+)"/gm)].map(
  ([, id, text]) => ({ id, text }),
);
const probe = (file) =>
  JSON.parse(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-of",
      "json",
      "-show_entries",
      "stream=codec_name,sample_rate,channels,duration",
      episode(file),
    ]),
  ).streams[0];
const old = {
  duration: timing.duration,
  wordsSource: alignment.source,
  files: {},
};
for (let name of [
  "original/lucas",
  "original/dante",
  "original/clara",
  "mix",
  "foley",
  ...previous.map((l) => "cuts/" + l.id),
])
  old.files[name] = probe("audio/" + name + ".wav");
const events = json("cues.json").cues.filter((c) => c.stem === "voz");
if (
  lines.length !== 20 ||
  events.length !== 20 ||
  new Set(events.map((v) => v.id)).size !== 20
)
  throw Error("Contagem de falas");
const saved = fs.existsSync("dialogue.json")
  ? json("dialogue.json").dialogue
  : [];
const dialogue = lines.map(({ id, text }, i) => {
  let c = current[i],
    v = events[i];
  if (id !== v.id || id !== c.id || text !== c.text)
    throw Error("Roteiro não confere em " + id);
  let media = probe(c.path);
  if (Math.abs(Number(media.duration) - c.duration) > 0.03) throw Error(id);
  const original = episode(c.source.replace(".wav", ".json"));
  let words = fs.existsSync(original)
    ? json(original)
        .words.filter((w) => w.end > c.sourceStart && w.start < c.sourceEnd)
        .map((w) => ({
          word: w.word.trim(),
          start: +(v.t + Math.max(w.start - c.sourceStart, 0)).toFixed(3),
          end: +(v.t + Math.min(w.end - c.sourceStart, c.duration)).toFixed(3),
        }))
    : saved.find((l) => l.id === id)?.words;
  return {
    id,
    text,
    previousTextMatches: previous.find((v) => v.id === id)?.text === text,
    t: v.t,
    media,
    words,
  };
});
console.log(
  "IDs",
  lines.length,
  "textos diferentes na versão anterior",
  dialogue.filter((c) => !c.previousTextMatches).map((c) => c.id),
);
fs.writeFileSync("dialogue.json", JSON.stringify({ old, dialogue }, null, 2));
