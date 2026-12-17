<!-- 本檔由 scripts/build.mjs 自動產生，請改 data/ 後重跑，不要手改 -->

# 第 08 站｜AI Agent 與 Claude Code

← [第 07 站｜用 AI 做出小工具（Vibe Coding）](../stations/07-vibe-coding.md)｜[回到總覽](../README.md)｜[第 09 站｜導入團隊與教學現場](../stations/09-adoption.md) →

**這一站解決什麼**：聊天機器人只會一問一答，想讓 AI 直接讀檔、做事、跑完一整段流程。

**走完這一站**：理解 Agent 跟聊天的差別，能把一件多步驟的工作交辦給 Agent，並驗收它的成果。

> Agent 能動到你的檔案與帳號。先在不怕弄壞的地方試，給它的權限從小開始。

> 延伸閱讀：[臺灣 Muse 學習資源地圖](https://github.com/iamvista/awesome-muse-map-tw)

## 免費工具

- [Gold VM Manager：AI 程式碼代理的免費 VM 管理桌面工具](https://goldvmmanager.com/)：Mac Apple Silicon 14+ / Win 10·11 x64 桌面工具：一鍵本地 VM、目錄隔離、拖曳傳檔案收結果，管理 Claude Code 等 AI 代理的開發環境；另有 $29 買斷的 Sub-Agent（VM 內的 Claude Code 代理）｜Gold VM Manager（Clark Wang）
- [AI 軍團指揮官控制檯](https://lab.vista.tw/m/commander/)：設定指揮哲學與委派範本，下載四份制度檔｜Vista Cheng（鄭緯筌）
- [拿手絕活食譜卡](https://lab.vista.tw/m/recipe/)：回答問題，把拿手絕活寫成 AI 可用的食譜卡｜Vista Cheng（鄭緯筌）
- [AI 軍團編制器](https://lab.vista.tw/m/army/)：把日常任務分給自己、AI 或人機協作｜Vista Cheng（鄭緯筌）

## 免費課程

- [免費課〈做得動〉](https://share.minicoursegenerator.com/-30393949)：AI 結果不對時的診斷紀律與四階段驗證｜Vista Cheng（鄭緯筌）

## 模板

- [無人公司啟動包](https://www.vista.tw/company-of-none-kit)：含工作盤點表、AI 員工設定卡與九十天計畫｜Vista Cheng（鄭緯筌）

## 簡報

- [Claude Code 完全安裝指南](https://slides.vista.tw/claude-code-install-guide/)：一步步教你安裝 Claude Code，不需程式基礎　⭐｜Vista Cheng（鄭緯筌）
- [打造你的「專案進度副駕」｜用 Claude Code 養一個跟得上你的工作大腦](https://slides.vista.tw/progress-copilot/)：用 Claude Code 做一個記得專案進度的副駕｜Vista Cheng（鄭緯筌）
- [Claude Code × Anytype：打造職場第二大腦](https://slides.vista.tw/claude-code-anytype/)：用 Claude Code 與 Anytype 建第二大腦｜Vista Cheng（鄭緯筌）
- [Google Antigravity 完全攻略](https://slides.vista.tw/google-antigravity-guide/)：介紹 Google Antigravity 的功能與上手方式｜Vista Cheng（鄭緯筌）
- [擁抱 AI Agent 時代：大學生與研究生的 vibe coding 入門](https://slides.vista.tw/campus-ai-agent-2026/)：給學生的 AI Agent 與 Vibe Coding 入門｜Vista Cheng（鄭緯筌）
- [中小企業如何用 AI Agent 提升營運效率](https://slides.vista.tw/sme-ai-agent-2026/)：中小企業如何用 AI Agent 提升營運效率｜Vista Cheng（鄭緯筌）
- [從零開發文獻搜尋 Skill：給教授與研究生的實作指南](https://deck.researcher.tw/decks/lit-search-skill/)：六步驟打造呼叫學術資料庫 API 的 Skill｜Vista Cheng（鄭緯筌）
- [PaperBrain 論文腦：把讀過的論文變成第二大腦](https://deck.researcher.tw/decks/paperbrain/)：讓 AI 讀論文的產出帶出處並用程式驗證｜Vista Cheng（鄭緯筌）
- [讓 AI Agent 當你的研究副駕駛](https://deck.researcher.tw/decks/research-copilot/)：聊天工具與 Agent 的差別、副駕駛與代寫的界線｜Vista Cheng（鄭緯筌）

## 文章

- [AI 助理愈好用，愈要守住自己的判斷力](https://www.vista.tw/blog/ai-assistant-keep-your-judgment/)：從提示注入談 AI 助理的資安與隱私風險，附權限分級與四條使用界線｜Vista Cheng（鄭緯筌）
- [我替自己組了一支 AI 小團隊，分工的單位是任務](https://www.vista.tw/blog/ai-small-team-divide-by-task/)：一條業務線配一個 AI 助理，按任務而非職能分工，附四題工作切分自我盤點｜Vista Cheng（鄭緯筌）
- [當每家 AI 公司都發給你一個助理：2026 年 AI 助理開放潮帶來的六個衝擊](https://www.vista.tw/blog/ai-assistant-wave-impact/)：整理 2026 年 AI 助理上線時間軸，拆解委派、個資、代理人被駭、平臺鎖定等六個衝擊，附三件現在就能做的事｜Vista Cheng（鄭緯筌）
- [我如何讓 Muse 每天幫我搜集期刊文獻，並收進 Obsidian](https://researcher.tw/articles/daily-academic-papers-obsidian/)：讓 Muse 每天搜集 5 篇期刊論文、核對書目資訊、填好十個固定欄位存進 Obsidian，週日再挑 2 到 3 篇精讀，附篩選規則、資料夾結構與提示詞範本｜Vista Cheng（鄭緯筌）
- [訂閱 Claude 就能用的 Claude Duet，現在正式對臺灣開放了：上班族、接案者與小老闆的上手教學](https://www.vista.tw/blog/claude-duet-ai-agent-taiwan-guide/)：Claude Duet 的上手步驟、額度、指令五要素與權限設定，並與 Muse、Dots 比較｜Vista Cheng（鄭緯筌）
- [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide/)：Meta 個人 AI 代理 Muse 的上手步驟、指令寫法與權限設定｜Vista Cheng（鄭緯筌）｜延伸閱讀：[臺灣 Muse 學習資源地圖](https://github.com/iamvista/awesome-muse-map-tw)
- [三個月做了八十份簡報：我怎麼用 Claude 設計簡報，讓每一頁都改得動、驗得了](https://www.vista.tw/blog/how-i-design-slides-with-claude/)：用 Claude Code 做 HTML 簡報，加上設計系統與驗收流程｜Vista Cheng（鄭緯筌）
- [讓 AI 動手之前，先寫好交辦單](https://www.vista.tw/blog/brief-ai-agent-before-it-acts/)：交辦 AI Agent 前，先寫目標、材料、格式的做法｜Vista Cheng（鄭緯筌）
- [同一件事做到第五次，就該把它變成工具](https://www.vista.tw/blog/turn-repeated-work-into-tools/)：第五次重複做的事，改成 Claude Code skill｜Vista Cheng（鄭緯筌）
- [一人公司的下一步：沒有員工，也能運作得像一個團隊的 AI 無人公司](https://www.vista.tw/blog/ai-unmanned-company/)：以晨報管家為例，說明無人公司怎麼運作｜Vista Cheng（鄭緯筌）
- [Agent Use Cases 教學：從 1,800 多個案例找到 AI Agent 工作流](https://blog.es2idea.com/posts/agent-use-cases-guide/)：把公開案例改成自己的工作流程，再用指標驗收｜徐享（享哥）
- [人脈管理，善用 AI Agent](https://www.vista.tw/blog/ai-agent-networking-management/)：用 AI Agent 把名片整理與人脈跟進變成固定流程｜Vista Cheng（鄭緯筌）
- [Codex Skill 與 Plugin 到底差在哪？從個人工作流到團隊交付](https://blog.es2idea.com/posts/codex-skills-vs-plugins/)：用交接情境說明 Skill、MCP 和 Plugin 的分工｜徐享（享哥）
- [從憑感覺寫程式，到有紀律的 Agent 工程：2026 年 Vibe Coding 全面進化指南](https://builder.tw/blog/vibe-coding-to-agentic-engineering-2026/)：整理 Agentic Engineering 採用數據與案例｜Vista Cheng（鄭緯筌）
- [日本偶像轉型記：她連一行程式碼都不懂，卻在十天內做出了整套直播系統](https://builder.tw/blog/karin-live-stream-vibe-coding/)：一位非工程師用 Claude Code 十天做出直播系統｜Vista Cheng（鄭緯筌）
- [別再什麼都自己扛：把工作交給 AI 軍團的六步工作流](https://www.vista.tw/blog/ai-army-delegation-pipeline/)：把工作交給 AI 軍團的六步工作流｜Vista Cheng（鄭緯筌）
- [三個月，一個人，一支名為 Claude Code 的軍隊：我怎麼用 AI 蓋出一整季的事業地基](https://www.vista.tw/blog/claude-code-army-three-months/)：一個人用 Claude Code 三個月建事業地基｜Vista Cheng（鄭緯筌）
- [每日覆盤如何長成一座會回頭提醒我的儀表板：我一行程式都沒寫的無人公司實錄](https://www.vista.tw/blog/daily-review-pulse-dashboard/)：語音覆盤如何接成會提醒人的儀表板｜Vista Cheng（鄭緯筌）
- [我用 Claude Code 投出人生第一支 Facebook 廣告：新手踩過的五個雷，與最後找到的那條活路](https://www.vista.tw/blog/claude-code-first-facebook-ad/)：Claude Code 投 Facebook 廣告的五個坑｜Vista Cheng（鄭緯筌）
- [如何把一次 AI 產圖經驗，做成可重複使用的 Codex Skill](https://www.vista.tw/blog/codex-skill-commercial-visuals/)：把 AI 產圖流程做成可重複使用的 Codex skill｜Vista Cheng（鄭緯筌）
- [不要再跟 AI 聊天了：中小企業如何用 AI Agent 提升營運效率](https://www.vista.tw/blog/sme-ai-agent-efficiency/)：中小企業把任務交辦給 AI Agent 的做法｜Vista Cheng（鄭緯筌）
- [你會、但每次都得重講的那件事，值得寫成一張卡：把拿手絕活變成 AI 的說明書](https://www.vista.tw/blog/turn-your-skill-into-a-recipe-card/)：把拿手絕活寫成給 AI 的說明書｜Vista Cheng（鄭緯筌）
- [我把一條內容生產線，寫成了一個 skill：給 AI 一張食譜卡，從此不必每次重打提示](https://www.vista.tw/blog/turn-your-workflow-into-a-skill/)：把內容生產線封裝成可一鍵呼叫的 skill｜Vista Cheng（鄭緯筌）
- [當筆記開始回話：9 個 Claude × Anytype 妙用，把第二大腦變成會思考的工作夥伴](https://www.vista.tw/blog/claude-anytype-notes-that-talk-back/)：Claude 串接 Anytype 的九個職場用法｜Vista Cheng（鄭緯筌）
- [讓 Claude 讀懂你的筆記：寫給上班族的 Anytype × MCP 第二大腦入門指南](https://www.vista.tw/blog/claude-read-your-notes-anytype-mcp-guide/)：新手把 Claude 串上 Anytype 的入門步驟｜Vista Cheng（鄭緯筌）
- [第二大腦的下一步：替 Obsidian 與 Anytype 裝上 MCP](https://www.vista.tw/blog/mcp-second-brain-obsidian-anytype/)：替 Obsidian 與 Anytype 裝上 MCP｜Vista Cheng（鄭緯筌）
- [我把 160 篇文章匯入 Claude Code，多了一個私人實踐教練](https://www.vista.tw/blog/knowledge-coach-system/)：把文章匯入 Claude Code，做成私人實踐教練｜Vista Cheng（鄭緯筌）
- [我用 Claude Code 幫自己組了一個 8 人秘書團隊](https://www.vista.tw/blog/ai-secretary-team/)：用 Claude Code 組八人虛擬秘書團隊｜Vista Cheng（鄭緯筌）
- [為什麼現在是學習 Claude Code 的最佳時機？](https://www.vista.tw/blog/why-now-best-time-learn-claude-code/)：說明為何現在適合開始學 Claude Code｜Vista Cheng（鄭緯筌）
- [用 Claude Code 寫程式：文組人零基礎完全自學指南（方案、安裝、路線圖）](https://www.vista.tw/blog/claude-code-liberal-arts-guide/)：文組零基礎自學 Claude Code 的方案與路線圖｜Vista Cheng（鄭緯筌）
- [職場人士如何善用 AI Agent？從問 AI 到讓 AI 幫你做的關鍵轉變](https://www.vista.tw/blog/how-professionals-leverage-ai-agents/)：AI Agent 與聊天機器人的差異與三個導入場景｜Vista Cheng（鄭緯筌）
- [n8n MCP 完整安裝教學：讓 AI 幫你自動生成 n8n 工作流](https://blog.es2idea.com/posts/n8n-mcp-installation-guide-ai-workflow/)：在 Mac 接上 n8n MCP，試做新聞摘要｜徐享（享哥）
- [當 AI 不只幫你寫，還幫你研究、排版和發布：我用 Claude Code 打造的內容生產線](https://www.vista.tw/blog/claude-code-content-creation-workflow/)：用 Claude Code 串起研究到發布的內容線｜Vista Cheng（鄭緯筌）
- [Claude Code 不只是工程師的工具：五個讓知識工作者驚豔的實戰用法](https://www.vista.tw/blog/claude-code-for-knowledge-workers/)：知識工作者用 Claude Code 的五個實戰用法｜Vista Cheng（鄭緯筌）
- [Ulysses + Claude + MCP：打造 AI 驅動的智慧寫作系統，讓產出效率翻倍](https://www.vista.tw/blog/ulysses-claude-mcp-writing-workflow/)：Ulysses 搭配 Claude 與 MCP 的寫作系統｜Vista Cheng（鄭緯筌）

## 付費延伸（作者自製）

以下是收錄作者自己的付費課程與手冊，列出來方便想深入的人，不是這一站的必要條件。

- [AI 無人公司](https://www.vista.tw/books/companyofnone)：一個人加一支 AI 團隊如何運作，2027-01-07 上市｜Vista Cheng（鄭緯筌）
- [AI Agent 與 skill 學術工作手冊](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB)：Claude Code 交辦文獻查證與撰寫，附 skill｜Vista Cheng（鄭緯筌）

---

← [第 07 站｜用 AI 做出小工具（Vibe Coding）](../stations/07-vibe-coding.md)｜[回到總覽](../README.md)｜[第 09 站｜導入團隊與教學現場](../stations/09-adoption.md) →
