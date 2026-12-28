// SPA と同じ文面から JavaScript 不要の静的ページを生成・検査する。
import assert from "node:assert/strict"
import { readFileSync, writeFileSync } from "node:fs"
import { t, translations } from "../src/i18n.js"

const output = new URL("../../privacy-policy.html", import.meta.url)
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;")

function link({ href, label }) {
  return `<li><a href="${escape(href)}">${escape(label)}</a></li>`
}

function article(lang) {
  const text = key => escape(t(key, lang))
  const parts = [
    `<article id="${lang}" lang="${lang}">`,
    `<h1>${text("ppTitle")}</h1>`,
    `<p>${text("ppSubtitle")}</p>`,
    `<p>${text("ppIntro")}</p>`,
  ]
  for (const [i, section] of t("ppSections", lang).entries()) {
    parts.push(`<h2>${i + 1}. ${escape(section.title)}</h2>`)
    for (const paragraph of section.paragraphs) parts.push(`<p>${escape(paragraph)}</p>`)
    if (section.links) parts.push(`<ul>${section.links.map(link).join("")}</ul>`)
  }
  parts.push(`<p>${text("ppUpdated")}</p>`, "</article>")
  return parts.join("\n")
}

// t() の日本語フォールバックで翻訳漏れが隠れないよう、生成前に原稿を直接検査する。
function checkText(text, field) {
  assert.ok(typeof text === "string" && text.trim(), field + " が未入力です")
}

function policyShape(lang) {
  const copy = translations[lang]
  for (const key of ["ppTitle", "ppSubtitle", "ppIntro", "ppUpdated", "ppBack"]) {
    checkText(copy[key], lang + "." + key)
  }
  assert.ok(Array.isArray(copy.ppSections) && copy.ppSections.length > 0)
  // 節の ID はアイコンと React のキーに使う。言語間で同じ重複があっても検出する。
  const ids = copy.ppSections.map(section => section.id)
  assert.equal(new Set(ids).size, ids.length, lang + " の節 ID が重複しています")
  const ai = copy.ppSections.find(section => section.id === "ai")
  assert.ok(ai, lang + " の AI に関する説明がありません")
  const disclosure = ai.paragraphs.join("\n")
  const terms = lang === "ja" ? ["平文", "カスタム URL", "認証"] : ["plain text", "custom URL", "authentication"]
  for (const term of ["2.1.2", "2.2.1", "user-settings.json", "safeStorage", ...terms]) {
    assert.ok(disclosure.includes(term), lang + " の API キーの説明に不足があります " + term)
  }
  return copy.ppSections.map(({ id, title, paragraphs, links = [] }, index) => {
    const field = lang + ".ppSections[" + index + "]"
    checkText(id, field + ".id")
    checkText(title, field + ".title")
    assert.ok(Array.isArray(paragraphs) && paragraphs.length > 0, field + ".paragraphs")
    paragraphs.forEach((text, i) => checkText(text, field + ".paragraphs[" + i + "]"))
    const urls = links.map(({ label, href }) => {
      checkText(label, field + ".links.label")
      assert.equal(new URL(href).protocol, "https:")
      return href
    })
    return { id, paragraphs: paragraphs.length, urls }
  })
}

assert.deepEqual(policyShape("ja"), policyShape("en"), "日英の項目・段落数・リンク先が異なります")
assert.notDeepEqual(t("ppSections", "ja"), t("ppSections", "en"))
const html = `<!DOCTYPE html>
<!-- landing/src/i18n.js を修正し、landing で npm run privacy:sync を実行してください。 -->
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>プライバシーポリシー | Privacy Policy | RainbowMD</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 24px; color: #222; line-height: 1.8; }
  article { padding: 28px 0; border-bottom: 1px solid #ccc; }
  h1 { font-size: 1.6rem; }
  h2 { font-size: 1.1rem; margin-top: 2em; border-left: 3px solid #555; padding-left: 10px; }
  a { color: #4940a1; }
</style>
</head>
<body>
<nav><a href="#ja">日本語</a> · <a href="#en" lang="en">English</a></nav>
${article("ja")}
${article("en")}
</body>
</html>
`

if (process.argv[2] === "--write") {
  writeFileSync(output, html)
} else {
  assert.equal(readFileSync(output, "utf8").replaceAll("\r\n", "\n"), html,
    "静的ページが SPA と異なります。npm run privacy:sync で再生成してください。")
  console.log("Privacy policy matches the Japanese and English SPA text.")
}
