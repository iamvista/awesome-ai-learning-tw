# 譯名對照表（Translation glossary）

英文版（en/）與日文版（ja/）的固定譯名。簡體中文版（zh-CN/）由 OpenCC 自動轉換，不需要本表。

## 通則

- 原文是給臺灣讀者看的 AI 學習地圖。照原意翻譯，不在地化成歐美或日本的資源。
- 收錄的資源幾乎都只有繁體中文。頁首統一說明一次，條目不逐一加註。
- 立場是「AI 打底，人做判斷並負責」。不得譯成或暗示保證效果、躺著賺、AI 代寫。
- 書名保留中文原名，後面括號附譯名：英文 《零基礎學 Vibe Coding》 (*Vibe Coding from Zero*)，日文『零基礎學 Vibe Coding』（ゼロから学ぶ Vibe Coding）。
- 日文用です・ます調；條目說明可用體言止め。日文寫「台湾」。
- 產品名、服務名保留原文：Claude Code、ChatGPT、Gemini、Gemini Notebook、Anytype、Google Antigravity、LINE、Vibe Coding、Substack。

## 固定譯名

| 繁中 | English | 日本語 |
|---|---|---|
| 臺灣 AI 學習資源地圖 | Taiwan AI Learning Resource Map | 台湾 AI 学習リソースマップ |
| 第 N 站 | Stage N | ステージ N |
| AI Agent | AI agent | AI エージェント |
| skill（Claude Code） | skill | スキル |
| 提示詞 | prompt | プロンプト |
| 免費課 | free course | 無料コース |
| 免費工具 | free tool | 無料ツール |
| 手冊 | handbook | ハンドブック |
| 付費延伸（作者自製） | Paid extras (by the author) | 有料の発展教材（作者制作） |
| 職場工作者 | office workers | 会社員・ビジネスパーソン |
| 教師與講師 | teachers and trainers | 教師・講師 |
| 內容創作者 | content creators | コンテンツクリエイター |
| 老闆與創業者 | business owners and founders | 経営者・起業家 |
| 學生與研究者 | students and researchers | 学生・研究者 |
| 無人公司 | company of none (a business run by one person with an AI team) | 無人会社（一人と AI チームで回す会社） |
| 《AI 無人公司》 | 《AI 無人公司》 (*The AI Company of None*) | 『AI 無人公司』（AI 無人会社） |
| 《慢讀秒懂數位好文案》 | 《慢讀秒懂數位好文案》 (*Read Slowly, Grasp Quickly: Great Digital Copy*) | 『慢讀秒懂數位好文案』（じっくり読んで秒で分かるデジタル文案） |
| 研究者基地 | Researcher Base (researcher.tw) | 研究者基地（researcher.tw） |
| 碁峰資訊 | GOTOP Information | 碁峰資訊（GOTOP） |
| 去 AI 味 | removing the "AI tone" | 「AI っぽさ」を消す |
| AI 味（網頁設計） | "AI look" | AI っぽさ |
| 第二大腦 | second brain | 第二の脳 |
| 名單磁鐵 | lead magnet | リードマグネット |
| 內容產線 | content production line | コンテンツ制作ライン |
| AI 軍團 | AI army | AI 軍団 |
| AI 分身 | AI persona | AI 分身 |
| 副駕駛 | copilot | 副操縦士 |
| 代寫 | ghostwriting | 代筆 |
| 幻覺 | hallucination | ハルシネーション |
| 偏好來源（Google） | Preferred Sources | 優先ソース |
| 免費課〈分得清〉〈問得準〉〈讀得懂〉〈寫得住〉〈做得動〉 | Drawing the Line／Asking Precisely／Reading to Understand／Writing That Holds Up／Making It Work（保留中文課名） | 見分ける／的確に問う／読んで分かる／書き切る／動かせる（中国語の講座名も残す） |

## 維護方式

- 站、身分、作者介紹的譯文：`i18n/curated.en.json`、`i18n/curated.ja.json`
- 每筆資源的標題與說明：`i18n/resources.en.json`、`i18n/resources.ja.json`，以 `id` 對應
- README 範本：`i18n/README.en.md`、`i18n/README.ja.md`；CONTRIBUTING 譯文直接放在 `en/`、`ja/`，原文改了要手動同步
- 简体中文全部由 `scripts/build.mjs` 以 OpenCC 從繁中轉換，不要手改 `zh-CN/`
