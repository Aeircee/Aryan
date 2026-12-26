import QRCode from "qrcode";
import type { PayMeeRecord } from "./types";
import { formatInrDisplay } from "./upi";

export async function generateQrSvg(uri: string): Promise<string> {
  return QRCode.toString(uri, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: {
      dark: "#000000",
      light: "#FFFFFF",
    },
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image load failed"));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const attempt = current ? `${current} ${word}` : word;
    if (ctx.measureText(attempt).width <= maxWidth) {
      current = attempt;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && lines.join(" ").length < text.length) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, -1)}…` : last;
  }
  return lines;
}

/**
 * Renders a crisp, high-DPI, scannable payment card PNG completely client-side.
 * Pure black QR modules on a generous pure white quiet zone ensure instant camera detection.
 */
export async function renderQrCardPngBlob(record: PayMeeRecord): Promise<Blob> {
  const width = 1080;
  const height = 1380;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas context unavailable.");
  }

  const fontStack =
    '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif';

  // Soft outer canvas background
  ctx.fillStyle = "#F4F5F7";
  ctx.fillRect(0, 0, width, height);

  // Elevated white card
  const cardX = 64;
  const cardY = 64;
  const cardW = width - 128;
  const cardH = height - 128;

  ctx.save();
  ctx.shadowColor = "rgba(17, 24, 39, 0.08)";
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 56);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 56);
  ctx.strokeStyle = "#E6E8EC";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Brand lockup at top
  try {
    const logo = await loadImage("/payme/logo-192.png");
    const logoSize = 54;
    const lockupWidth = 54 + 16 + 132;
    const startX = (width - lockupWidth) / 2;
    ctx.save();
    drawRoundedRect(ctx, startX, 132, logoSize, logoSize, 15);
    ctx.clip();
    ctx.drawImage(logo, startX, 132, logoSize, logoSize);
    ctx.restore();

    ctx.fillStyle = "#111827";
    ctx.font = `700 36px ${fontStack}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PayMee", startX + logoSize + 16, 159);
  } catch {
    ctx.fillStyle = "#111827";
    ctx.font = `700 38px ${fontStack}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("PayMee", width / 2, 159);
  }

  // Recipient header
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  let headerY = 248;
  if (record.payeeName) {
    ctx.fillStyle = "#111827";
    ctx.font = `700 42px ${fontStack}`;
    ctx.fillText(record.payeeName, width / 2, headerY, cardW - 120);
    headerY += 46;
    ctx.fillStyle = "#6B7280";
    ctx.font = `500 28px ${fontStack}`;
    ctx.fillText(record.upiId, width / 2, headerY, cardW - 120);
  } else {
    ctx.fillStyle = "#111827";
    ctx.font = `600 34px ${fontStack}`;
    ctx.fillText(record.upiId, width / 2, headerY + 12, cardW - 120);
  }

  // Crisp module-exact QR matrix
  const qr = QRCode.create(record.uri, { errorCorrectionLevel: "M" });
  const moduleCount = qr.modules.size;
  const quietModules = 4;
  const totalModules = moduleCount + quietModules * 2;
  const qrFrameSize = 620;
  const qrFrameX = (width - qrFrameSize) / 2;
  const qrFrameY = 338;

  drawRoundedRect(ctx, qrFrameX, qrFrameY, qrFrameSize, qrFrameSize, 32);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#E6E8EC";
  ctx.lineWidth = 2;
  ctx.stroke();

  const innerTarget = qrFrameSize - 44;
  const cellSize = Math.floor(innerTarget / totalModules);
  const actualQrPx = cellSize * totalModules;
  const offsetX = qrFrameX + Math.round((qrFrameSize - actualQrPx) / 2);
  const offsetY = qrFrameY + Math.round((qrFrameSize - actualQrPx) / 2);

  ctx.fillStyle = "#000000";
  for (let row = 0; row < moduleCount; row += 1) {
    for (let col = 0; col < moduleCount; col += 1) {
      if (qr.modules.get(row, col)) {
        ctx.fillRect(
          offsetX + (col + quietModules) * cellSize,
          offsetY + (row + quietModules) * cellSize,
          cellSize,
          cellSize
        );
      }
    }
  }

  // Amount
  ctx.fillStyle = "#111827";
  ctx.font = `700 84px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.fillText(formatInrDisplay(record.amount), width / 2, 1072, cardW - 100);

  // Payment note (if provided)
  if (record.note) {
    ctx.fillStyle = "#4B5563";
    ctx.font = `500 28px ${fontStack}`;
    const lines = wrapText(ctx, record.note, cardW - 160, 2);
    lines.forEach((line, i) => {
      ctx.fillText(line, width / 2, 1134 + i * 38);
    });
  }

  // Status & disclaimer footer
  ctx.fillStyle = "#6B7280";
  ctx.font = `500 23px ${fontStack}`;
  ctx.fillText("QR Generated · Payment Not Verified", width / 2, 1226);

  ctx.fillStyle = "#9CA3AF";
  ctx.font = `500 21px ${fontStack}`;
  ctx.fillText("Scan with any UPI app", width / 2, 1264);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Could not encode PNG image."));
        }
      },
      "image/png",
      1
    );
  });
}

export function getQrFilename(record: PayMeeRecord): string {
  const safeAmount = record.amountParam.replace(/[^\d.]/g, "");
  const safeHandle = record.upiId.split("@")[0]?.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "upi";
  return `paymee-${safeHandle}-${safeAmount}-inr.png`;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export type ShareOutcome = "shared" | "downloaded" | "cancelled" | "failed";

export async function shareQrCard(record: PayMeeRecord): Promise<ShareOutcome> {
  try {
    const blob = await renderQrCardPngBlob(record);
    const filename = getQrFilename(record);
    const file = new File([blob], filename, { type: "image/png" });
    const amountLabel = formatInrDisplay(record.amount);
    const textParts = [`Pay ${amountLabel} to ${record.upiId}`];
    if (record.payeeName) textParts[0] = `Pay ${amountLabel} to ${record.payeeName} (${record.upiId})`;
    if (record.note) textParts.push(`Note: ${record.note}`);
    textParts.push(record.uri);
    const shareText = textParts.join("\n");

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `PayMee · ${amountLabel}`,
            text: shareText,
            files: [file],
          });
          return "shared";
        }
        await navigator.share({
          title: `PayMee · ${amountLabel}`,
          text: shareText,
        });
        return "shared";
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return "cancelled";
        }
      }
    }

    // Fallback when Web Share API is unavailable on desktop browsers
    downloadBlob(blob, filename);
    return "downloaded";
  } catch {
    return "failed";
  }
}
