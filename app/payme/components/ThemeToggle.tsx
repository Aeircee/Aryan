"use client";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

/**
 * Web recreation of PayMee Android's AnimatedThemeToggle (60.67 × 35 dp).
 */
export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
      className="payme-focus relative inline-flex h-[35px] w-[61px] shrink-0 cursor-pointer items-center rounded-full transition-colors duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
      style={{
        backgroundColor: isDark ? "#2b4360" : "#83cbd8",
      }}
    >
      {/* Stars (dark mode) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: isDark ? 1 : 0 }}
      >
        <span className="absolute left-[24px] top-[5px] h-[3px] w-[3px] rounded-full bg-[#def8ff]" />
        <span className="absolute left-[22px] top-[14px] h-[2.5px] w-[2.5px] rounded-full bg-[#def8ff]/95" />
        <span className="absolute left-[23px] top-[28px] h-[2px] w-[2px] rounded-full bg-[#def8ff]/85" />
        <span className="absolute left-[12px] top-[3px] h-[2.5px] w-[2.5px] rounded-full bg-[#def8ff]/90" />
        <span className="absolute left-[11px] top-[15px] h-[3px] w-[3px] rounded-full bg-[#def8ff]" />
        <span className="absolute left-[8px] top-[26px] h-[2px] w-[2px] rounded-full bg-[#def8ff]/80" />
        <span className="absolute left-[5px] top-[7px] h-[2px] w-[2px] rounded-full bg-[#def8ff]/80" />
      </span>

      {/* Cloud (light mode) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[2px] bottom-[8px] h-[15px] w-[21px] transition-opacity duration-300"
        style={{ opacity: isDark ? 0 : 1 }}
      >
        <span className="absolute bottom-0 left-0 h-[8px] w-[19px] rounded-full bg-white" />
        <span className="absolute bottom-[3px] left-[3px] h-[10px] w-[10px] rounded-full bg-white" />
        <span className="absolute bottom-[5px] left-[9px] h-[12px] w-[12px] rounded-full bg-white" />
      </span>

      {/* Sliding Sun / Moon knob */}
      <span
        aria-hidden="true"
        className="absolute top-[2.5px] left-[2.5px] flex h-[30px] w-[30px] items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{
          transform: isDark ? "translateX(26px)" : "translateX(0px)",
          backgroundColor: isDark ? "#cce6ee" : "#f8e664",
        }}
      >
        {/* Sun layers */}
        <span
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: isDark ? 0 : 1 }}
        >
          <span className="flex h-[23px] w-[23px] items-center justify-center rounded-full bg-[#f6fef7]/30">
            <span className="h-[14px] w-[14px] rounded-full bg-[#fcf4b9]" />
          </span>
        </span>
        {/* Moon craters */}
        <span
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: isDark ? 1 : 0 }}
        >
          <span className="absolute left-[16px] top-[4px] h-[4.5px] w-[4.5px] rounded-full bg-[#a6cad0]" />
          <span className="absolute left-[12px] top-[17px] h-[4.5px] w-[4.5px] rounded-full bg-[#a6cad0]" />
          <span className="absolute left-[7px] top-[9px] h-[2.5px] w-[2.5px] rounded-full bg-[#a6cad0]" />
          <span className="absolute left-[24px] top-[17px] h-[2.5px] w-[2.5px] rounded-full bg-[#a6cad0]" />
          <span className="absolute left-[7px] top-[22px] h-[2.5px] w-[2.5px] rounded-full bg-[#a6cad0]" />
          <span className="absolute left-[22px] top-[10px] h-[3.5px] w-[3.5px] rounded-full bg-[#a6cad0]" />
        </span>
      </span>
    </button>
  );
}
