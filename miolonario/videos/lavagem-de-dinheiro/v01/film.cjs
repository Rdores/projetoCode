const puppeteer = require("puppeteer-core"),
  fs = require("node:fs"),
  { spawn, execFileSync } = require("node:child_process"),
  { once } = require("node:events");
(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME,
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--enable-unsafe-swiftshader",
      "--use-angle=swiftshader",
    ],
  });
  try {
    const page = await browser.newPage();
    page.on("pageerror", console.error);
    for (let path of ["assets/three.min.js", "stage.js"])
      await page.addScriptTag({ path });
    for (let [i, d] of JSON.parse(fs.readFileSync("shots.json"))) {
      const file = `assets/c${i}.mp4`,
        test = process.argv[2] !== "render",
        n = test ? 1 : Math.round(30 * d);
      if (!test && fs.existsSync(file)) {
        try {
          let frames = Number(
            execFileSync("ffprobe", [
              "-v",
              "error",
              "-select_streams",
              "v",
              "-show_entries",
              "stream=nb_frames",
              "-of",
              "csv=p=0",
              file,
            ]),
          );
          if (frames === n) continue;
        } catch {}
        throw Error(`${file} incompleto: preserve o material antes de refazer`);
      }
      let ff;
      if (!test)
        ff = spawn(
          "ffmpeg",
          [
            "-loglevel",
            "error",
            "-y",
            "-f",
            "image2pipe",
            "-framerate",
            "30",
            "-i",
            "-",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "16",
            "-preset",
            "veryfast",
            `${file}.part.mp4`,
          ],
          { stdio: ["pipe", "inherit", "inherit"] },
        );
      for (let j = 0; j < n; j++) {
        const buf = Buffer.from(
          await page.evaluate(
            (...args) => frame(...args),
            i,
            test ? 0.6 * d : j / 30,
            d,
          ),
          "base64",
        );
        if (test)
          fs.writeFileSync(
            `${process.env.TMPDIR || "/tmp/opencode"}/f${i}.jpg`,
            buf,
          );
        else if (!ff.stdin.write(buf)) await once(ff.stdin, "drain");
      }
      if (ff) {
        ff.stdin.end();
        if ((await once(ff, "close"))[0]) throw Error("FFmpeg");
        fs.renameSync(`${file}.part.mp4`, file);
      }
      console.log(i, d);
    }
  } finally {
    await browser.close();
  }
})();
