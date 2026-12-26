import type { PayMeeRecord, ThemePreference } from "./types";
import { buildUpiUri, formatAmountParam, isValidRecord } from "./upi";

const HISTORY_KEY = "payme_history_v1";
const DEFAULT_UPI_KEY = "payme_default_upi_v1";
const DEFAULT_PAYEE_KEY = "payme_default_payee_v1";
const THEME_KEY = "payme_theme_v1";
const MAX_HISTORY_ITEMS = 200;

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
    const raw = storage.getItem(HISTORY_KEY);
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
        records.push({ ...item, payeeName, note, amountParam, uri });
      }
    }

    records.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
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
    storage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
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

export function loadDefaultPayee(): string {
  const storage = getLocalStorage();
  if (!storage) return "";
  try {
    return storage.getItem(DEFAULT_PAYEE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveDefaultPayee(payeeName: string): StorageWriteResult {
  const storage = getLocalStorage();
  if (!storage) return { ok: false, error: "Browser storage is unavailable." };
  try {
    if (payeeName.trim()) {
      storage.setItem(DEFAULT_PAYEE_KEY, payeeName.trim());
    } else {
      storage.removeItem(DEFAULT_PAYEE_KEY);
    }
    return { ok: true, error: null };
  } catch {
    return { ok: false, error: "Could not save default payee name." };
  }
}

export function loadThemePreference(): ThemePreference {
  const storage = getLocalStorage();
  if (!storage) return "system";
  try {
    const val = storage.getItem(THEME_KEY);
    if (val === "light" || val === "dark" || val === "system") return val;
    return "system";
  } catch {
    return "system";
  }
}

export function saveThemePreference(theme: ThemePreference): void {
  const storage = getLocalStorage();
  if (!storage) return;
  try {
    storage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage write errors for theme preference
  }
}
