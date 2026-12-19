
"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";
import { Logo } from "../components/ui";
import styles from "./status-pages.module.css";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <Logo />
        </div>

        <div className={styles.errorIcon}>
          <AlertTriangle size={46} strokeWidth={1.6} />
        </div>

        <div className={styles.eyebrow}>
          Unexpected error
        </div>

        <h1 className={styles.heading}>
          Something went wrong.
        </h1>

        <p className={styles.description}>
          We encountered an unexpected issue while preparing this page.
          Please try again or return to the marketplace.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primary}
            onClick={reset}
          >
            <RefreshCw size={18} />
            Try Again
          </button>

          <Link href="/" className={styles.secondary}>
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>

        <div className={styles.footer}>
          PixelMart — Made for creators
        </div>
      </div>
    </main>
  );
}
