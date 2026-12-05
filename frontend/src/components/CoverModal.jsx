import { useEffect, useRef } from "react";
import AahaarVidhiLogo from "./AahaarVidhiLogo";

export default function CoverModal({
  isOpen,
  onClose,
  onBegin,
  userName,
  targetRoute = "",
}) {
  const modalTopRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    modalTopRef.current?.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBegin = () => {
    if (typeof onBegin === "function") {
      onBegin(targetRoute);
    }
    if (typeof onClose === "function") {
      onClose(targetRoute);
    }
    if (typeof window !== "undefined" && targetRoute) {
      window.location.assign(targetRoute);
    }
  };

  return (
    <div
      ref={modalTopRef}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
    >
      <div className="relative max-w-4xl w-full bg-[#F5F0E6] rounded-xl shadow-2xl border border-[#D8CEBE] overflow-hidden my-auto flex">
        <img
          src="/images/cover-bg-clean.png"
          alt=""
          aria-hidden="true"
          style={{ opacity: 1 }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="flex-1 relative z-10 px-5 py-7 sm:px-10 sm:py-10 text-center overflow-hidden">
          <div className="flex justify-center">
            <AahaarVidhiLogo className="h-9 sm:h-11 w-auto" />
          </div>

          <p className="mt-2 text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#4B5A44] font-medium">
            Food. Wisdom. Transformation.
          </p>

          <div className="flex items-center justify-center gap-3 my-3">
            <span className="h-px w-16 sm:w-24 bg-[#8F8575]/60" />
            <svg
              className="w-4 h-4 text-[#9A7B56]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 4c-2.5 3.5-2.5 7 0 10 2.5-3 2.5-6.5 0-10z" />
              <path d="M12 14c-4-1.5-7-0.5-8 2 3 1.5 6 1 8-2zM12 14c4-1.5 7-0.5 8 2-3 1.5-6 1-8-2z" />
            </svg>
            <span className="h-px w-16 sm:w-24 bg-[#8F8575]/60" />
          </div>

          {userName && (
            <p className="text-xs sm:text-sm font-serif italic text-[#4B5A44] mb-1">
              Welcome, {userName}
            </p>
          )}

          <p className="font-display text-sm sm:text-base tracking-[0.28em] text-[#354B2E] mt-1">
            THE
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[0.08em] text-[#2F482B] mt-1">
            AAHAAR VIDHI
          </h1>
          <p className="font-sans text-xs sm:text-base tracking-[0.32em] text-[#B87A4B] font-medium mt-2">
            LEVEL 1 WORKBOOK
          </p>

          <div className="flex items-center justify-center gap-2 my-3.5">
            <span className="h-px w-20 sm:w-28 bg-[#B87A4B]/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#B87A4B]" />
            <span className="h-px w-20 sm:w-28 bg-[#B87A4B]/50" />
          </div>

          <p className="font-serif italic text-lg sm:text-2xl text-[#2F3E2B]">
            Relearn Food. Rediscover You.
          </p>

          <div className="my-3 flex justify-center">
            <svg
              className="w-9 h-7 text-[#B87A4B]"
              viewBox="0 0 48 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M24 4C20 11 20 19 24 26C28 19 28 11 24 4Z" />
              <path d="M24 26C17 21 13 14 14 8C19 11 22 17 24 26Z" />
              <path d="M24 26C31 21 35 14 34 8C29 11 26 17 24 26Z" />
              <path d="M24 26C14 25 8 21 6 16C12 16 18 20 24 26Z" />
              <path d="M24 26C34 25 40 21 42 16C36 16 30 20 24 26Z" />
            </svg>
          </div>

          <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#4B5A44] font-medium">
            🌿 An Experiential Journal 🌿
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x divide-[#B9AE9C] my-5 max-w-lg mx-auto">
            <div className="flex flex-col items-center px-2">
              <svg
                className="w-6 h-6 text-[#3A4D35] mb-1.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
              <span className="text-[10px] tracking-[0.18em] font-semibold text-[#3A4D35]">
                OBSERVE
              </span>
            </div>

            <div className="flex flex-col items-center px-2">
              <svg
                className="w-6 h-6 text-[#3A4D35] mb-1.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M4 13h16a8 8 0 01-16 0z" />
                <path d="M9 6c0 1.5 1 2 1 3.5M12 5c0 1.5 1 2 1 3.5M15 6c0 1.5 1 2 1 3.5" />
              </svg>
              <span className="text-[10px] tracking-[0.18em] font-semibold text-[#3A4D35]">
                EXPERIENCE
              </span>
            </div>

            <div className="flex flex-col items-center px-2">
              <svg
                className="w-6 h-6 text-[#3A4D35] mb-1.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 4a6 6 0 00-6 6c0 2.2 1.2 4.1 3 5.2V19h6v-3.8c1.8-1.1 3-3 3-5.2a6 6 0 00-6-6z" />
                <path d="M12 4v15M9 10h6" />
              </svg>
              <span className="text-[10px] tracking-[0.18em] font-semibold text-[#3A4D35]">
                UNDERSTAND
              </span>
            </div>

            <div className="flex flex-col items-center px-2">
              <svg
                className="w-6 h-6 text-[#3A4D35] mb-1.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 4c-2 4-2 8 0 12 2-4 2-8 0-12z" />
                <path d="M12 16c-4-2-7-6-6-10 3 2 5 6 6 10zM12 16c4-2 7-6 6-10-3 2-5 6-6 10z" />
              </svg>
              <span className="text-[10px] tracking-[0.18em] font-semibold text-[#3A4D35]">
                TRANSFORM
              </span>
            </div>
          </div>

          <p className="text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#4B5A44] font-medium">
            Rooted in Ayurveda. Guided by Experience.
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={handleBegin}
              className="w-full sm:w-auto px-8 py-3 bg-[#324A2E] hover:bg-[#243721] text-[#FAF6EE] text-sm tracking-wider uppercase font-medium rounded-xl shadow-md transition cursor-pointer"
            >
              Begin Workbook →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}