import type { DayGroup, MonthGroup, PayMeeRecord } from "./types";

export const MAX_AMOUNT = 1_000_000;
export const STANDARD_UPI_SOFT_LIMIT = 100_000;
export const MAX_PAYEE_NAME_LENGTH = 60;
export const MAX_NOTE_LENGTH = 80;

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

const timeOnlyFormatter = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const dayLabelFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const shortDayFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
});

const monthLabelFormatter = new Intl.DateTimeFormat("en-IN", {
  month: "long",
  year: "numeric",
});

export function formatRecordTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Just now";
  return timestampFormatter.format(date).replace(",", " ·");
}

export function formatTimeOnly(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return timeOnlyFormatter.format(date);
}

export function getLocalDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getLocalMonthKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function getTodayAndMonthTotals(
  records: PayMeeRecord[],
  now: Date = new Date()
): {
  todayTotal: number;
  todayCount: number;
  monthTotal: number;
  monthCount: number;
  monthLabel: string;
} {
  const todayKey = getLocalDayKey(now);
  const monthKey = getLocalMonthKey(now);
  let todayTotal = 0;
  let todayCount = 0;
  let monthTotal = 0;
  let monthCount = 0;

  for (const record of records) {
    const dt = new Date(record.confirmedAt ?? record.createdAt);
    if (Number.isNaN(dt.getTime())) continue;
    if (getLocalMonthKey(dt) === monthKey) {
      monthTotal += record.amount;
      monthCount += 1;
      if (getLocalDayKey(dt) === todayKey) {
        todayTotal += record.amount;
        todayCount += 1;
      }
    }
  }

  return {
    todayTotal: roundCurrency(todayTotal),
    todayCount,
    monthTotal: roundCurrency(monthTotal),
    monthCount,
    monthLabel: monthLabelFormatter.format(now),
  };
}

export function groupRecordsByMonthAndDay(
  records: PayMeeRecord[],
  now: Date = new Date()
): MonthGroup[] {
  const todayKey = getLocalDayKey(now);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayKey = getLocalDayKey(yesterday);

  const monthMap = new Map<
    string,
    {
      monthKey: string;
      label: string;
      total: number;
      count: number;
      dayMap: Map<string, DayGroup>;
    }
  >();

  for (const record of records) {
    const dt = new Date(record.confirmedAt ?? record.createdAt);
    if (Number.isNaN(dt.getTime())) continue;
    const monthKey = getLocalMonthKey(dt);
    const dayKey = getLocalDayKey(dt);

    let monthEntry = monthMap.get(monthKey);
    if (!monthEntry) {
      monthEntry = {
        monthKey,
        label: monthLabelFormatter.format(dt),
        total: 0,
        count: 0,
        dayMap: new Map(),
      };
      monthMap.set(monthKey, monthEntry);
    }

    monthEntry.total = roundCurrency(monthEntry.total + record.amount);
    monthEntry.count += 1;

    let dayEntry = monthEntry.dayMap.get(dayKey);
    if (!dayEntry) {
      let label = dayLabelFormatter.format(dt);
      if (dayKey === todayKey) {
        label = `Today · ${shortDayFormatter.format(dt)}`;
      } else if (dayKey === yesterdayKey) {
        label = `Yesterday · ${shortDayFormatter.format(dt)}`;
      }
      dayEntry = {
        dayKey,
        label,
        total: 0,
        count: 0,
        records: [],
      };
      monthEntry.dayMap.set(dayKey, dayEntry);
    }

    dayEntry.total = roundCurrency(dayEntry.total + record.amount);
    dayEntry.count += 1;
    dayEntry.records.push(record);
  }

  return Array.from(monthMap.values())
    .sort((a, b) => b.monthKey.localeCompare(a.monthKey))
    .map((m) => ({
      monthKey: m.monthKey,
      label: m.label,
      total: m.total,
      count: m.count,
      days: Array.from(m.dayMap.values()).sort((a, b) =>
        b.dayKey.localeCompare(a.dayKey)
      ),
    }));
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
