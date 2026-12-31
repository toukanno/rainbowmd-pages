# RainbowMD

左で書いて、右で仕上がりを見る。9種類のテーマから選べる、無料の Markdown エディタです。

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Web-blue)](#使い始める)
[![Latest Release](https://img.shields.io/github/v/release/toukanno/rainbowmd-pages?label=latest)](https://github.com/toukanno/rainbowmd-pages/releases/latest)

![RainbowMD の画面。左に Markdown、右にプレビューが並んでいる](landing/public/img/ss-main.png)

**[Web版をすぐ試す](https://rainbowmd-web.vercel.app/)**（インストール不要） ／ [紹介ページ](https://rainbowmd.toukanno.com/)

## 使い始める

| 環境 | 入手先 |
|:--|:--|
| ブラウザ | [Web版を開く](https://rainbowmd-web.vercel.app/) |
| Windows 10 / 11 | [Microsoft Store](https://apps.microsoft.com/detail/9N0MG9WF2LBG)（ストアでの名前は **RainbowMD2**） |
| macOS（Apple Silicon） | [DMG](https://github.com/toukanno/rainbowmd-pages/releases/download/v2.2.1/RainbowMD-2.2.1-arm64.dmg) ／ [ZIP](https://github.com/toukanno/rainbowmd-pages/releases/download/v2.2.1/RainbowMD-2.2.1-arm64.zip)（2.2.1） |
| macOS（Intel） | [DMG](https://github.com/toukanno/rainbowmd-pages/releases/download/v2.2.1/RainbowMD-2.2.1-x64.dmg) ／ [ZIP](https://github.com/toukanno/rainbowmd-pages/releases/download/v2.2.1/RainbowMD-2.2.1-x64.zip)（2.2.1） |

- Mac 版は macOS 10.15 以降で動きます。Apple Silicon か Intel かは、アップルメニューの「この Mac について」で確認できます。
- Mac 版 2.2.1 は Apple の開発者証明書で署名していないため、初回の起動時に警告が出ます。ダウンロードしたファイルが本物かは、[リリース](https://github.com/toukanno/rainbowmd-pages/releases/tag/v2.2.1)にある `SHA256SUMS.txt` の値と見比べて確かめられます。開く手順は [Apple の案内](https://support.apple.com/ja-jp/102445)にあります。
- Windows の以前のインストーラー（2.1.2）は[リリース一覧](https://github.com/toukanno/rainbowmd-pages/releases)に残しています。新しく入れるときは Microsoft Store 版を選んでください。

## できること

| 機能 | 内容 |
|:--|:--|
| **書きながら確認** | 入力するとすぐプレビューに反映。分割、エディタだけ、プレビューだけの3つの表示を切り替えられます |
| **書式の入力** | 見出し、太字、表、リンク、画像、チェックリストなどをツールバーから入れられます |
| **検索と置換** | 正規表現も使えます（`Ctrl+F` ／ `Ctrl+H`、Mac は `Cmd`） |
| **見出しの一覧** | 長い文章でも、見出しから目的の場所へ移動できます |
| **AI アシスタント** | 校正、要約、英訳、和訳、改善、続きの執筆。OpenAI、Anthropic、OpenRouter、Groq、Ollama などを選べます |
| **書き出し** | HTML、PDF、CSV（文中の表）。設定で JS と JSON も選べます。Markdown や HTML のコピーもできます |
| **見た目** | 9種類のテーマ、フォント、ウィンドウの透明度（デスクトップ版）、日本語と英語の切り替え |

AI アシスタントには、使うサービスの API キーが必要です。書いた文章は、AI に頼んだときに選んだサービスへ送られます。ほかの機能は API キーなしで使えます。

### テーマの例

| ミッドナイト | ペーパー | フォレスト |
|:-:|:-:|:-:|
| ![ミッドナイト](landing/public/img/theme-midnight.png) | ![ペーパー](landing/public/img/theme-paper.png) | ![フォレスト](landing/public/img/theme-forest_jp.png) |

ほかに、ダーク、ライト、夕方、オーシャン、サンセット、桜があります。

## 困ったとき

不具合の報告と要望は [Issues](https://github.com/toukanno/rainbowmd-pages/issues) へお願いします。公開の場所なので、API キーや個人情報は書かないでください。

[プライバシーポリシー](https://toukanno.github.io/rainbowmd-pages/privacy-policy.html)（[English](https://toukanno.github.io/rainbowmd-pages/privacy-policy.html#en)）で、アプリの AI 機能と配布サイトの通信について説明しています。

## このリポジトリについて

配布ファイル、紹介ページ、プライバシーポリシーを置いています。アプリ本体のソースコードは入っていません。

| 場所 | 中身 |
|:--|:--|
| [`site/`](https://github.com/toukanno/rainbowmd-pages/tree/main/site) | 公開中の [rainbowmd.toukanno.com](https://rainbowmd.toukanno.com/) |
| [`landing/`](https://github.com/toukanno/rainbowmd-pages/tree/main/landing) | React 版の紹介ページと、プライバシーポリシーの原稿 |
| [`privacy-policy.html`](privacy-policy.html) | 公開中のプライバシーポリシー |

プライバシーポリシーを更新する際は、`landing/src/i18n.js` の日本語・英語を編集し、`landing` で `npm run privacy:sync` と `npm test` を実行します。生成した `privacy-policy.html` も同じ PR に含めてください。

アプリは [Electron](https://www.electronjs.org/)、[marked](https://marked.js.org/)、[highlight.js](https://highlightjs.org/) で作っています。

## ライセンス

[MIT](LICENSE)

---

作った人：[toukanno](https://toukanno.com/)。ほかのアプリとゲームも公開しています。
