# Healthergo 網站

用 Astro + React 做的靜態網站。推送到 `main` 之後，GitHub 會自動產生並發布網站。

## 新增一篇文章

1. 圖片放進 `public/wp-content/uploads/年/月/`。
2. 在 `src/content/posts/` 新增一個檔案，**檔名就是網址**：
   `2027-01-15-msk15.md` → `/2027/01/15/msk15/`
3. 檔案內容照這個格式：

```markdown
---
title: "文章標題"
date: 2027-01-15T09:00:00+08:00
description: "給 Google 看的一兩句介紹"
excerpt: "文章列表上顯示的摘要"
cover: "/wp-content/uploads/2027/01/msk15-cover.webp"
coverAlt: "封面圖的文字說明"
categories:
  - "neck-shoulder"
tags:
  - "久坐"
summary:
  - "重點摘要第一點"
faq:
  - q: "常見問題"
    a: "回答"
---

內文從這裡開始。

## 小標題

**粗體**、[連結](/blog/)、![圖片說明](/wp-content/uploads/2027/01/圖.webp)
```

首頁、文章列表、分類、標籤、網站地圖和 RSS 都會自動更新。
分類代號在 `src/data/categories.json`；寫錯分類時，網站不會發布，並會提示哪裡錯。

## 測試版與正式版

`src/site.config.ts` 的 `IS_TEST_SITE`：

- `true`（目前）：請搜尋引擎不要收錄，也不放 Google Analytics。
- `false`：正式版。切換網域時才改。

## 在自己的電腦上看

```bash
npm install
npm run dev
```
