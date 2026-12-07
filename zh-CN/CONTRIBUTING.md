# 参与贡献

谢谢你愿意帮这份地图变得更好。

1. **回报失效链接或过期信息**：[填推荐资源表单](https://github.com/iamvista/awesome-ai-learning-tw/issues/new?template=recommend-resource.yml) 告诉我们。
2. **推荐一项资源**：开 issue 说明它解决哪一站的什么问题、适合哪种身分。
3. **更正错字或用语**：直接开 PR。
4. **申请成为收录作者**：见 [JOIN.md](JOIN.md)，可以用 GitHub 表单或联系表单报名，不需要会写程序。

## 资源收录标准

- 说得出属于哪一站、解决什么具体问题。
- 内容以繁体中文为主，或对台湾读者特别有用。
- 不用付费就看得到实质内容。付费课程与手册只放在 [PRODUCTS.md](PRODUCTS.md)。
- 不以「保证赚钱」「绕过 AI 侦测」「代写作业或论文」为卖点。

## 作者收录标准

想以作者身分被收录，需要同时符合：

- 至少 5 项公开、免费、AI 主题的教学资源（文章、视频、免费课、模板或工具）。2026 年 12 月首批受邀作者（钟婷、玉米老师、漂漂老师）不受此门槛限制，之后申请者照标准，见 [JOIN.md](JOIN.md)。
- 近一年内仍有更新。
- 由作者本人或其团队报名并提供数据（GitHub 表单、联系表单或 PR 皆可，见 [JOIN.md](JOIN.md)），公开前由作者确认。
- 付费课程与手册一律只列在 [PRODUCTS.md](PRODUCTS.md) 与各站末尾的「付费延伸」，所有作者（包括维护者）适用同一套规则。

我们不依交情决定收谁：符合标准、本人提出，就收。维护者也可能依公开数据先替作者整理页面，这类页面会标示「预览稿」，作者本人可以随时确认、修改或要求撤下。

## 条目格式

`data/resources.json` 的一笔资源：

```json
{
  "id": "kebab-case-unique-id",
  "title": "原标题",
  "url": "https://完整网址",
  "type": "article",
  "free": true,
  "creator": "作者 slug",
  "stations": ["03"],
  "roles": ["workplace"],
  "desc": "一句话说明它做什么，30 字内",
  "date": "2026-12-01"
}
```

`type` 可用：`site`、`tool`、`free-course`、`article`、`video`、`channel`、`community`、`newsletter`、`template`、`open-source`、`deck`、`book`、`handbook`、`paid-course`。`featured: true` 会出现在各类型的最前面，每位作者最多标 10 项。

## 用字规范

- 正体中文、台湾用语：写「台」不写「台」，「批量」不写「批量」。
- 中文句子使用全角标点，中英文之间留一个半角空格。
- 不使用「神器」「秒杀」「躺着赚」这类夸大用语。

## 本机检查

```bash
npm ci
node scripts/build.mjs        # 由 data/ 产生各页
node scripts/build.mjs --check
node scripts/lint-zh.mjs
```

英文与日文的标题、说明写在 `i18n/resources.en.json` 与 `i18n/resources.ja.json`，以 `id` 对应；不会翻译可以先不填，产生时会以中文代替并列出警告。

`stations/`、`roles/`、`RESOURCES.md`、`CREATORS.md`、`PRODUCTS.md`、各 README 的标记区块，以及 `zh-CN/` 底下全部文件都是产生档，请改 `data/` 后重跑，不要直接修改。

## 行为准则

这是互相帮忙学 AI 的地方。不批评个别讲师、学校或学员，不公开他人的个人信息。
