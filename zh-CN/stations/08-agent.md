<!-- 本档由 scripts/build.mjs 自动产生，请改 data/ 后重跑，不要手改 -->

# 第 08 站｜AI Agent 与 Claude Code

← [第 07 站｜用 AI 做出小工具（Vibe Coding）](../stations/07-vibe-coding.md)｜[回到总览](../README.md)｜[第 09 站｜导入团队与教学现场](../stations/09-adoption.md) →

**这一站解决什么**：聊天机器人只会一问一答，想让 AI 直接读档、做事、跑完一整段流程。

**走完这一站**：理解 Agent 跟聊天的差别，能把一件多步骤的工作交办给 Agent，并验收它的成果。

> Agent 能动到你的文件与帐号。先在不怕弄坏的地方试，给它的权限从小开始。

> 延伸阅读：[台湾 Muse 学习资源地图](https://github.com/iamvista/awesome-muse-map-tw)

## 免费工具

- [Gold VM Manager：AI 代码代理的免费 VM 管理桌面工具](https://goldvmmanager.com/)：Mac Apple Silicon 14+ / Win 10·11 x64 桌面工具：一键本地 VM、目录隔离、拖曳传文件收结果，管理 Claude Code 等 AI 代理的开发环境；另有 $29 买断的 Sub-Agent（VM 内的 Claude Code 代理）｜Gold VM Manager（Clark Wang）
- [AI 军团指挥官控制台](https://lab.vista.tw/m/commander/)：设置指挥哲学与委派范本，下载四份制度档｜Vista Cheng（郑纬筌）
- [拿手绝活食谱卡](https://lab.vista.tw/m/recipe/)：回答问题，把拿手绝活写成 AI 可用的食谱卡｜Vista Cheng（郑纬筌）
- [AI 军团编制器](https://lab.vista.tw/m/army/)：把日常任务分给自己、AI 或人机协作｜Vista Cheng（郑纬筌）

## 免费课程

- [免费课〈做得动〉](https://share.minicoursegenerator.com/-30393949)：AI 结果不对时的诊断纪律与四阶段验证｜Vista Cheng（郑纬筌）

## 模板

- [无人公司启动包](https://www.vista.tw/company-of-none-kit)：含工作盘点表、AI 员工设置卡与九十天计划｜Vista Cheng（郑纬筌）

## 演示文稿

- [Claude Code 完全安装指南](https://slides.vista.tw/claude-code-install-guide/)：一步步教你安装 Claude Code，不需程序基础　⭐｜Vista Cheng（郑纬筌）
- [打造你的「项目进度副驾」｜用 Claude Code 养一个跟得上你的工作大脑](https://slides.vista.tw/progress-copilot/)：用 Claude Code 做一个记得项目进度的副驾｜Vista Cheng（郑纬筌）
- [Claude Code × Anytype：打造职场第二大脑](https://slides.vista.tw/claude-code-anytype/)：用 Claude Code 与 Anytype 建第二大脑｜Vista Cheng（郑纬筌）
- [Google Antigravity 完全攻略](https://slides.vista.tw/google-antigravity-guide/)：介绍 Google Antigravity 的功能与上手方式｜Vista Cheng（郑纬筌）
- [拥抱 AI Agent 时代：大学生与研究生的 vibe coding 入门](https://slides.vista.tw/campus-ai-agent-2026/)：给学生的 AI Agent 与 Vibe Coding 入门｜Vista Cheng（郑纬筌）
- [中小企业如何用 AI Agent 提升营运效率](https://slides.vista.tw/sme-ai-agent-2026/)：中小企业如何用 AI Agent 提升营运效率｜Vista Cheng（郑纬筌）
- [从零开发文献搜索 Skill：给教授与研究生的实作指南](https://deck.researcher.tw/decks/lit-search-skill/)：六步骤打造调用学术数据库 API 的 Skill｜Vista Cheng（郑纬筌）
- [PaperBrain 论文脑：把读过的论文变成第二大脑](https://deck.researcher.tw/decks/paperbrain/)：让 AI 读论文的产出带出处并用程序验证｜Vista Cheng（郑纬筌）
- [让 AI Agent 当你的研究副驾驶](https://deck.researcher.tw/decks/research-copilot/)：聊天工具与 Agent 的差别、副驾驶与代写的界线｜Vista Cheng（郑纬筌）

## 文章

- [AI 助理愈好用，愈要守住自己的判断力](https://www.vista.tw/blog/ai-assistant-keep-your-judgment/)：从提示注入谈 AI 助理的资安与隐私风险，附权限分级与四条使用界线｜Vista Cheng（郑纬筌）
- [我替自己组了一支 AI 小团队，分工的单位是任务](https://www.vista.tw/blog/ai-small-team-divide-by-task/)：一条业务线配一个 AI 助理，按任务而非职能分工，附四题工作切分自我盘点｜Vista Cheng（郑纬筌）
- [当每家 AI 公司都发给你一个助理：2026 年 AI 助理开放潮带来的六个冲击](https://www.vista.tw/blog/ai-assistant-wave-impact/)：整理 2026 年 AI 助理上线时间轴，拆解委派、个资、代理人被骇、平台锁定等六个冲击，附三件现在就能做的事｜Vista Cheng（郑纬筌）
- [我如何让 Muse 每天帮我搜集期刊文献，并收进 Obsidian](https://researcher.tw/articles/daily-academic-papers-obsidian/)：让 Muse 每天搜集 5 篇期刊论文、核对书目信息、填好十个固定字段存进 Obsidian，周日再挑 2 到 3 篇精读，附筛选规则、文件夹结构与提示词范本｜Vista Cheng（郑纬筌）
- [订阅 Claude 就能用的 Claude Duet，现在正式对台湾开放了：上班族、接案者与小老板的上手教学](https://www.vista.tw/blog/claude-duet-ai-agent-taiwan-guide/)：Claude Duet 的上手步骤、额度、指令五要素与权限设置，并与 Muse、Dots 比较｜Vista Cheng（郑纬筌）
- [用脸书帐号就能登录的 Meta Muse 开放台湾了：上班族与社区经营者的上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide/)：Meta 个人 AI 代理 Muse 的上手步骤、指令写法与权限设置｜Vista Cheng（郑纬筌）｜延伸阅读：[台湾 Muse 学习资源地图](https://github.com/iamvista/awesome-muse-map-tw)
- [三个月做了八十份演示文稿：我怎么用 Claude 设计演示文稿，让每一页都改得动、验得了](https://www.vista.tw/blog/how-i-design-slides-with-claude/)：用 Claude Code 做 HTML 演示文稿，加上设计系统与验收流程｜Vista Cheng（郑纬筌）
- [让 AI 动手之前，先写好交办单](https://www.vista.tw/blog/brief-ai-agent-before-it-acts/)：交办 AI Agent 前，先写目标、材料、格式的做法｜Vista Cheng（郑纬筌）
- [同一件事做到第五次，就该把它变成工具](https://www.vista.tw/blog/turn-repeated-work-into-tools/)：第五次重复做的事，改成 Claude Code skill｜Vista Cheng（郑纬筌）
- [一人公司的下一步：没有员工，也能运作得像一个团队的 AI 无人公司](https://www.vista.tw/blog/ai-unmanned-company/)：以晨报管家为例，说明无人公司怎么运作｜Vista Cheng（郑纬筌）
- [Agent Use Cases 教学：从 1,800 多个案例找到 AI Agent 工作流](https://blog.es2idea.com/posts/agent-use-cases-guide/)：把公开案例改成自己的工作流程，再用指针验收｜徐享（享哥）
- [人脉管理，善用 AI Agent](https://www.vista.tw/blog/ai-agent-networking-management/)：用 AI Agent 把名片整理与人脉跟进变成固定流程｜Vista Cheng（郑纬筌）
- [Codex Skill 与 Plugin 到底差在哪？从个人工作流到团队交付](https://blog.es2idea.com/posts/codex-skills-vs-plugins/)：用交接情境说明 Skill、MCP 和 Plugin 的分工｜徐享（享哥）
- [从凭感觉写程序，到有纪律的 Agent 工程：2026 年 Vibe Coding 全面进化指南](https://builder.tw/blog/vibe-coding-to-agentic-engineering-2026/)：整理 Agentic Engineering 采用数据与案例｜Vista Cheng（郑纬筌）
- [日本偶像转型记：她连一进程式码都不懂，却在十天内做出了整套直播系统](https://builder.tw/blog/karin-live-stream-vibe-coding/)：一位非工程师用 Claude Code 十天做出直播系统｜Vista Cheng（郑纬筌）
- [别再什么都自己扛：把工作交给 AI 军团的六步工作流](https://www.vista.tw/blog/ai-army-delegation-pipeline/)：把工作交给 AI 军团的六步工作流｜Vista Cheng（郑纬筌）
- [三个月，一个人，一支名为 Claude Code 的军队：我怎么用 AI 盖出一整季的事业地基](https://www.vista.tw/blog/claude-code-army-three-months/)：一个人用 Claude Code 三个月建事业地基｜Vista Cheng（郑纬筌）
- [每日覆盘如何长成一座会回头提醒我的仪表板：我一进程式都没写的无人公司实录](https://www.vista.tw/blog/daily-review-pulse-dashboard/)：语音覆盘如何接成会提醒人的仪表板｜Vista Cheng（郑纬筌）
- [我用 Claude Code 投出人生第一支 Facebook 广告：新手踩过的五个雷，与最后找到的那条活路](https://www.vista.tw/blog/claude-code-first-facebook-ad/)：Claude Code 投 Facebook 广告的五个坑｜Vista Cheng（郑纬筌）
- [如何把一次 AI 产图经验，做成可重复使用的 Codex Skill](https://www.vista.tw/blog/codex-skill-commercial-visuals/)：把 AI 产图流程做成可重复使用的 Codex skill｜Vista Cheng（郑纬筌）
- [不要再跟 AI 聊天了：中小企业如何用 AI Agent 提升营运效率](https://www.vista.tw/blog/sme-ai-agent-efficiency/)：中小企业把任务交办给 AI Agent 的做法｜Vista Cheng（郑纬筌）
- [你会、但每次都得重讲的那件事，值得写成一张卡：把拿手绝活变成 AI 的说明书](https://www.vista.tw/blog/turn-your-skill-into-a-recipe-card/)：把拿手绝活写成给 AI 的说明书｜Vista Cheng（郑纬筌）
- [我把一条内容生产线，写成了一个 skill：给 AI 一张食谱卡，从此不必每次重打提示](https://www.vista.tw/blog/turn-your-workflow-into-a-skill/)：把内容生产线封装成可一键调用的 skill｜Vista Cheng（郑纬筌）
- [当笔记开始回话：9 个 Claude × Anytype 妙用，把第二大脑变成会思考的工作伙伴](https://www.vista.tw/blog/claude-anytype-notes-that-talk-back/)：Claude 串接 Anytype 的九个职场用法｜Vista Cheng（郑纬筌）
- [让 Claude 读懂你的笔记：写给上班族的 Anytype × MCP 第二大脑入门指南](https://www.vista.tw/blog/claude-read-your-notes-anytype-mcp-guide/)：新手把 Claude 串上 Anytype 的入门步骤｜Vista Cheng（郑纬筌）
- [第二大脑的下一步：替 Obsidian 与 Anytype 装上 MCP](https://www.vista.tw/blog/mcp-second-brain-obsidian-anytype/)：替 Obsidian 与 Anytype 装上 MCP｜Vista Cheng（郑纬筌）
- [我把 160 篇文章导入 Claude Code，多了一个私人实践教练](https://www.vista.tw/blog/knowledge-coach-system/)：把文章导入 Claude Code，做成私人实践教练｜Vista Cheng（郑纬筌）
- [我用 Claude Code 帮自己组了一个 8 人秘书团队](https://www.vista.tw/blog/ai-secretary-team/)：用 Claude Code 组八人虚拟秘书团队｜Vista Cheng（郑纬筌）
- [为什么现在是学习 Claude Code 的最佳时机？](https://www.vista.tw/blog/why-now-best-time-learn-claude-code/)：说明为何现在适合开始学 Claude Code｜Vista Cheng（郑纬筌）
- [用 Claude Code 写程序：文组人零基础完全自学指南（方案、安装、路线图）](https://www.vista.tw/blog/claude-code-liberal-arts-guide/)：文组零基础自学 Claude Code 的方案与路线图｜Vista Cheng（郑纬筌）
- [职场人士如何善用 AI Agent？从问 AI 到让 AI 帮你做的关键转变](https://www.vista.tw/blog/how-professionals-leverage-ai-agents/)：AI Agent 与聊天机器人的差异与三个导入场景｜Vista Cheng（郑纬筌）
- [n8n MCP 完整安装教学：让 AI 帮你自动生成 n8n 工作流](https://blog.es2idea.com/posts/n8n-mcp-installation-guide-ai-workflow/)：在 Mac 接上 n8n MCP，试做新闻摘要｜徐享（享哥）
- [当 AI 不只帮你写，还帮你研究、排版和发布：我用 Claude Code 打造的内容生产线](https://www.vista.tw/blog/claude-code-content-creation-workflow/)：用 Claude Code 串起研究到发布的内容线｜Vista Cheng（郑纬筌）
- [Claude Code 不只是工程师的工具：五个让知识工作者惊艳的实战用法](https://www.vista.tw/blog/claude-code-for-knowledge-workers/)：知识工作者用 Claude Code 的五个实战用法｜Vista Cheng（郑纬筌）
- [Ulysses + Claude + MCP：打造 AI 驱动的智能写作系统，让产出效率翻倍](https://www.vista.tw/blog/ulysses-claude-mcp-writing-workflow/)：Ulysses 搭配 Claude 与 MCP 的写作系统｜Vista Cheng（郑纬筌）

## 付费延伸（作者自制）

以下是收录作者自己的付费课程与手册，列出来方便想深入的人，不是这一站的必要条件。

- [AI 无人公司](https://www.vista.tw/books/companyofnone)：一个人加一支 AI 团队如何运作，2027-01-07 上市｜Vista Cheng（郑纬筌）
- [AI Agent 与 skill 学术工作手册](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB)：Claude Code 交办文献查证与撰写，附 skill｜Vista Cheng（郑纬筌）

---

← [第 07 站｜用 AI 做出小工具（Vibe Coding）](../stations/07-vibe-coding.md)｜[回到总览](../README.md)｜[第 09 站｜导入团队与教学现场](../stations/09-adoption.md) →
