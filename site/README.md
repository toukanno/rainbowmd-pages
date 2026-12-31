# rainbowmd.toukanno.com

公開中の紹介ページの原稿。Vercel の `landing` プロジェクトへ直接デプロイされていて git に無かったので、2026-12-31 時点の公開版（Web Analytics 入り）をここに取り込んだ。
`landing/` にある React 版とは別のページ。

- `index.html`: 公開中のファイルそのままに、canonical と共有用のタグだけを足した
- `og.jpg`: リンクを共有したときの画像（1200×630）
- `robots.txt`, `sitemap.xml`: 検索エンジン向け

## 公開

mainに入れても rainbowmd.toukanno.com は変わらない。`landing` の本番ビルドは「Ignored Build Step」で止まっている（2026-12-31 時点）。
反映するには、このフォルダを `landing` プロジェクトへ本番デプロイする。
