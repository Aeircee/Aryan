"use client";

import { useMemo } from "react";
import QRCode from "qrcode";

interface QrCodeSvgProps {
  value: string;
  label: string;
  quietModules?: number;
  className?: string;
}

/**
 * Renders a synchronous, vector-sharp QR code directly from the local `qrcode` matrix.
 * Pure black modules on pure white background with an explicit quiet zone guarantee
 * reliable scanning across iOS, Android, and all Indian UPI apps.
 */
export function QrCodeSvg({
  value,
  label,
  quietModules = 2,
  className,
}: QrCodeSvgProps) {
  const qrGeometry = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
    const size = qr.modules.size;
    const totalSize = size + quietModules * 2;
    const segments: string[] = [];

    for (let row = 0; row < size; row += 1) {
      let col = 0;
      while (col < size) {
        if (!qr.modules.get(row, col)) {
          col += 1;
          continue;
        }
        const startCol = col;
        while (col < size && qr.modules.get(row, col)) {
          col += 1;
        }
        const runLength = col - startCol;
        segments.push(
          `M${startCol + quietModules},${row + quietModules}h${runLength}v1h-${runLength}z`
        );
      }
    }

    return {
      totalSize,
      path: segments.join(""),
    };
  }, [value, quietModules]);

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${qrGeometry.totalSize} ${qrGeometry.totalSize}`}
      className={className}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width={qrGeometry.totalSize}
        height={qrGeometry.totalSize}
        fill="#FFFFFF"
      />
      <path d={qrGeometry.path} fill="#000000" />
    </svg>
  );
}
