export type PayMeeTab = "generate" | "history" | "settings";

export interface PayMeeRecord {
  id: string;
  upiId: string;
  amount: number;
  amountParam: string;
  payeeName: string;
  note: string;
  uri: string;
  createdAt: string;
  confirmedAt?: string;
  confirmationSource?: "manual";
}

export interface DayGroup {
  dayKey: string;
  label: string;
  total: number;
  count: number;
  records: PayMeeRecord[];
}

export interface MonthGroup {
  monthKey: string;
  label: string;
  total: number;
  count: number;
  days: DayGroup[];
}
