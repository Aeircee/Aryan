import type { ReactNode } from "react";
import { sfProDisplay } from "./fonts";

export default function PromptsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${sfProDisplay.className} ${sfProDisplay.variable}`}>
      {children}
    </div>
  );
}
