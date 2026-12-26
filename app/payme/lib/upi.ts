import type { PayMeeRecord } from "./types";

export const MAX_AMOUNT = 1_000_000;
export const STANDARD_UPI_SOFT_LIMIT = 100_000;
export const MAX_PAYEE_NAME_LENGTH = 60;
export const MAX_NOTE_LENGTH = 80;

/**
 * Accepts standard NPCI Virtual Payment Addresses (e.g. name@okaxis, 9876543210@ybl, user.name_1@upi).
 * Rejects whitespace, leading/trailing dots, consecutive dots, and malformed handles.
 */
const UPI_ID_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,254}@[a-zA-Z][a-zA-Z0-9]{1,63}$/;

export function normalizeUpiId(raw: string): string {
  return raw.trim();
}

export function validateUpiId(raw: string): string | null {
  const value = normalizeUpiId(raw);
  if (!value) {
    return "Enter your UPI ID.";
  }
  if (/\s/.test(value)) {
    return "UPI ID cannot contain spaces.";
  }
  if (!value.includes("@")) {
    return "Include a bank handle, like name@upi.";
  }
  const parts = value.split("@");
  if (parts.length !== 2) {
    return "Enter a valid UPI ID with a single @ symbol.";
  }
  const [localPart, handle] = parts;
  if (localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) {
    return "UPI ID has invalid dot placement.";
  }
  if (!UPI_ID_REGEX.test(value) || handle.length < 2) {
    return "Enter a valid UPI ID (e.g. name@okaxis or name@upi).";
  }
  return null;
}

export function isValidUpiId(raw: string): boolean {
  return validateUpiId(raw) === null;
}

/**
 * Keeps only digits and at most one decimal point with up to 2 fractional digits.
 */
export function sanitizeAmountInput(raw: string): string {
  const stripped = raw.replace(/[^\d.]/g, "");
  if (!stripped) return "";

  const dotIndex = stripped.indexOf(".");
  if (dotIndex === -1) {
    const cleanedInt = stripped.replace(/^0+(?=\d)/, "");
    return cleanedInt.slice(0, 7);
  }

  const intPartRaw = stripped.slice(0, dotIndex).replace(/^0+(?=\d)/, "");
  const intPart = (intPartRaw || "0").slice(0, 7);
  const fracPart = stripped
    .slice(dotIndex + 1)
    .replace(/\./g, "")
    .slice(0, 2);

  return `${intPart}.${fracPart}`;
}

export function parseAmountValue(raw: string): number {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === ".") return Number.NaN;
  return Number.parseFloat(trimmed);
}

export function validateAmount(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "Enter an amount in INR.";
  }
  if (!/^\d+(\.\d{1,2})?$/.test(trimmed)) {
    return "Enter a valid amount with up to 2 decimal places.";
  }
  const value = Number.parseFloat(trimmed);
  if (!Number.isFinite(value) || value <= 0) {
    return "Amount must be greater than ₹0.";
  }
  if (value > MAX_AMOUNT) {
    return "Enter an amount of ₹10,00,000 or less.";
  }
  return null;
}

export function formatAmountParam(amount: number): string {
  return amount.toFixed(2);
}

export function sanitizeOptionalField(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function validatePayeeName(raw: string): string | null {
  if (raw.trim().length > MAX_PAYEE_NAME_LENGTH) {
    return `Keep the payee name under ${MAX_PAYEE_NAME_LENGTH} characters.`;
  }
  return null;
}

export function validateNote(raw: string): string | null {
  if (raw.trim().length > MAX_NOTE_LENGTH) {
    return `Keep the note under ${MAX_NOTE_LENGTH} characters.`;
  }
  return null;
}

/**
 * Builds an NPCI-compatible UPI payment URI.
 * Uses literal `@`, `.`, `-`, `_` in `pa` and `%20` (via encodeURIComponent, never `+`)
 * for maximum compatibility across Google Pay, PhonePe, Paytm, BHIM, and Amazon Pay.
 */
export function buildUpiUri(params: {
  upiId: string;
  amount: number;
  payeeName?: string;
  note?: string;
}): string {
  const pa = normalizeUpiId(params.upiId);
  const am = formatAmountParam(params.amount);
  const pn = sanitizeOptionalField(params.payeeName ?? "", MAX_PAYEE_NAME_LENGTH);
  const tn = sanitizeOptionalField(params.note ?? "", MAX_NOTE_LENGTH);

  const queryParts: string[] = [`pa=${pa}`];
  if (pn) {
    queryParts.push(`pn=${encodeURIComponent(pn)}`);
  }
  queryParts.push(`am=${am}`);
  queryParts.push("cu=INR");
  if (tn) {
    queryParts.push(`tn=${encodeURIComponent(tn)}`);
  }

  return `upi://pay?${queryParts.join("&")}`;
}

export function createPayMeeRecord(input: {
  upiId: string;
  amount: number;
  payeeName?: string;
  note?: string;
}): PayMeeRecord {
  const upiId = normalizeUpiId(input.upiId);
  const amount = Math.round(input.amount * 100) / 100;
  const amountParam = formatAmountParam(amount);
  const payeeName = sanitizeOptionalField(input.payeeName ?? "", MAX_PAYEE_NAME_LENGTH);
  const note = sanitizeOptionalField(input.note ?? "", MAX_NOTE_LENGTH);
  const uri = buildUpiUri({ upiId, amount, payeeName, note });
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  return {
    id,
    upiId,
    amount,
    amountParam,
    payeeName,
    note,
    uri,
    createdAt: new Date().toISOString(),
  };
}

const inrWholeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatInrDisplay(amount: number): string {
  if (!Number.isFinite(amount)) return "₹0";
  const rounded = Math.round(amount * 100) / 100;
  if (Number.isInteger(rounded)) {
    return inrWholeFormatter.format(rounded);
  }
  return inrDecimalFormatter.format(rounded);
}

const timestampFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function formatRecordTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Just now";
  return timestampFormatter.format(date).replace(",", " ·");
}

export function isValidRecord(value: unknown): value is PayMeeRecord {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    candidate.id.length > 0 &&
    typeof candidate.upiId === "string" &&
    candidate.upiId.length > 0 &&
    typeof candidate.amount === "number" &&
    Number.isFinite(candidate.amount) &&
    candidate.amount > 0 &&
    typeof candidate.uri === "string" &&
    candidate.uri.startsWith("upi://pay?") &&
    typeof candidate.createdAt === "string"
  );
}
