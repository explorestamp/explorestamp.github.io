# ExploreStamp 官網

探索印記（ExploreStamp）的官方網站，以 Docusaurus 建置，部署於 https://www.explorestamp.com。

```bash
npm install
npm start      # 本機開發
npm run build  # 產生靜態檔
```

產品資訊（景點分類、主題路線、商店連結）集中在 `src/data/product.ts`。App 的景點目錄或上架狀態變更時，請同步更新該檔與 `docs/index.md`。

## 路線文章

每條主題路線的推薦行程放在主題探索底下：

- 中文：`docs/<國家>/<城市>/<路線 id>.md`，英文：`i18n/en/docusaurus-plugin-content-docs/current/` 下的相同路徑。
- 檔名與 `slug` 都用 `src/data/collections.json` 的路線 id，路線卡片會自動連到文章，網址是 `/explore/<路線 id>`。
- 新增資料夾時要加 `_category_.json`，英文名稱寫在 `i18n/en/docusaurus-plugin-content-docs/current.json`。
- 從部落格搬過來的文章，舊網址的轉址列在 `docusaurus.config.ts` 的 `MOVED_ROUTES`。
