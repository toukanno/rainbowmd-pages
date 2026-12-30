export const translations = {
  ja: {
    // Header
    headerColor: "カラー",
    headerLang: "言語",
    headerFont: "フォント",
    headerLearnMore: "詳しくみる",
    headerSettings: "設定",
    headerChangeColor: "カラーを変更",

    // Hero
    heroBadge: "v2.1.2 リリース — Windows 対応",
    heroSubtitle1: "書く。見る。そのまま伝わる。",
    heroSubtitle2: "リアルタイムプレビュー付き Markdown エディタ",
    heroDownload: "Free Download",
    heroStore: "Microsoft Store",
    heroLearnMore: "Learn More",

    // Features
    featuresTitle: "すべてが、書くための機能",
    featuresSubtitle: "シンプルな見た目の中に、実用的な機能を凝縮しました。",
    featurePreviewTitle: "リアルタイムプレビュー",
    featurePreviewDesc: "左右分割ビューで、入力と同時にプレビューが更新。書いた瞬間に仕上がりを確認できます。",
    featureThemeTitle: "テーマ切替",
    featureThemeDesc: "ダーク・ライトをはじめ、複数テーマに対応。気分や環境に合わせて見た目を変えられます。",
    featureOpacityTitle: "透明度調整",
    featureOpacityDesc: "ウィンドウの透明度を自由に調整。資料を透かしながら作業できる、他にはない機能です。",
    featureExportTitle: "エクスポート機能",
    featureExportDesc: "Markdown から HTML へのコピーやエクスポートに対応。ブログや資料への転用がスムーズです。",
    featureSearchTitle: "検索機能",
    featureSearchDesc: "ドキュメント内を瞬時に検索。長い文章でも目的の箇所にすぐたどり着けます。",
    featureToolbarTitle: "書式ツールバー",
    featureToolbarDesc: "見出し・太字・コードブロックなどをワンクリックで挿入。Markdown 初心者にもやさしい設計です。",
    featureAITitle: "AI 対話機能",
    featureAIDesc: "文章の要約、言い換え、下書き補助などを AI と対話しながら行える機能。",
    featureLangTitle: "言語切替",
    featureLangDesc: "日本語 / 英語をワンクリックで切り替え可能。UI テキスト全体が切り替わります。",
    featureFontTitle: "フォント変更",
    featureFontDesc: "Sans / Serif / Mono のフォントを切り替え可能。好みの書体で執筆できます。",

    // Gallery
    galleryTitle: "使い心地を、目で確かめる",
    gallerySubtitle: "豊富なテーマと機能を、実際の画面でご覧ください。",
    galleryCaptions: [
      "リアルタイムプレビュー — サンセットテーマ",
      "オーシャンテーマ",
      "ダークテーマ",
      "ライトテーマ",
      "サンセットテーマ",
      "ミッドナイトテーマ",
      "フォレストテーマ",
      "ペーパーテーマ",
      "ウィンドウ透明度の調整",
      "AI アシスタント & 検索・置換",
      "AI アシスタントによる文章支援",
      "設定画面 — テーマ・言語・フォント",
      "設定画面 — エクスポート・透明度",
      "多言語対応（日本語 / English）",
    ],

    // Platforms
    platformsTitle: "対応プラットフォーム",
    platformsSubtitle: "まずは Windows から。今後、モバイルにも展開予定です。",
    platformAvailable: "対応済み",
    platformPlanned: "対応予定",
    platformReview: "審査中",
    platformFuture: "今後対応予定",

    // Download
    downloadTitle: "今すぐはじめよう",
    downloadDesc1: "RainbowMD は無料で利用できます。",
    downloadDesc2: "Microsoft Store または GitHub から今すぐダウンロード。",
    downloadGithub: "GitHub Releases",
    downloadProduct: "商品紹介を見る",
    downloadNote: "Windows 10 以降対応 ・ 無料 ・ MIT License",
    downloadKofi: "☕ サポートする",
    downloadBadgeLabel: "Microsoft Store でも入手できます",

    // Privacy Policy
    ppTitle: "プライバシーポリシー",
    ppSubtitle: "RainbowMD・RainbowMD2 のデスクトップアプリと配布サイト",
    ppIntro: "toukanno が提供する RainbowMD と RainbowMD2（Microsoft Store 版の名称）では、利用する機能や開くページによって、情報の送信先が異なります。",
    ppSections: [
      {
        id: "editing",
        title: "アプリでの編集と保存",
        paragraphs: [
          "Markdown 文書は、利用者が指定した場所に保存します。クラウド同期フォルダーに保存した場合は、同期サービスがそのファイルを扱います。",
          "アプリは、文書や設定を開発者のサーバーに送信しません。文書に外部の画像や動画の URL が含まれる場合は、プレビュー時に配信元へ IP アドレスなどが伝わることがあります。",
        ],
      },
      {
        id: "ai",
        title: "アプリの AI アシスタント",
        paragraphs: [
          "外部 API を使って要約や翻訳などを依頼すると、指示や処理対象の文章が、設定した AI サービス（OpenAI、Anthropic など）に送信されます。",
          "Windows 版 2.1.2（インストーラー）と macOS 版 2.2.1（ZIP）では、API キーを端末内のユーザーデータフォルダーにある user-settings.json に保存します。ポータブル用の保存先が指定されている場合は、そちらに保存します。ほかのバージョンやストア版では動作が異なる場合があります。",
          "保存時には Electron の safeStorage でキーを暗号化します。暗号化を利用できない場合や処理に失敗した場合は平文で保存されるため、設定ファイルを共有しないでください。",
          "これらの配布版で API キーを設定した場合、AI 機能の利用時にそのキーも認証のため接続先に送信されます。カスタム URL を使う場合は、送信前に信頼できる接続先か確認してください。",
          "送信前に内容を確認し、機密情報や個人情報は含めないでください。送信後のデータの取り扱いは、利用するサービスの規約と設定によって異なります。",
        ],
      },
      {
        id: "traffic",
        title: "配布サイトを開いたときの通信",
        paragraphs: [
          "ページの配信時に、ホスティング事業者が IP アドレスやアクセス日時などを記録する場合があります。",
          "React 版の製品紹介ページは Google Fonts と Microsoft Store のバッジ用スクリプトを読み込みます。GitHub Pages のトップページは Shields.io のバッジ画像と、cdnjs の見出しリンク用スクリプトを読み込みます。リンクをクリックしなくても、ブラウザーから各配信元に IP アドレスやブラウザー情報などが伝わります。",
        ],
      },
      {
        id: "ads",
        title: "広告・アクセス解析と外部リンク",
        paragraphs: [
          "配布サイトの公開コードには、広告配信タグ、アフィリエイトリンク、専用のアクセス解析タグを設置していません。",
          "GitHub、Microsoft Store、Ko-fi などのリンク先では、各サービスのプライバシーポリシーに従って、アクセス情報や Cookie などが扱われます。",
        ],
      },
      {
        id: "contact",
        title: "お問い合わせ",
        paragraphs: [
          "不具合の報告や機能のご要望は GitHub Issues にお寄せください。投稿は一般に公開されます。個人情報や API キー、非公開の文書は掲載しないでください。",
        ],
        links: [
          { label: "GitHub Issues", href: "https://github.com/toukanno/rainbowmd-pages/issues" },
          { label: "リポジトリ", href: "https://github.com/toukanno/rainbowmd-pages" },
          { label: "配布ページ", href: "https://toukanno.github.io/rainbowmd-pages/" },
        ],
      },
    ],
    ppUpdated: "最終更新日 2026年12月28日",
    ppBack: "トップに戻る",

    // Footer
    footerCopyright: "All rights reserved.",
  },

  en: {
    headerColor: "Color",
    headerLang: "Lang",
    headerFont: "Font",
    headerLearnMore: "Learn More",
    headerSettings: "Settings",
    headerChangeColor: "Change Color",

    heroBadge: "v2.1.2 Released — Windows Ready",
    heroSubtitle1: "Write. Preview. Share.",
    heroSubtitle2: "A Markdown editor with real-time preview",
    heroDownload: "Free Download",
    heroStore: "Microsoft Store",
    heroLearnMore: "Learn More",

    featuresTitle: "Everything you need to write",
    featuresSubtitle: "Practical features packed into a clean interface.",
    featurePreviewTitle: "Real-time Preview",
    featurePreviewDesc: "Split-view layout updates the preview as you type. See the result the moment you write.",
    featureThemeTitle: "Theme Switching",
    featureThemeDesc: "Multiple themes including dark and light. Change the look to match your mood or environment.",
    featureOpacityTitle: "Opacity Control",
    featureOpacityDesc: "Adjust window transparency freely. Overlay your editor on reference materials — a unique feature.",
    featureExportTitle: "Export",
    featureExportDesc: "Copy or export Markdown as HTML. Smoothly repurpose content for blogs and documents.",
    featureSearchTitle: "Search",
    featureSearchDesc: "Instantly search within your document. Find any section in long text right away.",
    featureToolbarTitle: "Formatting Toolbar",
    featureToolbarDesc: "Insert headings, bold, code blocks and more with one click. Beginner-friendly design.",
    featureAITitle: "AI Chat",
    featureAIDesc: "Summarize, rephrase, and draft with an AI assistant — right inside the editor.",
    featureLangTitle: "Language Switch",
    featureLangDesc: "Toggle between Japanese and English with one click. The entire UI text switches accordingly.",
    featureFontTitle: "Font Change",
    featureFontDesc: "Switch between Sans, Serif, and Mono fonts. Write in your preferred typeface.",

    galleryTitle: "See it in action",
    gallerySubtitle: "Explore the rich themes and features through actual screenshots.",
    galleryCaptions: [
      "Real-time Preview — Sunset Theme",
      "Ocean Theme",
      "Dark Theme",
      "Light Theme",
      "Sunset Theme",
      "Midnight Theme",
      "Forest Theme",
      "Paper Theme",
      "Window Opacity Control",
      "AI Assistant & Search/Replace",
      "AI-powered Writing Support",
      "Settings — Theme, Language, Font",
      "Settings — Export, Opacity",
      "Multilingual Support (JA / EN)",
    ],

    platformsTitle: "Platforms",
    platformsSubtitle: "Starting with Windows. Mobile support is coming soon.",
    platformAvailable: "Available",
    platformPlanned: "Planned",
    platformReview: "Under Review",
    platformFuture: "Coming Soon",

    downloadTitle: "Get started now",
    downloadDesc1: "RainbowMD is free to use.",
    downloadDesc2: "Download now from Microsoft Store or GitHub.",
    downloadGithub: "GitHub Releases",
    downloadProduct: "Product Details",
    downloadNote: "Windows 10+ ・ Free ・ MIT License",
    downloadKofi: "☕ Support on Ko-fi",
    downloadBadgeLabel: "Also available on Microsoft Store",

    // Privacy Policy
    ppTitle: "Privacy Policy",
    ppSubtitle: "RainbowMD and RainbowMD2 desktop apps and distribution website",
    ppIntro: "RainbowMD and RainbowMD2 (its name on the Microsoft Store) are provided by toukanno. Who receives information depends on which feature you use or page you visit.",
    ppSections: [
      {
        id: "editing",
        title: "Editing and saving in the app",
        paragraphs: [
          "You choose where to save your Markdown documents. If you save a file in a cloud-synced folder, the sync service handles that file.",
          "The app does not send your documents or settings to the developer's servers. If a document contains URLs of remote images or videos, showing the preview may share information such as your IP address with their hosts.",
        ],
      },
      {
        id: "ai",
        title: "AI assistant in the app",
        paragraphs: [
          "When you request a summary, translation or other task through an external API, the app sends your instructions and the text to be processed to the AI service you configured, such as OpenAI or Anthropic.",
          "The Windows 2.1.2 installer and macOS 2.2.1 ZIP releases store your API key on your device in user-settings.json in the app’s user data folder. If a portable directory is configured, the app saves the file there instead. Other versions and store editions may behave differently.",
          "The app uses Electron’s safeStorage to encrypt the key. If encryption is unavailable or fails, the app saves the key in plain text. Keep your settings file private.",
          "If you set an API key in these releases, the app also sends it to the configured endpoint for authentication when you use AI features. If you use a custom URL, check that you trust the destination before sending a request.",
          "Review the text first and leave out confidential or personal information. How the provider handles the submitted data depends on its terms and your settings.",
        ],
      },
      {
        id: "traffic",
        title: "When you visit the website",
        paragraphs: [
          "The hosting provider may log your IP address and the time of your visit when it serves a page.",
          "The React landing page in this repository loads Google Fonts and the Microsoft Store badge script. The GitHub Pages home page loads badge images from Shields.io and a script for heading links from cdnjs. Your browser shares information such as your IP address and browser details with those providers even if you do not click a link.",
        ],
      },
      {
        id: "ads",
        title: "Ads, analytics and external links",
        paragraphs: [
          "The public source code for the distribution website contains no advertising tags, affiliate links or dedicated analytics tags.",
          "When you follow links to GitHub, Microsoft Store, Ko-fi or other services, their own privacy policies govern how they handle access logs and cookies.",
        ],
      },
      {
        id: "contact",
        title: "Contact",
        paragraphs: [
          "Use GitHub Issues for bug reports and feature requests. Posts are public. Please leave out personal information, API keys and private documents.",
        ],
        links: [
          { label: "GitHub Issues", href: "https://github.com/toukanno/rainbowmd-pages/issues" },
          { label: "Repository", href: "https://github.com/toukanno/rainbowmd-pages" },
          { label: "Distribution page", href: "https://toukanno.github.io/rainbowmd-pages/" },
        ],
      },
    ],
    ppUpdated: "Last updated December 28, 2026",
    ppBack: "Back to Top",

    footerCopyright: "All rights reserved.",
  },
}

export function t(key, lang) {
  return translations[lang]?.[key] ?? translations.ja[key] ?? key
}
