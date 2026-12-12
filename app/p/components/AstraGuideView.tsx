"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { GuideBlock, GuideDocument, TextSegment } from "../guideData";
import { copyText } from "../lib/copyText";
import styles from "./AstraGuideView.module.css";

interface AstraGuideViewProps {
  guide: GuideDocument;
}

function CopyButton({ content, label }: { content: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    await copyText(content);
    setCopied(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${styles.copyButton} ${copied ? styles.copyButtonCopied : ""}`}
      aria-label={label ? `Copy ${label}` : "Copy content"}
    >
      {copied ? (
        <>
          <Check size={13} strokeWidth={2.3} aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={13} strokeWidth={1.9} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

function renderSegments(segments: TextSegment[]) {
  return segments.map((segment, index) => {
    if (typeof segment === "string") {
      return <span key={index}>{segment}</span>;
    }

    if (segment.href) {
      return (
        <a
          key={index}
          href={segment.href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          {segment.text}
        </a>
      );
    }

    if (segment.bold) {
      return (
        <strong key={index} className={styles.bold}>
          {segment.text}
        </strong>
      );
    }

    return <span key={index}>{segment.text}</span>;
  });
}

function renderBlock(block: GuideBlock, index: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={index} className={styles.h2}>
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3 key={index} className={styles.h3}>
          {block.text}
        </h3>
      );

    case "p":
      return (
        <p key={index} className={styles.paragraph}>
          {renderSegments(block.segments)}
        </p>
      );

    case "table": {
      const hasHeaders = Boolean(block.headers?.length);
      return (
        <div key={index} className={styles.tableWrap}>
          <table className={styles.table}>
            {hasHeaders ? (
              <thead>
                <tr>
                  {block.headers?.map((header) => (
                    <th key={header} className={styles.tableHeadCell}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className={styles.tableRow}>
                  {row.map((cell, cellIndex) => {
                    const cellClass = hasHeaders
                      ? cellIndex === 0
                        ? `${styles.tableCell} ${styles.stepCell}`
                        : styles.tableCell
                      : cellIndex === 0
                        ? `${styles.tableCell} ${styles.keyCell}`
                        : `${styles.tableCell} ${styles.valueCell}`;

                    return (
                      <td key={cellIndex} className={cellClass}>
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "code":
      return (
        <div key={index} className={styles.cardBlock}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>{block.label ?? "Code"}</span>
            <CopyButton content={block.content} label={block.label ?? "code"} />
          </div>
          <pre className={styles.codePre}>
            <code>{block.content}</code>
          </pre>
        </div>
      );

    case "prompt":
      return (
        <div key={index} className={`${styles.cardBlock} ${styles.promptBlock}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>{block.label ?? "Prompt"}</span>
            <CopyButton
              content={block.content}
              label={block.label ?? "prompt"}
            />
          </div>
          <div className={styles.promptBody}>{block.content}</div>
        </div>
      );

    case "ul":
      return (
        <ul key={index} className={styles.list}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className={styles.listItem}>
              {renderSegments(item)}
            </li>
          ))}
        </ul>
      );
  }
}

export default function AstraGuideView({ guide }: AstraGuideViewProps) {
  return (
    <main className={styles.stage}>
      <article className={styles.article}>
        <header className={styles.header}>
          <span className={styles.icon} aria-hidden="true">
            {guide.icon}
          </span>
          <h1 className={styles.title}>{guide.title}</h1>
          <h2 className={styles.subtitle}>{guide.subtitle}</h2>
          <p className={styles.lead}>{guide.lead}</p>
        </header>

        {guide.blocks.map((block, index) => renderBlock(block, index))}

        <footer className={styles.attribution}>{guide.attribution}</footer>
      </article>
    </main>
  );
}
