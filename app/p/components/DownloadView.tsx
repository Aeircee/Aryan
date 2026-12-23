"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Download } from "lucide-react";
import styles from "./DownloadView.module.css";

interface DownloadViewProps {
  title: string;
  subtitle: string;
  meta: string;
  buttonLabel: string;
  href: string;
  fileName: string;
}

const HIG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function DownloadView({
  title,
  subtitle,
  meta,
  buttonLabel,
  href,
  fileName,
}: DownloadViewProps) {
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setDownloaded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDownloaded(false);
    }, 2000);
  };

  return (
    <main className={styles.stage}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: HIG_EASE }}
        >
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </motion.div>

        <motion.div
          className={styles.actionGroup}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: HIG_EASE }}
        >
          <motion.a
            href={href}
            download={fileName}
            onClick={handleClick}
            className={styles.downloadButton}
            aria-label={`Download ${title} PDF`}
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={
              prefersReducedMotion
                ? undefined
                : {
                    scale: 0.97,
                    transition: {
                      type: "spring",
                      stiffness: 520,
                      damping: 32,
                      mass: 0.7,
                    },
                  }
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {downloaded ? (
                <motion.span
                  key="done"
                  className={styles.buttonInner}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                  }
                  transition={{ duration: 0.16, ease: HIG_EASE }}
                >
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  <span>Downloaded</span>
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  className={styles.buttonInner}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 4 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -4 }
                  }
                  transition={{ duration: 0.16, ease: HIG_EASE }}
                >
                  <Download size={16} strokeWidth={2} aria-hidden="true" />
                  <span>{buttonLabel}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.a>

          <p className={styles.meta}>{meta}</p>
        </motion.div>
      </div>
    </main>
  );
}
