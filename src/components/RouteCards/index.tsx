import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";
import { useDocsData } from "@docusaurus/plugin-content-docs/client";
import collections from "@site/src/data/collections.json";
import styles from "./styles.module.css";

type Localized = { zh: string; en: string };
type Collection = {
  id: string;
  country: string;
  name: Localized;
  regionLabel: Localized;
  description: Localized;
  spotCount: number;
  // 還沒有封面照片的路線省略這個欄位。
  coverImageUrl?: string;
};

/** 主題探索頁的路線卡片：封面照片、名稱、地區、景點數與簡介。 */
export default function RouteCards({
  country,
}: {
  country: string;
}): ReactNode {
  const { i18n } = useDocusaurusContext();
  const lang = i18n.currentLocale === "en" ? "en" : "zh";
  // 文章放在 docs/<國家>/<城市>/<路線 id>.md，檔名等於路線 id，卡片就會自動連過去。
  const articles = new Map(
    useDocsData(undefined).versions[0].docs.map((doc) => [
      doc.id.split("/").pop(),
      doc.path,
    ]),
  );
  const items = (collections as Collection[]).filter(
    (c) => c.country === country,
  );
  return (
    <div className={styles.grid}>
      {items.map((c) => {
        const article = articles.get(c.id);
        const body = (
          <>
            {c.coverImageUrl ? (
              <img
                className={styles.cover}
                src={c.coverImageUrl}
                alt={c.name[lang]}
                loading="lazy"
                width={1200}
                height={800}
              />
            ) : (
              <div className={styles.cover} aria-hidden="true" />
            )}
            <div className={styles.body}>
              <div className={styles.meta}>
                {c.regionLabel[lang]} ·{" "}
                {translate(
                  { id: "routeCards.spotCount", message: "{count} 個景點" },
                  { count: c.spotCount },
                )}
              </div>
              <div className={styles.name}>{c.name[lang]}</div>
              <p className={styles.description}>{c.description[lang]}</p>
              {article && (
                <span className={styles.more}>
                  {translate({
                    id: "routeCards.readArticle",
                    message: "閱讀路線介紹 →",
                  })}
                </span>
              )}
            </div>
          </>
        );
        return article ? (
          <Link key={c.id} to={article} className={styles.card}>
            {body}
          </Link>
        ) : (
          <div key={c.id} className={styles.card}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
