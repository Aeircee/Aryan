export interface ShowcaseAppMeta {
  id: string;
  title: string;
  statusBarTone: "light" | "dark";
  screenBg: string;
  ambientGlow: string;
  screenCount: number;
  screenTones?: ("light" | "dark")[];
  screenBgs?: string[];
}

export const SHOWCASE_APPS: ShowcaseAppMeta[] = [
  {
    id: "ecg",
    title: "Pulse ECG",
    statusBarTone: "light",
    screenBg: "#060202",
    ambientGlow: "rgba(177, 18, 22, 0.22)",
    screenCount: 2,
    screenTones: ["light", "light"],
    screenBgs: ["#060202", "#060202"],
  },
  {
    id: "snacks",
    title: "CrispCo",
    statusBarTone: "dark",
    screenBg: "#FFFFFF",
    ambientGlow: "rgba(250, 222, 74, 0.14)",
    screenCount: 3,
    screenTones: ["dark", "dark", "dark"],
    screenBgs: ["#FFFFFF", "#FAFAFA", "#FFFFFF"],
  },
  {
    id: "coffee",
    title: "Roastway",
    statusBarTone: "light",
    screenBg: "#141914",
    ambientGlow: "rgba(243, 200, 83, 0.14)",
    screenCount: 3,
    screenTones: ["light", "light", "light"],
    screenBgs: ["#141914", "#141914", "#141914"],
  },
  {
    id: "fintech",
    title: "Kuber Pay",
    statusBarTone: "dark",
    screenBg: "#F5F5F7",
    ambientGlow: "rgba(228, 160, 145, 0.18)",
    screenCount: 3,
    screenTones: ["dark", "dark", "dark"],
    screenBgs: ["#F5F5F7", "#F5F5F7", "#F5F5F7"],
  },
  {
    id: "furniture",
    title: "Timber & Co",
    statusBarTone: "light",
    screenBg: "#141F19",
    ambientGlow: "rgba(49, 83, 23, 0.22)",
    screenCount: 3,
    screenTones: ["dark", "light", "dark"],
    screenBgs: ["#F2F2EF", "#141F19", "#F2F2EF"],
  },
  {
    id: "supplements",
    title: "Verda",
    statusBarTone: "dark",
    screenBg: "#FFFFFF",
    ambientGlow: "rgba(95, 114, 52, 0.14)",
    screenCount: 1,
    screenTones: ["dark"],
    screenBgs: ["#FFFFFF"],
  },
  {
    id: "telemedicine",
    title: "Vitals Care",
    statusBarTone: "dark",
    screenBg: "#F4F5F7",
    ambientGlow: "rgba(81, 162, 255, 0.18)",
    screenCount: 3,
    screenTones: ["dark", "dark", "dark"],
    screenBgs: ["#F4F5F7", "#FFFFFF", "#F4F5F7"],
  },
];
