const fs = require("fs"),
  home = process.env.HOME,
  cache = home + "/.npm/_npx",
  paths = [
    process.cwd(),
    process.env.PP,
    ...(fs.existsSync(cache)
      ? fs.readdirSync(cache).map((x) => cache + "/" + x + "/node_modules")
      : []),
  ].filter(Boolean),
  pp = require(require.resolve("puppeteer-core", { paths })),
  http = require("http");
const shell = home + "/.cache/hyperframes/chrome/chrome-headless-shell";
const chrome =
  process.env.CHROME ||
  fs
    .readdirSync(shell)
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
    .map(
      (v) =>
        shell +
        "/" +
        v +
        "/chrome-headless-shell-linux64/chrome-headless-shell",
    )
    .find((p) => fs.existsSync(p));
(async () => {
  let server = http
    .createServer((q, r) => {
      let p = "." + q.url.split("?")[0];
      if (p == "./") p = "./index.html";
      if (p.includes("..") || !fs.existsSync(p) || !fs.statSync(p).isFile()) {
        r.writeHead(404).end();
        return;
      }
      r.setHeader(
        "Content-Type",
        p.endsWith("js")
          ? "text/javascript"
          : p.endsWith("html")
            ? "text/html"
            : "application/octet-stream",
      );
      fs.createReadStream(p).pipe(r);
    })
    .listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  let b = await pp.launch({
    executablePath: chrome,
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--enable-unsafe-swiftshader",
      "--disable-background-timer-throttling",
    ],
  });
  try {
    let p = await b.newPage();
    p.on("console", async (m) => {
      if (m.type() != "warn") console.log(m.text());
    });
    p.on("pageerror", console.error);
    await p.goto(`http://127.0.0.1:${server.address().port}/`);
    await p.waitForFunction(() => window.done);
    let [a, z] = process.argv.slice(2);
    if (!a) return;
    if (a === "save" || a === "restore") {
      const png = async () =>
        Buffer.from(
          (
            await p.evaluate(() => document.querySelector("canvas").toDataURL())
          ).split(",")[1],
          "base64",
        );
      const dir = "production/last-";
      if (a === "save") {
        const state = await p.evaluate(() => window.checkpoint());
        fs.writeFileSync(dir + "frame.png", await png());
        fs.writeFileSync(dir + "state.json", JSON.stringify(state, null, 0));
        console.log("Saved", state.poses.length, "objects", state.camera.xyz);
      } else {
        const state = JSON.parse(fs.readFileSync(dir + "state.json"));
        await p.evaluate((s) => {
          window.capture(93.4);
          window.capture(1);
          window.resume(s);
        }, state);
        const restored = await png();
        if (!restored.equals(fs.readFileSync(dir + "frame.png"))) {
          fs.writeFileSync("/tmp/opencode/diff.png", restored);
          throw Error("restore mismatch");
        }
        console.log("Cold restore: PNG identical");
      }
      return;
    }
    if (a == "qa") {
      fs.writeFileSync(
        "production/qa.json",
        JSON.stringify(
          await p.evaluate(async () =>
            (await import("./production/qa.mjs")).audit(),
          ),
          null,
          2,
        ),
      );
      return;
    }
    fs.mkdirSync("/tmp/opencode/frames", { recursive: true });
    let range = a.includes(",")
      ? a.split(",").map(Number)
      : Array.from({ length: +z - a }, (_, i) => (+a + i) / 30);
    if (process.env.RETAKES)
      range = JSON.parse(process.env.RETAKES).flatMap(([a, b]) =>
        Array.from({ length: b - a }, (_, i) => (a + i) / 30),
      );
    for (let t of range) {
      let file =
        (process.env.FRAMES || "/tmp/opencode/frames/") +
        (a.includes(",")
          ? "s" + t
          : String(Math.round(t * 30)).padStart(5, "0")) +
        ".jpg";
      let s = await p.evaluate((t) => {
        return window.capture(t);
      }, t);
      fs.writeFileSync(file, Buffer.from(s.split(",")[1], "base64"));
    }
  } finally {
    await b.close();
    server.close();
  }
})();
