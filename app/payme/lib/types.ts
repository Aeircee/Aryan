export type PayMeeTab = "generate" | "history" | "settings";

export type ThemePreference = "system" | "light" | "dark";

export interface PayMeeRecord {
  id: string;
  upiId: string;
  amount: number;
  amountParam: string;
  payeeName: string;
  note: string;
  uri: string;
  createdAt: string;
}

export interface UpiDraft {
  upiId: string;
  amount: string;
  payeeName: string;
  note: string;
}
