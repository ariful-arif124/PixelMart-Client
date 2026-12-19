
import { Box } from "lucide-react";
import styles from "./status-pages.module.css";

export default function PageLoading() {
  return (
    <main
      className={styles.page}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className={styles.content}>
        <div className={styles.loader} aria-hidden="true">
          <div className={styles.loaderRing} />

          <div className={styles.loaderIcon}>
            <Box size={34} strokeWidth={2.2} />
          </div>
        </div>

        <div className={styles.eyebrow}>
          Independent Digital Marketplace
        </div>

        <h1 className={styles.heading}>pixelmart.</h1>

        <p className={styles.description}>
          Preparing your creative experience...
        </p>

        <div className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </main>
  );
}
