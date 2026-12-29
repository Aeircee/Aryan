import localFont from "next/font/local";

export const iosDisplay = localFont({
  src: [
    { path: "../../assets/fonts/SF-Pro-Display-Light.otf", weight: "300", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Display-Regular.otf", weight: "400", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Display-Medium.otf", weight: "500", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Display-Semibold.otf", weight: "600", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Display-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-ios-display",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
});

export const iosText = localFont({
  src: [
    { path: "../../assets/fonts/SF-Pro-Text-Regular.otf", weight: "400", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Text-Medium.otf", weight: "500", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Text-Semibold.otf", weight: "600", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Text-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-ios-text",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
});

export const iosRounded = localFont({
  src: [
    { path: "../../assets/fonts/SF-Pro-Rounded-Medium.otf", weight: "500", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Rounded-Semibold.otf", weight: "600", style: "normal" },
    { path: "../../assets/fonts/SF-Pro-Rounded-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-ios-rounded",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
});
