// Exportação local: seek da timeline HyperFrames diretamente para o Canvas.
// O fundo dos planos Three vem dos mesmos vídeos da composição, sem seek H.264.
const { spawn, execFileSync } = require("node:child_process"),
  { once } = require("node:events"),
  path = require("node:path"),
  fs = require("node:fs");
const puppeteer = require("puppeteer-core");
(async () => {
  const output = process.argv[2],
    root = path.resolve("index.html");
  if (!output || fs.existsSync(output)) throw Error("Indique uma saída nova");
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME,
    args: [
      "--disable-dev-shm-usage",
      "--no-sandbox",
      "--disable-gpu",
      "--allow-file-access-from-files",
    ],
  });
  try {
    const page = await browser.newPage();
    page.on("pageerror", (e) => {
      throw e;
    });
    await page.goto("file://" + root, { waitUntil: "domcontentloaded" });
    const { duration, fps, shots } = await page.evaluate(async () => {
      await document.fonts.ready;
      let d = document.querySelector("main").dataset;
      const fps = Number(d.fps);
      window.outputCanvas = document.createElement("canvas");
      outputCanvas.width = +d.width;
      outputCanvas.height = +d.height;
      window.context = outputCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      return {
        duration: Number(d.duration),
        fps,
        shots: [...document.querySelectorAll("video")].map((v) => ({
          file: v.getAttribute("src"),
          start: Math.round(v.dataset.start * fps),
          frames: Math.round(v.dataset.duration * fps),
        })),
      };
    });
    const folder = fs.mkdtempSync(
      path.join(process.env.TMPDIR || "/tmp/opencode", "origem-"),
    );
    const start = Math.round(Number(process.argv[3] || 0) * fps),
      end = Math.round(Number(process.argv[4] || duration) * fps);
    const ff = spawn(
      "ffmpeg",
      [
        "-v",
        "error",
        "-nostdin",
        "-f",
        "image2pipe",
        "-framerate",
        String(fps),
        "-i",
        "-",
        "-i",
        "assets/master.wav",
        "-c:v",
        "libx264",
        "-crf",
        "16",
        "-preset",
        "veryfast",
        "-threads",
        "2",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        ...(process.argv[3] ? ["-an"] : []),
        output,
      ],
      { stdio: ["pipe", "inherit", "inherit"] },
    );
    const done = once(ff, "close");
    try {
      for (let i = start; i < end; i++) {
        let shot = shots.find((s) => i >= s.start && i < s.start + s.frames),
          url = null;
        if (shot) {
          let name = path.basename(shot.file, ".mp4");
          if (!fs.existsSync(`${folder}/${name}-1.png`))
            execFileSync("ffmpeg", [
              "-v",
              "error",
              "-xerror",
              "-i",
              shot.file,
              "-threads",
              "2",
              `${folder}/${name}-%d.png`,
            ]);
          url = `file://${folder}/${name}-${i - shot.start + 1}.png`;
        }
        let data = await page.evaluate(
          async (t, url) => {
            window.__timelines.origem.time(t, false);
            context.fillStyle = "#102733";
            context.fillRect(0, 0, 720, 1280);
            if (url) {
              let img = new Image();
              img.src = url;
              await img.decode();
              context.drawImage(img, 0, 0);
            }
            context.drawImage(document.querySelector("#arte"), 0, 0);
            context.drawImage(document.querySelector("#legendas"), 0, 0);
            return outputCanvas.toDataURL("image/jpeg", 0.982).split(",")[1];
          },
          i / fps,
          url,
        );
        if (!ff.stdin.write(Buffer.from(data, "base64")))
          await once(ff.stdin, "drain");
        if (i % 300 == 0) console.log(i, "/", duration * fps);
      }
    } finally {
      ff.stdin.end();
      fs.rmSync(folder, { recursive: true });
    }
    if ((await done)[0]) throw Error("FFmpeg");
  } finally {
    await browser.close();
  }
})();
