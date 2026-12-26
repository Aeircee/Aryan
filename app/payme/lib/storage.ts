import type { DayGroup, MonthGroup, PayMeeRecord } from "./types";
import { buildUpiUri, formatAmountParam, isValidRecord } from "./upi";

const COMPLETED_HISTORY_KEY = "payme_completed_history_v1";
const DEFAULT_UPI_KEY = "payme_default_upi_v1";
const MAX_HISTORY_ITEMS = 500;

export interface StorageLoadResult<T> {
  value: T;
  error: string | null;
}

export interface StorageWriteResult {
  ok: boolean;
  error: string | null;
}

function getLocalStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadHistory(): StorageLoadResult<PayMeeRecord[]> {
  const storage = getLocalStorage();
  if (!storage) {
    return {
      value: [],
      error: "Browser storage is unavailable. History won't persist after refresh.",
    };
  }

  try {
    const raw = storage.getItem(COMPLETED_HISTORY_KEY);
    if (!raw) return { value: [], error: null };

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { value: [], error: null };

    const records: PayMeeRecord[] = [];
    for (const item of parsed) {
      if (isValidRecord(item)) {
        const payeeName = typeof item.payeeName === "string" ? item.payeeName : "";
        const note = typeof item.note === "string" ? item.note : "";
        const amountParam =
          typeof item.amountParam === "string" && item.amountParam.length > 0
            ? item.amountParam
            : formatAmountParam(item.amount);
        const uri =
          item.uri ||
          buildUpiUri({
            upiId: item.upiId,
            amount: item.amount,
            payeeName,
            note,
          });
        const confirmedAt =
          typeof item.confirmedAt === "string" && item.confirmedAt.length > 0
            ? item.confirmedAt
            : item.createdAt;
        records.push({
          ...item,
          payeeName,
          note,
          amountParam,
          uri,
          confirmedAt,
          confirmationSource: "manual",
        });
      }
    }

    records.sort(
      (a, b) =>
        new Date(b.confirmedAt ?? b.createdAt).getTime() -
        new Date(a.confirmedAt ?? a.createdAt).getTime()
    );
    return { value: records, error: null };
  } catch {
    return {
      value: [],
      error: "Could not read saved history from this browser.",
    };
  }
}

export function saveHistory(records: PayMeeRecord[]): StorageWriteResult {
  const storage = getLocalStorage();
  if (!storage) {
    return {
      ok: false,
      error: "Browser storage is unavailable. History will only last for this session.",
    };
  }

  try {
    const trimmed = records.slice(0, MAX_HISTORY_ITEMS);
    storage.setItem(COMPLETED_HISTORY_KEY, JSON.stringify(trimmed));
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: "Storage limit reached or blocked. Remove old entries to keep saving history.",
    };
  }
}

export function loadDefaultUpi(): string {
  const storage = getLocalStorage();
  if (!storage) return "";
  try {
    return storage.getItem(DEFAULT_UPI_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveDefaultUpi(upiId: string): StorageWriteResult {
  const storage = getLocalStorage();
  if (!storage) return { ok: false, error: "Browser storage is unavailable." };
  try {
    if (upiId.trim()) {
      storage.setItem(DEFAULT_UPI_KEY, upiId.trim());
    } else {
      storage.removeItem(DEFAULT_UPI_KEY);
    }
    return { ok: true, error: null };
  } catch {
    return { ok: false, error: "Could not save default UPI ID." };
  }
}

export type { DayGroup, MonthGroup };
