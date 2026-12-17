<!-- このファイルは scripts/build.mjs が data/ と i18n/ から生成しています。直接編集しないでください -->

# ステージ 08｜AI エージェントと Claude Code

← [ステージ 07｜AI で小さなツールを作る（Vibe Coding）](../stations/07-vibe-coding.md)｜[トップに戻る](../README.md)｜[ステージ 09｜チームと教育現場への導入](../stations/09-adoption.md) →

> 掲載リソースのほとんどは繁体字中国語です。タイトルと説明は日本語訳です。

**このステージで解決すること**：チャットボットは一問一答しかできません。AI にファイルを読ませ、作業させ、一連の流れを最後までやらせたいところです。

**このステージを終えると**：エージェントとチャットの違いを理解し、複数ステップの仕事をエージェントに任せて、その成果を検収できるようになります。

> エージェントはあなたのファイルやアカウントを操作できます。壊れても困らない場所で試し、権限は小さく始めましょう。

> 関連：[台湾 Muse 学習リソースマップ](https://github.com/iamvista/awesome-muse-map-tw)

## 無料ツール

- [Gold VM Manager：AI 程式碼代理的免費 VM 管理桌面工具](https://goldvmmanager.com/)：Mac Apple Silicon 14+ / Win 10·11 x64 桌面工具：一鍵本地 VM、目錄隔離、拖曳傳檔案收結果，管理 Claude Code 等 AI 代理的開發環境；另有 $29 買斷的 Sub-Agent（VM 內的 Claude Code 代理）｜Gold VM Manager（Clark Wang）
- [AI 軍団司令官コンソール](https://lab.vista.tw/m/commander/)：指揮方針と委任テンプレートを設定し、4つの制度ファイルをダウンロード｜Vista Cheng（鄭緯筌）
- [得意技のレシピカード](https://lab.vista.tw/m/recipe/)：質問に答えて、得意技を AI が使えるレシピカードに書き出す｜Vista Cheng（鄭緯筌）
- [AI 軍団編成ツール](https://lab.vista.tw/m/army/)：日々のタスクを、自分・AI・人と AI の協力に振り分ける｜Vista Cheng（鄭緯筌）

## 無料コース

- [無料講座〈做得動〉（動かせる）](https://share.minicoursegenerator.com/-30393949)：AI の結果が合わない時の診断の規律と、4段階の検証｜Vista Cheng（鄭緯筌）

## テンプレート

- [無人会社スタートキット](https://www.vista.tw/company-of-none-kit)：業務の棚卸し表、AI 社員の設定カード、90日計画を収録｜Vista Cheng（鄭緯筌）

## スライド

- [Claude Code インストール完全ガイド](https://slides.vista.tw/claude-code-install-guide/)：Claude Code のインストールを一歩ずつ解説。プログラミング知識は不要　⭐｜Vista Cheng（鄭緯筌）
- [「プロジェクト進捗の副操縦士」を作る｜Claude Code で、あなたに付いてくる仕事の頭脳を育てる](https://slides.vista.tw/progress-copilot/)：Claude Code で、プロジェクトの進捗を覚えている副操縦士を作る｜Vista Cheng（鄭緯筌）
- [Claude Code × Anytype：職場の第二の脳を作る](https://slides.vista.tw/claude-code-anytype/)：Claude Code と Anytype で第二の脳を作る｜Vista Cheng（鄭緯筌）
- [Google Antigravity 完全攻略](https://slides.vista.tw/google-antigravity-guide/)：Google Antigravity の機能と使い始め方を紹介｜Vista Cheng（鄭緯筌）
- [AI エージェント時代を迎える：大学生・大学院生のための Vibe Coding 入門](https://slides.vista.tw/campus-ai-agent-2026/)：学生向けの AI エージェントと Vibe Coding の入門｜Vista Cheng（鄭緯筌）
- [中小企業が AI エージェントで業務効率を上げる方法](https://slides.vista.tw/sme-ai-agent-2026/)：中小企業が AI エージェントで業務効率を上げる方法｜Vista Cheng（鄭緯筌）
- [文献検索スキルをゼロから開発：教授と大学院生のための実践ガイド](https://deck.researcher.tw/decks/lit-search-skill/)：学術データベースの API を呼ぶスキルを6ステップで作る｜Vista Cheng（鄭緯筌）
- [PaperBrain 論文脳：読んだ論文を第二の脳にする](https://deck.researcher.tw/decks/paperbrain/)：AI の論文読解に出典を付け、プログラムで検証する｜Vista Cheng（鄭緯筌）
- [AI エージェントを研究の副操縦士に](https://deck.researcher.tw/decks/research-copilot/)：チャットツールとエージェントの違い、副操縦士と代筆の境界｜Vista Cheng（鄭緯筌）

## 記事

- [AI アシスタントが便利になるほど、自分の判断力を手放さない](https://www.vista.tw/blog/ai-assistant-keep-your-judgment/)：プロンプトインジェクションから考える AI アシスタントのセキュリティとプライバシーのリスク。権限の段階分けと 4 つの利用ルールつき｜Vista Cheng（鄭緯筌）
- [自分のために AI の小さなチームを作った。分担の単位はタスク](https://www.vista.tw/blog/ai-small-team-divide-by-task/)：業務ラインごとに AI アシスタントを 1 人置き、職能ではなくタスクで分担する。自分の仕事の切り分け方を考える 4 つの問いつき｜Vista Cheng（鄭緯筌）
- [どの AI 企業もアシスタントを配る時代に：2026 年の AI アシスタント開放ラッシュがもたらす 6 つの衝撃](https://www.vista.tw/blog/ai-assistant-wave-impact/)：2026 年の AI アシスタント公開タイムラインと、委任、個人データ、乗っ取られる代理人、プラットフォームの囲い込みなど 6 つの衝撃。今すぐできる 3 つのことつき｜Vista Cheng（鄭緯筌）
- [AI アシスタント Muse に毎日学術論文を集めてもらい、Obsidian に保存する方法](https://researcher.tw/articles/daily-academic-papers-obsidian/)：Muse が毎日 5 本の論文を集め、書誌情報を確認し、10 項目を埋めて Obsidian に保存。日曜に 2〜3 本を精読する。選定ルール、フォルダ構成、プロンプトテンプレート付き。｜Vista Cheng（鄭緯筌）
- [Claude の有料プランで使える Claude Duet が台湾で正式リリース：会社員、フリーランス、小規模事業者のための入門ガイド](https://www.vista.tw/blog/claude-duet-ai-agent-taiwan-guide/)：Claude Duet の始め方、利用上限、良い指示の五要素、権限設定、Muse・Dots との比較｜Vista Cheng（鄭緯筌）
- [Facebook アカウントでログインできる Meta Muse が台湾で提供開始：会社員と SNS 運用者のための入門ガイド](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide/)：Meta のパーソナル AI エージェント Muse の始め方、指示の書き方、権限の設定｜Vista Cheng（鄭緯筌）｜関連：[台湾 Muse 学習リソースマップ](https://github.com/iamvista/awesome-muse-map-tw)
- [3 か月で 80 本のスライド：Claude でプレゼンをデザインし、どのページも直せて検証できるようにする方法](https://www.vista.tw/blog/how-i-design-slides-with-claude/)：Claude Code で HTML スライドを作り、デザインシステムと検収の流れで品質を保つ方法｜Vista Cheng（鄭緯筌）
- [AI に動いてもらう前に、依頼書を書いておく](https://www.vista.tw/blog/brief-ai-agent-before-it-acts/)：AI エージェントに任せる前に、目的・材料・形式を書き出す方法｜Vista Cheng（鄭緯筌）
- [同じ作業を5回やったら、ツールにする時だ](https://www.vista.tw/blog/turn-repeated-work-into-tools/)：5回目の繰り返し作業を Claude Code のスキルに変える方法｜Vista Cheng（鄭緯筌）
- [一人会社の次の一歩：社員がいなくてもチームのように回る、AI 無人会社](https://www.vista.tw/blog/ai-unmanned-company/)：朝のレポート担当の執事を例に、無人会社の仕組みを説明｜Vista Cheng（鄭緯筌）
- [Agent Use Cases 入門：1,800 件以上の事例から AI Agent のワークフローを見つける](https://blog.es2idea.com/posts/agent-use-cases-guide/)：公開事例を自分のワークフローに作り替え、指標で検収する｜徐享（享哥）
- [AI エージェントで人脈を管理する](https://www.vista.tw/blog/ai-agent-networking-management/)：名刺の整理と人脈のフォローを、AI エージェントが回す決まった流れにする｜Vista Cheng（鄭緯筌）
- [Codex の Skill と Plugin は何が違う？個人のワークフローからチームへの引き渡しまで](https://blog.es2idea.com/posts/codex-skills-vs-plugins/)：引き継ぎの場面から Skill、MCP、Plugin の役割分担を説明｜徐享（享哥）
- [勢い任せのコーディングから、規律あるエージェントエンジニアリングへ：2026年 Vibe Coding 進化ガイド](https://builder.tw/blog/vibe-coding-to-agentic-engineering-2026/)：Agentic Engineering の採用データと事例を整理｜Vista Cheng（鄭緯筌）
- [日本のアイドルの転身記：コードを1行も知らなかった彼女が、10日で配信システム一式を作った](https://builder.tw/blog/karin-live-stream-vibe-coding/)：非エンジニアが Claude Code で10日間かけて配信システムを作った｜Vista Cheng（鄭緯筌）
- [何でも自分で抱えない：AI 軍団に仕事を任せる6ステップのワークフロー](https://www.vista.tw/blog/ai-army-delegation-pipeline/)：仕事を AI 軍団に任せるための6ステップのワークフロー｜Vista Cheng（鄭緯筌）
- [3か月、一人、Claude Code という軍隊：AI で一シーズン分の事業の土台を築いた方法](https://www.vista.tw/blog/claude-code-army-three-months/)：一人が Claude Code で3か月かけて事業の土台を築いた記録｜Vista Cheng（鄭緯筌）
- [毎日の振り返りが、声をかけてくれるダッシュボードに育つまで：コードを1行も書かない無人会社の記録](https://www.vista.tw/blog/daily-review-pulse-dashboard/)：音声での振り返りを、リマインドするダッシュボードにつなぐ｜Vista Cheng（鄭緯筌）
- [Claude Code で人生初の Facebook 広告を出した：初心者が踏んだ5つの落とし穴と、見つけた抜け道](https://www.vista.tw/blog/claude-code-first-facebook-ad/)：Claude Code で Facebook 広告を出す時の5つの落とし穴｜Vista Cheng（鄭緯筌）
- [AI での画像生成の経験を、繰り返し使える Codex スキルにする方法](https://www.vista.tw/blog/codex-skill-commercial-visuals/)：AI 画像生成の流れを、再利用できる Codex スキルにする｜Vista Cheng（鄭緯筌）
- [AI とおしゃべりするのはやめよう：中小企業が AI エージェントで業務効率を上げる方法](https://www.vista.tw/blog/sme-ai-agent-efficiency/)：中小企業が仕事を AI エージェントに任せるやり方｜Vista Cheng（鄭緯筌）
- [できるのに毎回説明し直していることは、1枚のカードにする価値がある：得意技を AI の取扱説明書にする](https://www.vista.tw/blog/turn-your-skill-into-a-recipe-card/)：得意技を AI 向けの取扱説明書として書き出す方法｜Vista Cheng（鄭緯筌）
- [コンテンツ制作ラインを1つのスキルにした：AI にレシピカードを渡せば、毎回プロンプトを打ち直さなくていい](https://www.vista.tw/blog/turn-your-workflow-into-a-skill/)：コンテンツ制作ラインをワンコマンドで呼べるスキルにまとめる｜Vista Cheng（鄭緯筌）
- [ノートが返事をし始めたら：Claude × Anytype の9つの活用法で、第二の脳を考える仕事仲間に](https://www.vista.tw/blog/claude-anytype-notes-that-talk-back/)：Claude と Anytype をつなぐ、仕事での9つの使い方｜Vista Cheng（鄭緯筌）
- [Claude にノートを読ませる：会社員のための Anytype × MCP 第二の脳入門](https://www.vista.tw/blog/claude-read-your-notes-anytype-mcp-guide/)：初心者が Claude を Anytype につなぐ入門手順｜Vista Cheng（鄭緯筌）
- [第二の脳の次の一歩：Obsidian と Anytype に MCP を入れる](https://www.vista.tw/blog/mcp-second-brain-obsidian-anytype/)：Obsidian と Anytype に MCP を入れる方法｜Vista Cheng（鄭緯筌）
- [160本の記事を Claude Code に取り込んだら、個人の実践コーチができた](https://www.vista.tw/blog/knowledge-coach-system/)：記事を Claude Code に取り込み、個人の実践コーチにする｜Vista Cheng（鄭緯筌）
- [Claude Code で8人の秘書チームを作った](https://www.vista.tw/blog/ai-secretary-team/)：Claude Code で8人の仮想秘書チームを組む方法｜Vista Cheng（鄭緯筌）
- [なぜ今が Claude Code を学ぶ最良のタイミングなのか？](https://www.vista.tw/blog/why-now-best-time-learn-claude-code/)：今 Claude Code を学び始めるのがよい理由を説明｜Vista Cheng（鄭緯筌）
- [Claude Code でプログラミング：文系・ゼロからの完全独学ガイド（プラン、インストール、ロードマップ）](https://www.vista.tw/blog/claude-code-liberal-arts-guide/)：文系の初心者が Claude Code を独学するプランとロードマップ｜Vista Cheng（鄭緯筌）
- [会社員は AI エージェントをどう使う？ AI に聞くから、AI にやってもらうへの転換](https://www.vista.tw/blog/how-professionals-leverage-ai-agents/)：AI エージェントとチャットボットの違いと、3つの導入場面｜Vista Cheng（鄭緯筌）
- [n8n MCP インストール完全ガイド：AI に n8n ワークフローを自動生成させる](https://blog.es2idea.com/posts/n8n-mcp-installation-guide-ai-workflow/)：Mac で n8n MCP を接続し、ニュース要約を試作する｜徐享（享哥）
- [AI が書くだけでなく、調査・レイアウト・公開までやってくれたら：Claude Code で作ったコンテンツ制作ライン](https://www.vista.tw/blog/claude-code-content-creation-workflow/)：Claude Code で調査から公開までをつなぐコンテンツライン｜Vista Cheng（鄭緯筌）
- [Claude Code はエンジニア専用ではない：ナレッジワーカーが驚く5つの実践的な使い方](https://www.vista.tw/blog/claude-code-for-knowledge-workers/)：ナレッジワーカーが Claude Code を使う5つの実践例｜Vista Cheng（鄭緯筌）
- [Ulysses + Claude + MCP：AI で動くスマートな執筆システムを作り、生産性を倍にする](https://www.vista.tw/blog/ulysses-claude-mcp-writing-workflow/)：Ulysses に Claude と MCP を組み合わせた執筆システム｜Vista Cheng（鄭緯筌）

## 有料の発展教材（作者制作）

掲載作者自身の有料講座とハンドブックです。さらに学びたい人のための紹介で、このステージに必須ではありません。

- [『AI 無人公司』（AI 無人会社）](https://www.vista.tw/books/companyofnone)：一人と AI チームでの会社運営を解説、2027年1月7日発売｜Vista Cheng（鄭緯筌）
- [AI エージェントとスキルの学術ワークブック](https://go.vista.tw/product/sWNk6K1WX1SOSV73fQjB)：Claude Code に文献確認と執筆を任せる方法。スキル付き｜Vista Cheng（鄭緯筌）

---

← [ステージ 07｜AI で小さなツールを作る（Vibe Coding）](../stations/07-vibe-coding.md)｜[トップに戻る](../README.md)｜[ステージ 09｜チームと教育現場への導入](../stations/09-adoption.md) →
