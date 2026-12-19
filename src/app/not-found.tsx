
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "../components/ui";
import styles from "./status-pages.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <Logo />
        </div>

        <div className={styles.eyebrow}>Error 404 — Page not found</div>

        <div className={styles.code} aria-hidden="true">
          404
        </div>

        <h1 className={styles.heading}>Lost in the pixels?</h1>

        <p className={styles.description}>
          The page you are looking for does not exist or may have been
          moved. There is still a world of creative possibilities
          waiting for you.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <Link href="/products" className={styles.secondary}>
            Explore Products
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className={styles.footer}>
          Discover. Purchase. Create.
        </div>
      </div>
    </main>
  );
}
