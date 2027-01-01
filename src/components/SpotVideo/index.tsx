import { useState, type ReactNode } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import videos from "@site/src/data/videos.json";
import styles from "./styles.module.css";

type Video = { youtubeId: string; title: { zh: string; en: string } };

/**
 * 景點的短影音。先顯示自己的封面，按下去才載入 YouTube 播放器，
 * 打開文章時不會向 Google 的影片服務送出請求（跟 App 的做法一樣）。
 */
export default function SpotVideo({ spot }: { spot: string }): ReactNode {
  const { i18n } = useDocusaurusContext();
  const [playing, setPlaying] = useState(false);
  const cover = useBaseUrl(`/img/videos/${spot}.jpg`);
  const video = (videos as Record<string, Video>)[spot];
  // 景點 id 打錯時讓建置失敗，不要默默少一支影片。
  if (!video) throw new Error(`videos.json 沒有 ${spot} 的影片`);
  const title = video.title[i18n.currentLocale === "en" ? "en" : "zh"];

  if (playing) {
    return (
      <div className={styles.player}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => setPlaying(true)}
    >
      <span className={styles.thumb}>
        <img src={cover} alt="" loading="lazy" width={540} height={960} />
        <span className={styles.play} aria-hidden="true" />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>
          {translate({ id: "spotVideo.label", message: "看影片：景點背後的故事" })}
        </span>
        <span className={styles.title}>{title}</span>
        <span className={styles.hint}>
          {translate({
            id: "spotVideo.hint",
            message: "約一分鐘，點一下播放（由 YouTube 提供）",
          })}
        </span>
      </span>
    </button>
  );
}
