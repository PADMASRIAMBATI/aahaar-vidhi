import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import CoverModal from "../components/CoverModal";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

export default function HowToUse({ onBackToCover, onContinue, onNext }) {
  const [showCover, setShowCover] = useState(false);
  const navigate = useNavigate();
  const pageTopRef = useRef(null);
  const user = JSON.parse(localStorage.getItem("av_user") || "{}");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    pageTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  useEffect(() => {
    if (localStorage.getItem("av_show_cover") === "true") {
      setShowCover(true);
      localStorage.removeItem("av_show_cover");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("av_token");
    localStorage.removeItem("av_user");
    localStorage.removeItem("av_show_cover");
    navigate("/login", { replace: true });
  };

  const handleNext = () => {
    const handler = onContinue || onNext;
    if (typeof handler === "function") {
      handler("/workbook-index");
    }
    navigate("/workbook-index");
  };

  const steps = [
    {
      title: "OBSERVE",
      icon: "eye",
      description:
        "Begin each day by observing—your body, mind, emotions, and environment. Awareness is the first step to transformation.",
    },
    {
      title: "EXPERIENCE",
      icon: "bowl",
      description:
        "Engage fully in the practices, recipes, and reflections. Don't hurry. Let each experience sink in.",
    },
    {
      title: "UNDERSTAND",
      icon: "brain",
      description:
        "Reflect on your experiences. What did you notice? What did you learn about yourself, your habits, and your relationship with food?",
    },
    {
      title: "TRANSFORM",
      icon: "lotus",
      description:
        "Integrate your insights into daily life. Small, consistent shifts create lasting change.",
    },
    {
      title: "WRITE HONESTLY",
      icon: "pencil",
      description:
        "Use this space freely. There are no right or wrong answers. Be truthful with yourself. This is your safe space.",
    },
    {
      title: "BE KIND TO YOURSELF",
      icon: "heart",
      description:
        "This is a journey, not a race. Celebrate progress, not perfection.",
    },
  ];

  const renderStepIcon = (icon) => {
    switch (icon) {
      case "eye":
        return (
          <svg className="w-5 h-5 text-[#7A6648]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
            <circle cx="12" cy="12" r="2.5" />
          </svg>
        );
      case "bowl":
        return (
          <svg className="w-5 h-5 text-[#7A6648]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 13h16a8 8 0 01-16 0z" />
            <path d="M9 6c0 1.5 1 2 1 3.5M12 5c0 1.5 1 2 1 3.5M15 6c0 1.5 1 2 1 3.5" />
          </svg>
        );
      case "brain":
        return (
          <svg className="w-5 h-5 text-[#7A6648]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 4a6 6 0 00-6 6c0 2.2 1.2 4.1 3 5.2V19h6v-3.8c1.8-1.1 3-3 3-5.2a6 6 0 00-6-6z" />
            <path d="M12 4v15M9 10h6" />
          </svg>
        );
      case "lotus":
        return (
          <svg className="w-5 h-5 text-[#7A6648]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 5c-2.2 3.2-2.2 6.8 0 10 2.2-3.2 2.2-6.8 0-10z" />
            <path d="M12 15c-3.8-1.4-6.6-.4-7.6 1.8 2.8 1.4 5.6.9 7.6-1.8zM12 15c3.8-1.4 6.6-.4 7.6 1.8-2.8 1.4-5.6.9-7.6-1.8z" />
          </svg>
        );
      case "pencil":
        return (
          <svg className="w-5 h-5 text-[#7A6648]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M16.5 3.5a2.1 2.1 0 013 3L8 18l-4 1 1-4L16.5 3.5z" />
          </svg>
        );
      case "heart":
      default:
        return (
          <svg className="w-5 h-5 text-[#7A6648]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 20s-7-4.4-9.2-8.7C1.4 8.6 3.2 5.5 6.3 5.5c1.9 0 3.3 1 3.7 2.1.4-1.1 1.8-2.1 3.7-2.1 3.1 0 4.9 3.1 3.5 5.8C19 15.6 12 20 12 20z" />
          </svg>
        );
    }
  };

  return (
    <section
      ref={pageTopRef}
      className="min-h-screen w-full bg-[#1F2117] flex items-center justify-center p-2 sm:p-6"
    >
      <CoverModal
        isOpen={showCover}
        onClose={() => setShowCover(false)}
        userName={user.full_name}
        targetRoute=""
      />

      <div className="relative w-full max-w-6xl min-h-[760px] rounded-xl shadow-2xl border border-[#5A5240]/60 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT PANEL */}
        <div className="relative flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-12 text-center bg-[radial-gradient(circle_at_top,#2D3122_0%,#222518_60%,#191B12_100%)] text-[#E8DEC8] overflow-hidden">
          <img
            src="/images/how-to-use-left-bg.png"
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-90 z-0"
          />

          <svg
            className="pointer-events-none select-none hidden sm:block absolute top-6 left-3 w-36 h-72 text-[#B69963]/35 z-0"
            viewBox="0 0 140 280"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          >
            <path d="M45 270 C48 200, 35 120, 42 25" />
            <path d="M42 220 C22 215, 14 200, 26 192 C36 196, 40 208, 42 220 Z" />
            <path d="M43 200 C64 195, 74 180, 62 172 C50 176, 45 188, 43 200 Z" />
            <path d="M41 155 C20 150, 12 135, 24 127 C35 131, 39 143, 41 155 Z" />
            <path d="M42 135 C62 130, 72 115, 60 107 C48 111, 44 123, 42 135 Z" />
            <path d="M41 85 C24 80, 18 66, 28 59 C37 63, 40 74, 41 85 Z" />
            <path d="M42 68 C58 63, 66 50, 56 43 C47 47, 44 57, 42 68 Z" />
          </svg>

          <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/45 to-transparent z-10" />

          <div className="relative z-20 pt-2">
            <div className="flex justify-center">
              <div className="px-3 py-1 rounded-lg bg-[#F5F0E6]/90">
                <AahaarVidhiLogo className="h-7 sm:h-8 w-auto" />
              </div>
            </div>

            <p className="mt-2 text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B89B67] font-medium">
              FOOD. WISDOM. TRANSFORMATION.
            </p>

            <div className="flex items-center justify-center gap-3 my-3.5">
              <span className="h-px w-16 sm:w-20 bg-[#9C8254]/55" />
              <svg className="w-4 h-4 text-[#B89B67]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 4c-2.5 3.5-2.5 7 0 10 2.5-3 2.5-6.5 0-10z" />
                <path d="M12 14c-4-1.5-7-0.5-8 2 3 1.5 6 1 8-2zM12 14c4-1.5 7-0.5 8 2-3 1.5-6 1-8-2z" />
              </svg>
              <span className="h-px w-16 sm:w-20 bg-[#9C8254]/55" />
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl tracking-[0.14em] text-[#EFE6D2] font-normal mt-3">
              HOW TO USE
            </h1>
            <p className="text-xs sm:text-sm tracking-[0.34em] uppercase text-[#C39A62] mt-1.5">
              THIS WORKBOOK
            </p>

            <div className="flex items-center justify-center gap-2 my-4">
              <span className="h-px w-14 sm:w-20 bg-[#9C8254]/50" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#C39A62]" />
              <span className="h-px w-14 sm:w-20 bg-[#9C8254]/50" />
            </div>

            <p className="font-serif italic text-base sm:text-lg leading-relaxed text-[#E6DCC6] max-w-sm mx-auto">
              This is more than a workbook.
              <br />
              It is a companion for your journey
              <br />
              inward—through food, awareness,
              <br />
              and daily choices.
            </p>

            <div className="mt-5 flex justify-center">
              <svg className="w-8 h-6 text-[#B88452]" viewBox="0 0 48 34" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M24 4C20 11 20 19 24 26C28 19 28 11 24 4Z" />
                <path d="M24 26C17 21 13 14 14 8C19 11 22 17 24 26Z" />
                <path d="M24 26C31 21 35 14 34 8C29 11 26 17 24 26Z" />
                <path d="M24 26C14 25 8 21 6 16C12 16 18 20 24 26Z" />
                <path d="M24 26C34 25 40 21 42 16C36 16 30 20 24 26Z" />
              </svg>
            </div>
          </div>

          <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setShowCover(true);
                if (typeof onBackToCover === "function") {
                  onBackToCover();
                }
              }}
              className="px-4 py-2 rounded-lg border border-[#9C8254]/60 text-[#E6DCC6] hover:bg-[#3A402B]/70 text-xs tracking-wider uppercase transition cursor-pointer"
            >
              ← Cover
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg border border-[#9C8254]/40 text-[#C7BC9E] hover:bg-[#3A402B]/70 text-xs tracking-wider uppercase transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="relative flex flex-col justify-between px-6 py-9 sm:px-10 sm:py-11 bg-[radial-gradient(circle_at_top_left,#F4ECDC_0%,#EAE0CD_65%,#DFD2BA_100%)] text-[#4A4133] overflow-hidden">
          <img
            src="/images/how-to-use-right-bg.png"
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-85 z-0"
          />

          <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#6B5B45]/25 to-transparent z-10" />

          <svg
            className="pointer-events-none select-none hidden sm:block absolute bottom-2 right-2 w-28 h-56 text-[#8B7B61]/45 z-0"
            viewBox="0 0 120 240"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          >
            <path d="M95 235 C82 175, 65 110, 35 30" />
            <path d="M74 165 C55 162, 46 150, 56 143 C66 147, 70 156, 74 165 Z" />
            <path d="M78 150 C96 146, 104 134, 94 127 C85 131, 81 140, 78 150 Z" />
            <path d="M56 105 C38 102, 30 90, 40 83 C49 87, 53 96, 56 105 Z" />
            <path d="M60 90 C78 86, 86 74, 76 67 C67 71, 63 80, 60 90 Z" />
          </svg>

          <div className="relative z-20 text-center">
            <p className="font-serif italic text-sm sm:text-base leading-snug text-[#4E4436]">
              This workbook is designed to guide you,
              <br />
              not to teach you. Your experience is the teacher.
            </p>

            <div className="flex items-center justify-center gap-3 my-3">
              <span className="h-px w-16 sm:w-24 bg-[#A7967A]/60" />
              <svg className="w-4 h-4 text-[#B68858]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 5c-2.2 3.2-2.2 6.8 0 10 2.2-3.2 2.2-6.8 0-10z" />
                <path d="M12 15c-3.8-1.4-6.6-.4-7.6 1.8 2.8 1.4 5.6.9 7.6-1.8zM12 15c3.8-1.4 6.6-.4 7.6 1.8-2.8 1.4-5.6.9-7.6-1.8z" />
              </svg>
              <span className="h-px w-16 sm:w-24 bg-[#A7967A]/60" />
            </div>
          </div>

          <div className="relative z-20 space-y-3.5 my-2">
            {steps.map((step) => (
              <div key={step.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 shrink-0 rounded-full border border-[#B3A286] bg-[#F6EFE2]/60 flex items-center justify-center mt-0.5">
                  {renderStepIcon(step.icon)}
                </div>
                <div className="text-left border-l border-[#C5B59B] pl-3.5">
                  <h2 className="text-xs sm:text-[13px] tracking-[0.22em] uppercase font-semibold text-[#53493A]">
                    {step.title}
                  </h2>
                  <p className="text-[11px] sm:text-xs leading-relaxed text-[#5F5546] mt-0.5">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-20 text-center pt-2">
            <div className="flex items-center justify-center gap-2 mb-2.5">
              <span className="h-px w-24 sm:w-36 bg-[#A7967A]/55" />
              <span className="w-1 h-1 rounded-full bg-[#9C7D56]" />
              <span className="w-1 h-1 rounded-full bg-[#9C7D56]" />
              <span className="h-px w-24 sm:w-36 bg-[#A7967A]/55" />
            </div>

            <p className="font-serif italic text-xs sm:text-sm leading-relaxed text-[#574C3D]">
              Return to these practices often.
              <br />
              They are the heart of your transformation.
            </p>

            <div className="mt-2 flex justify-center">
              <svg className="w-6 h-5 text-[#B68858]" viewBox="0 0 36 26" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M18 3c-2 3-2 6 0 9 2-3 2-6 0-9z" />
                <path d="M18 12c-4-1.5-7-.5-8 2 3 1.5 6 1 8-2zM18 12c4-1.5 7-.5 8 2-3 1.5-6 1-8-2z" />
              </svg>
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={handleNext}
                className="px-7 py-2.5 rounded-xl bg-[#3F5635] hover:bg-[#314429] text-[#FAF6EE] text-xs sm:text-sm tracking-[0.18em] uppercase font-medium shadow-md transition cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}