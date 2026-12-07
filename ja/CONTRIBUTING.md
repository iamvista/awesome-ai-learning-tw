# コントリビューション

<!-- ../CONTRIBUTING.md の日本語訳（人手で翻訳）。原文が変わったらこのファイルも更新してください -->

このマップをよりよくする手伝いをしてくださり、ありがとうございます。

1. **リンク切れや古い情報の報告**：[リソース推薦フォーム](https://github.com/iamvista/awesome-ai-learning-tw/issues/new?template=recommend-resource.yml)からしてください。
2. **リソースの推薦**：どのステージの、どんな問題を解決するもので、どんな人に向いているかを issue に書いてください。
3. **誤字や表現の修正**：そのまま PR を送ってください。
4. **掲載作者としての申請**：[JOIN.md](JOIN.md) をご覧ください。GitHub のフォームかお問い合わせフォームから応募でき、プログラミングの知識は不要です。

## リソースの掲載基準

- どのステージに属し、どんな具体的な問題を解決するかを説明できること。
- 主に繁体字中国語で書かれている、または台湾の読者に特に役立つこと。
- 支払いをしなくても中身が読めること。有料の講座やハンドブックは [PRODUCTS.md](PRODUCTS.md) にのみ掲載します。
- 「必ず稼げる」「AI 検出をすり抜ける」「宿題や論文の代筆」を売りにしていないこと。

## 作者の掲載基準

作者として掲載されるには、次をすべて満たす必要があります。

- 公開・無料の AI 関連の学習リソース（記事、動画、無料コース、テンプレート、ツール）が 5 件以上あること。2026 年 12 月の最初の招待作者（鍾婷、玉米老師、漂漂老師）は対象外で、以降の応募者は標準どおりです（[JOIN.md](JOIN.md) 参照）。
- この 1 年以内に更新があること。
- 作者本人またはそのチームが応募して情報を提供し（GitHub フォーム、お問い合わせフォーム、PR のいずれか。[JOIN.md](JOIN.md) を参照）、公開前に内容を確認すること。
- 有料の講座とハンドブックは [PRODUCTS.md](PRODUCTS.md) と各ステージ末尾の「有料の発展教材」にのみ掲載します。管理者を含むすべての作者に同じルールを適用します。

人間関係で掲載を決めることはありません。また、管理者が公開情報をもとに先に作者ページを用意することがあります。その場合は「プレビュー版」と明記し、作者本人はいつでも確認・修正・掲載取り下げを依頼できます。基準を満たし、本人が申請すれば掲載します。

## エントリーの形式

`data/resources.json` のリソース 1 件：

```json
{
  "id": "kebab-case-unique-id",
  "title": "元のタイトル",
  "url": "https://完全な URL",
  "type": "article",
  "free": true,
  "creator": "作者の slug",
  "stations": ["03"],
  "roles": ["workplace"],
  "desc": "何をするものかを一文で",
  "date": "2026-12-01"
}
```

`type` に使える値：`site`、`tool`、`free-course`、`article`、`video`、`channel`、`community`、`newsletter`、`template`、`open-source`、`deck`、`book`、`handbook`、`paid-course`。`featured: true` のエントリーは各グループの先頭に表示されます。作者 1 人につき 10 件までです。

英語と日本語のタイトル・説明は `i18n/resources.en.json` と `i18n/resources.ja.json` に `id` ごとに書きます。翻訳できない場合は省略してかまいません。ビルド時は中国語で表示され、警告が出ます。

## ローカルでの確認

```bash
npm ci
node scripts/build.mjs        # data/ と i18n/ から全ページを生成
node scripts/build.mjs --check
node scripts/lint-zh.mjs
```

`stations/`、`roles/`、`RESOURCES.md`、`CREATORS.md`、`PRODUCTS.md`、各 README のマーク付きブロック、`zh-CN/` 以下はすべて生成ファイルです。直接編集せず、`data/` か `i18n/` を直してから再生成してください。

## 行動規範

ここは AI の学びを互いに助け合う場です。個々の講師・学校・学習者を批判せず、他人の個人情報を公開しないでください。
