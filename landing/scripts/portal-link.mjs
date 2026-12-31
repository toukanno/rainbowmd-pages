import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")
const header = read("../src/components/Header.jsx")
const footer = read("../src/components/Footer.jsx")
const app = read("../src/App.jsx")

for (const [location, source] of [["header", header], ["footer", footer]]) {
  const links = [...source.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((match) => match[1])
  assert.equal(links.filter((href) => href === "https://toukanno.com/").length, 1, location + " portal link")
  assert.match(source, /メインサイトへ戻る/)
  assert.match(source, /Back to main site/)
}

assert.match(header, /aria-label=\{lang === "ja" \? "メインサイトへ戻る" : "Back to main site"\}/)
assert.match(header, /className="hidden sm:inline"/)
assert.match(header, /href="#features"/)
assert.match(header, /href="#"/)

for (const href of [
  "#release",
  "#privacy-policy",
  "https://github.com/toukanno/rainbowmd-pages/releases/latest",
  "https://apps.microsoft.com/detail/9N0MG9WF2LBG",
]) {
  assert.ok(footer.includes('href="' + href + '"'), "Existing navigation preserved: " + href)
}

assert.match(app, /<Header\s*\/>\s*\{isRelease\s*\?/)
assert.equal([...app.matchAll(/<Footer\s*\/>/g)].length, 3)
console.log("Portal navigation source checks passed")
