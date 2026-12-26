"use client";

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

/**
 * Compact Apple-inspired adaptation of the PayMee Android APK's animated sun/moon toggle.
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
      className="payme-focus relative inline-flex h-[30px] w-[52px] shrink-0 cursor-pointer items-center rounded-full border p-[2.5px] transition-colors duration-300"
      style={{
        backgroundColor: isDark ? "#2B4360" : "#83CBD8",
        borderColor: isDark ? "rgba(255,255,255,0.14)" : "rgba(17,24,39,0.10)",
      }}
    >
      {/* Subtle stars (dark mode) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: isDark ? 1 : 0 }}
      >
        <span className="absolute left-[9px] top-[6px] h-[2.5px] w-[2.5px] rounded-full bg-[#DEF8FF]" />
        <span className="absolute left-[18px] top-[10px] h-[2px] w-[2px] rounded-full bg-[#DEF8FF]/90" />
        <span className="absolute left-[11px] top-[19px] h-[2px] w-[2px] rounded-full bg-[#DEF8FF]/80" />
        <span className="absolute left-[20px] top-[22px] h-[1.5px] w-[1.5px] rounded-full bg-[#DEF8FF]/70" />
      </span>

      {/* Soft cloud (light mode) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[5px] bottom-[5px] h-[9px] w-[16px] transition-opacity duration-300"
        style={{ opacity: isDark ? 0 : 1 }}
      >
        <span className="absolute bottom-0 left-0 h-[6px] w-[16px] rounded-full bg-white" />
        <span className="absolute bottom-[3px] left-[2px] h-[6px] w-[6px] rounded-full bg-white" />
        <span className="absolute bottom-[4px] left-[6px] h-[7px] w-[7px] rounded-full bg-white" />
      </span>

      {/* Sliding Sun / Moon knob */}
      <span
        aria-hidden="true"
        className="relative z-10 flex h-[25px] w-[25px] items-center justify-center rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: isDark ? "translateX(22px)" : "translateX(0px)",
          backgroundColor: isDark ? "#CCE6EE" : "#F8E664",
        }}
      >
        {/* Sun core */}
        <span
          className="absolute h-[12px] w-[12px] rounded-full bg-[#FCF4B9] transition-opacity duration-200"
          style={{ opacity: isDark ? 0 : 1 }}
        />
        {/* Moon craters */}
        <span
          className="absolute inset-0 transition-opacity duration-200"
          style={{ opacity: isDark ? 1 : 0 }}
        >
          <span className="absolute left-[5px] top-[6px] h-[4px] w-[4px] rounded-full bg-[#A6CAD0]" />
          <span className="absolute left-[13px] top-[4px] h-[3px] w-[3px] rounded-full bg-[#A6CAD0]" />
          <span className="absolute left-[10px] top-[14px] h-[4.5px] w-[4.5px] rounded-full bg-[#A6CAD0]" />
          <span className="absolute left-[17px] top-[12px] h-[2.5px] w-[2.5px] rounded-full bg-[#A6CAD0]" />
        </span>
      </span>
    </button>
  );
}
