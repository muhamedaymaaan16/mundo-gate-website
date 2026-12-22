/* Joins src/ into one file: dist/index.html. Run: npm install && npm run build */
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const read = f => fs.readFileSync("src/" + f, "utf8");
const types = { webp: "image/webp", png: "image/png" };
const assets = s => s.replace(/@asset\(([\w.-]+)\)/g, (_, f) => `data:${types[f.split(".").pop()]};base64,${fs.readFileSync("src/assets/" + f).toString("base64")}`);

execFileSync("npx", ["tailwindcss", "-i", "src/tailwind.css", "-o", "dist/tw.css"], { stdio: "inherit", shell: process.platform === "win32" });
const tw = fs.readFileSync("dist/tw.css", "utf8"); fs.rmSync("dist/tw.css");
const map = JSON.parse(read("map.json"));
const js = ["config", "data", "en", "lead", "tools", "app", "motion"].map(n => `<script>\n${read(`js/${n}.js`).trim()}\n</script>`).join("\n\n");
const fill = { "@styles": `<style>\n${read("styles.css").trim()}\n</style>\n<!-- Tailwind CSS utilities used in this page (generated) -->\n<style>\n${tw.trim()}\n</style>`, "@scripts": js, "@routes": `<path d="${map.arcs}"/>${map.dots}`, "@core": map.core.map(c => `<path data-c="${c.n}" d="${c.d}"/>`).join(""), "@land": map.land, "@sch": map.sch };
let html = read("index.html");
for (const [k, v] of Object.entries(fill)) html = html.replaceAll(k, () => v);
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", assets(html));
fs.copyFileSync("src/assets/og-image.png", "dist/og-image.png");
console.log("dist/index.html", Math.round(fs.statSync("dist/index.html").size / 1024) + " KB");
