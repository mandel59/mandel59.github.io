# Ryusei Yamaguchi’s portfolio

初回は `npm ci`、プレビューは `npm run dev` を実行します。

作品は `src/_data/projects.json` に表示順で並びます。名称、公開年、URL、英語と日本語の紹介文を編集します。プロフィール、論文、その他の活動も同じディレクトリにあります。ページ構成は `src/*.njk`、共通レイアウトは `src/_includes/base.njk`、スタイルは `src/assets/style.css` で編集します。

更新後に `npm run build` を実行し、ソースと生成された `docs/` を一緒にコミットします。GitHub Pages は `main` の `/docs` を公開します。
