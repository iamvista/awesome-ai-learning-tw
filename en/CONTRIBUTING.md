# Contributing

<!-- Hand-translated from ../CONTRIBUTING.md. Update this file when the original changes. -->

Thank you for helping make this map better.

1. **Report a broken link or outdated information**: [fill in the recommend-a-resource form](https://github.com/iamvista/awesome-ai-learning-tw/issues/new?template=recommend-resource.yml).
2. **Recommend a resource**: open an issue explaining which stage it belongs to, what problem it solves, and who it suits.
3. **Fix a typo or wording**: open a PR directly.
4. **Apply to be a listed author**: see [JOIN.md](JOIN.md). You can apply through a GitHub form or a contact form, no coding required.

## Resource inclusion criteria

- You can say which stage it belongs to and what concrete problem it solves.
- It is mainly in Traditional Chinese, or especially useful to readers in Taiwan.
- Its substance is available without paying. Paid courses and handbooks go only in [PRODUCTS.md](PRODUCTS.md).
- It is not sold on promises of guaranteed income, bypassing AI detection, or ghostwriting homework or theses.

## Author inclusion criteria

To be listed as an author, you need all of the following:

- At least 5 public, free, AI-related learning resources (articles, videos, free courses, templates or tools). The first invited authors of December 2026 (Chung Ting, Mr. Corn, Teacher Piaopiao) are exempt; later applicants follow the standard (see [JOIN.md](JOIN.md)).
- Updates within the past year.
- The author or their team applies and provides the information (GitHub form, contact form or PR; see [JOIN.md](JOIN.md)), and confirms it before it is published.
- Paid courses and handbooks appear only in [PRODUCTS.md](PRODUCTS.md) and in the "Paid extras" section at the end of each stage. The same rules apply to every author, including the maintainer.

Inclusion is not based on personal connections: if you meet the criteria and apply yourself, you are in. The maintainer may also prepare a page for an author from public information first; such pages are marked "Preview draft", and the author can confirm, change or ask to remove it at any time.

## Entry format

One resource in `data/resources.json`:

```json
{
  "id": "kebab-case-unique-id",
  "title": "Original title",
  "url": "https://full-url",
  "type": "article",
  "free": true,
  "creator": "author-slug",
  "stations": ["03"],
  "roles": ["workplace"],
  "desc": "One sentence on what it does",
  "date": "2026-12-01"
}
```

Allowed `type` values: `site`, `tool`, `free-course`, `article`, `video`, `channel`, `community`, `newsletter`, `template`, `open-source`, `deck`, `book`, `handbook`, `paid-course`. Entries with `featured: true` appear first in their group; each author may mark up to 10.

English and Japanese titles and descriptions live in `i18n/resources.en.json` and `i18n/resources.ja.json`, keyed by `id`. If you can't translate, leave them out: the build falls back to Chinese and shows a warning.

## Checking locally

```bash
npm ci
node scripts/build.mjs        # generate every page from data/ and i18n/
node scripts/build.mjs --check
node scripts/lint-zh.mjs
```

`stations/`, `roles/`, `RESOURCES.md`, `CREATORS.md`, `PRODUCTS.md`, the marked blocks in each README, and everything under `zh-CN/` are generated. Edit `data/` or `i18n/` and rebuild instead of editing them directly.

## Code of conduct

This is a place to help each other learn AI. Do not criticize individual trainers, schools or learners, and do not publish anyone's personal information.
