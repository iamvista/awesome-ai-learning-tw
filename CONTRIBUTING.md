# 參與貢獻

謝謝你願意幫這份地圖變得更好。

1. **回報失效連結或過期資訊**：[填推薦資源表單](https://github.com/iamvista/awesome-ai-learning-tw/issues/new?template=recommend-resource.yml) 告訴我們。
2. **推薦一項資源**：開 issue 說明它解決哪一站的什麼問題、適合哪種身分。
3. **更正錯字或用語**：直接開 PR。
4. **申請成為收錄作者**：見 [JOIN.md](JOIN.md)，可以用 GitHub 表單或聯絡表單報名，不需要會寫程式。

## 資源收錄標準

- 說得出屬於哪一站、解決什麼具體問題。
- 內容以繁體中文為主，或對臺灣讀者特別有用。
- 不用付費就看得到實質內容。付費課程與手冊只放在 [PRODUCTS.md](PRODUCTS.md)。
- 不以「保證賺錢」「繞過 AI 偵測」「代寫作業或論文」為賣點。

## 作者收錄標準

想以作者身分被收錄，需要同時符合：

- 至少 5 項公開、免費、AI 主題的教學資源（文章、影片、免費課、模板或工具）。2026 年 12 月首批受邀作者（鍾婷、玉米老師、漂漂老師）不受此門檻限制，之後申請者照標準，見 [JOIN.md](JOIN.md)。
- 近一年內仍有更新。
- 由作者本人或其團隊報名並提供資料（GitHub 表單、聯絡表單或 PR 皆可，見 [JOIN.md](JOIN.md)），公開前由作者確認。
- 付費課程與手冊一律只列在 [PRODUCTS.md](PRODUCTS.md) 與各站末尾的「付費延伸」，所有作者（包括維護者）適用同一套規則。

我們不依交情決定收誰：符合標準、本人提出，就收。維護者也可能依公開資料先替作者整理頁面，這類頁面會標示「預覽稿」，作者本人可以隨時確認、修改或要求撤下。

## 條目格式

`data/resources.json` 的一筆資源：

```json
{
  "id": "kebab-case-unique-id",
  "title": "原標題",
  "url": "https://完整網址",
  "type": "article",
  "free": true,
  "creator": "作者 slug",
  "stations": ["03"],
  "roles": ["workplace"],
  "desc": "一句話說明它做什麼，30 字內",
  "date": "2026-12-01"
}
```

`type` 可用：`site`、`tool`、`free-course`、`article`、`video`、`channel`、`community`、`newsletter`、`template`、`open-source`、`deck`、`book`、`handbook`、`paid-course`。`featured: true` 會出現在各類型的最前面，每位作者最多標 10 項。

## 用字規範

- 正體中文、臺灣用語：寫「臺」不寫「台」，「批次」不寫「批量」。
- 中文句子使用全形標點，中英文之間留一個半形空格。
- 不使用「神器」「秒殺」「躺著賺」這類誇大用語。

## 本機檢查

```bash
npm ci
node scripts/build.mjs        # 由 data/ 產生各頁
node scripts/build.mjs --check
node scripts/lint-zh.mjs
```

英文與日文的標題、說明寫在 `i18n/resources.en.json` 與 `i18n/resources.ja.json`，以 `id` 對應；不會翻譯可以先不填，產生時會以中文代替並列出警告。

`stations/`、`roles/`、`RESOURCES.md`、`CREATORS.md`、`PRODUCTS.md`、各 README 的標記區塊，以及 `zh-CN/` 底下全部檔案都是產生檔，請改 `data/` 後重跑，不要直接修改。

## 行為準則

這是互相幫忙學 AI 的地方。不批評個別講師、學校或學員，不公開他人的個人資訊。
