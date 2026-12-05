import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

const SERIF_FONT = { fontFamily: "'Cormorant Garamond', Georgia, serif" };
const SANS_FONT = { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };

const TEXTAREA_CLASS =
  "w-full min-h-[104px] px-4 py-3 bg-[#F6EFE2]/92 border border-[#3B5536]/45 rounded-lg text-[13px] sm:text-sm leading-relaxed text-[#232618] placeholder:text-[#7A7467] shadow-[inset_0_1px_3px_rgba(35,38,24,0.08)] transition duration-150 focus:outline-none focus:border-[#232618] focus:ring-2 focus:ring-[#333725]/25 focus:bg-[#F6EFE2] resize-y";

const SHORT_INPUT_CLASS =
  "w-full px-3.5 py-2.5 bg-[#F6EFE2]/92 border border-[#3B5536]/45 rounded-lg text-xs sm:text-sm text-[#232618] placeholder:text-[#7A7467] shadow-[inset_0_1px_3px_rgba(35,38,24,0.08)] transition duration-150 focus:outline-none focus:border-[#232618] focus:ring-2 focus:ring-[#333725]/25 focus:bg-[#F6EFE2]";

const SECTIONS_META = [
  { num: 1, label: "Section 1", title: "Section 1 – My Key Takeaways" },
  { num: 2, label: "Section 2", title: "Section 2 – Nourishment Beyond Food" },
  { num: 3, label: "Section 3", title: "Section 3 – Creating My Personal Aahaar Vidhi" },
  { num: 4, label: "Section 4", title: "Section 4 – My Commitment Going Forward" },
  { num: 5, label: "Section 5", title: "Section 5 – A Note of Gratitude" },
];

const SEC1_JOURNEY_PROMPTS = [
  { key: "surprised", text: "What surprised me the most?", icon: "bulb", bg: "#6E7D5E" },
  { key: "shifted", text: "What shifted in me?", icon: "heart", bg: "#B65F38" },
  { key: "noticed", text: "What did I notice about my body, mind and habits?", icon: "search", bg: "#9D855E" },
  { key: "challenging", text: "What felt challenging or uncomfortable?", icon: "triangle", bg: "#B6633D" },
  { key: "meaningful", text: "What felt natural, easy and meaningful?", icon: "leaf", bg: "#6E7D5E" },
];

const SEC2_NOURISHMENT_AREAS = [
  { key: "sleep", title: "SLEEP & REST", prompt: "How well am I resting?", icon: "moon", bg: "#6E7D5E" },
  { key: "relationships", title: "RELATIONSHIPS", prompt: "Do I feel connected and supported?", icon: "people", bg: "#8B9784" },
  { key: "emotional", title: "EMOTIONAL WELL-BEING", prompt: "How am I feeling emotionally?", icon: "heart", bg: "#6E7D5E" },
  { key: "movement", title: "MOVEMENT & BODY CARE", prompt: "Do I move and care for my body?", icon: "person", bg: "#8B9784" },
  { key: "nature", title: "NATURE & ENVIRONMENT", prompt: "Do I spend time in nature or fresh air?", icon: "leaf", bg: "#6E7D5E" },
  { key: "routine", title: "ROUTINE & RHYTHM", prompt: "Do I have a healthy daily rhythm?", icon: "clock", bg: "#8B9784" },
  { key: "purpose", title: "PURPOSE & MEANING", prompt: "Do I feel aligned with what matters to me?", icon: "sun", bg: "#6E7D5E" },
  { key: "creativity", title: "CREATIVITY & JOY", prompt: "Do I make time for things that bring me joy?", icon: "note", bg: "#8B9784" },
];

const SEC3_RHYTHM_SLOTS = [
  { key: "lateNight", title: "LATE NIGHT", prompt: "How do I wind down and prepare for sleep?", side: "left", icon: "moon" },
  { key: "morning", title: "MORNING", prompt: "How do I want to begin my day?", side: "right", icon: "sun" },
  { key: "midMorning", title: "MID-MORNING", prompt: "What nourishes me during this time?", side: "right", icon: "bowl" },
  { key: "evening", title: "EVENING", prompt: "How do I want to spend my evening?", side: "left", icon: "sunset" },
  { key: "midday", title: "MIDDAY", prompt: "How do I want to nourish myself?", side: "right", icon: "sun" },
  { key: "night", title: "NIGHT", prompt: "How do I support deep, restful sleep?", side: "left", icon: "moon" },
  { key: "afternoon", title: "AFTERNOON", prompt: "What helps me stay balanced and energised?", side: "right", icon: "leaf" },
];

const SEC4_MINDSET_ITEMS = [
  { key: "startSmall", title: "START SMALL", desc: "Tiny steps are easier to begin and easier to continue.", icon: "leaf" },
  { key: "repeatKindly", title: "REPEAT KINDLY", desc: "It's not about perfection. It's about returning.", icon: "repeat" },
  { key: "stayConnected", title: "STAY CONNECTED", desc: "Align habits with your values, not others' expectations.", icon: "heart" },
];

export default function DayFiveSpread() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(1);
  const spreadTopRef = useRef(null);

  const [answers, setAnswers] = useState({
    q1MeaningfulLearnings: "",
    q2PerspectiveChanged: "",
    q3ContinueExploring: "",
    q4BeyondFoodNourishment: "",
    q5DailyLifeAttention: "",
    q6PersonalPrinciples: "",
    q7DailyRitual: {
      morning: "",
      mealTime: "",
      evening: "",
    },
    q8ThirtyDayHabits: {
      habit1: "",
      habit2: "",
      habit3: "",
    },
    q9HabitChallenges: "",
    q10ReturnToBalance: "",
    q11NourishSentence: "",
    q12GratitudeJourney: "",
    q13FutureSelfPromise: "",
  });

  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await api.get("/workbook/day/5");
        const sec1 = res.data?.sections?.["1"]?.answers || {};
        const sec2 = res.data?.sections?.["2"]?.answers || {};
        const sec3 = res.data?.sections?.["3"]?.answers || {};
        const sec4 = res.data?.sections?.["4"]?.answers || {};
        const sec5 = res.data?.sections?.["5"]?.answers || {};
        const flat = res.data?.answers || {};

        const merged = { ...flat, ...sec1, ...sec2, ...sec3, ...sec4, ...sec5 };
        const ritual =
          merged.q7DailyRitual && typeof merged.q7DailyRitual === "object"
            ? merged.q7DailyRitual
            : {};
        const habits =
          merged.q8ThirtyDayHabits && typeof merged.q8ThirtyDayHabits === "object"
            ? merged.q8ThirtyDayHabits
            : {};

        setAnswers({
          q1MeaningfulLearnings: merged.q1MeaningfulLearnings || "",
          q2PerspectiveChanged: merged.q2PerspectiveChanged || "",
          q3ContinueExploring: merged.q3ContinueExploring || "",
          q4BeyondFoodNourishment: merged.q4BeyondFoodNourishment || "",
          q5DailyLifeAttention: merged.q5DailyLifeAttention || "",
          q6PersonalPrinciples: merged.q6PersonalPrinciples || "",
          q7DailyRitual: {
            morning: ritual.morning || "",
            mealTime: ritual.mealTime || "",
            evening: ritual.evening || "",
          },
          q8ThirtyDayHabits: {
            habit1: habits.habit1 || "",
            habit2: habits.habit2 || "",
            habit3: habits.habit3 || "",
          },
          q9HabitChallenges: merged.q9HabitChallenges || "",
          q10ReturnToBalance: merged.q10ReturnToBalance || "",
          q11NourishSentence: merged.q11NourishSentence || "",
          q12GratitudeJourney: merged.q12GratitudeJourney || "",
          q13FutureSelfPromise: merged.q13FutureSelfPromise || "",
        });
      } catch (err) {
        console.error("Failed to load Day 5 responses", err);
      }
    };
    fetchSaved();
  }, []);

  useEffect(() => {
    if (!savedNotice) return;
    const timer = setTimeout(() => {
      setSavedNotice("");
    }, 4000);
    return () => clearTimeout(timer);
  }, [savedNotice]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    spreadTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, [activeSection]);

  const handleDownloadDay5 = () => {
    setDownloading(true);
    setErrorNotice("");
    try {
      const appendTextAnswer = (lines, question, value) => {
        lines.push(`\n  Q: ${question}`);
        const trimmed = (value || "").trim();
        if (trimmed) {
          lines.push(`  A: ${trimmed}`);
        } else {
          lines.push("  A:");
          lines.push("");
          lines.push("");
          lines.push("");
          lines.push("");
        }
      };

      const lines = [
        "==============================================================================",
        "AAHAAR VIDHI – DAY 5 (INTEGRATION, RITUALS & SUSTAINABLE LIVING)",
        "==============================================================================",
        "",
        "  -- Section 1 – My Key Takeaways --",
      ];

      appendTextAnswer(
        lines,
        "1. What are the three most meaningful learnings you are taking away from this workshop?",
        answers.q1MeaningfulLearnings
      );
      appendTextAnswer(
        lines,
        "2. Has your perspective on food, nourishment or your daily lifestyle changed during these five days? If yes, how?",
        answers.q2PerspectiveChanged
      );
      appendTextAnswer(
        lines,
        "3. Which learning or practice from this workshop would you most like to continue exploring?",
        answers.q3ContinueExploring
      );

      lines.push("\n  -- Section 2 – Nourishment Beyond Food --");
      appendTextAnswer(
        lines,
        "4. Apart from food, what are the three things that contribute most to your overall nourishment and well-being? (Rest, relationships, nature, meaningful work, creativity, spirituality)",
        answers.q4BeyondFoodNourishment
      );
      appendTextAnswer(
        lines,
        "5. What is one aspect of your daily life that you feel needs more attention to support your overall well-being?",
        answers.q5DailyLifeAttention
      );

      lines.push("\n  -- Section 3 – Creating My Personal Aahaar Vidhi --");
      appendTextAnswer(
        lines,
        "6. What are five food or lifestyle principles that you would like to follow in your personal Aahaar Vidhi?",
        answers.q6PersonalPrinciples
      );

      const ritualParts = [
        answers.q7DailyRitual?.morning?.trim()
          ? `Morning ritual: ${answers.q7DailyRitual.morning.trim()}`
          : "",
        answers.q7DailyRitual?.mealTime?.trim()
          ? `Meal-time ritual: ${answers.q7DailyRitual.mealTime.trim()}`
          : "",
        answers.q7DailyRitual?.evening?.trim()
          ? `Evening ritual: ${answers.q7DailyRitual.evening.trim()}`
          : "",
      ].filter(Boolean);
      appendTextAnswer(
        lines,
        "7. What small daily ritual would you like to introduce or continue? (Morning ritual, Meal-time ritual, Evening ritual)",
        ritualParts.join("; ")
      );

      const habitParts = [
        answers.q8ThirtyDayHabits?.habit1?.trim()
          ? `Habit 1: ${answers.q8ThirtyDayHabits.habit1.trim()}`
          : "",
        answers.q8ThirtyDayHabits?.habit2?.trim()
          ? `Habit 2: ${answers.q8ThirtyDayHabits.habit2.trim()}`
          : "",
        answers.q8ThirtyDayHabits?.habit3?.trim()
          ? `Habit 3: ${answers.q8ThirtyDayHabits.habit3.trim()}`
          : "",
      ].filter(Boolean);
      appendTextAnswer(
        lines,
        "8. What three small, realistic habits would you like to commit to over the next 30 days? (Habit 1, Habit 2, Habit 3)",
        habitParts.join("; ")
      );

      lines.push("\n  -- Section 4 – My Commitment Going Forward --");
      appendTextAnswer(
        lines,
        "9. What might make it difficult for you to maintain these habits, and how can you make them easier to follow?",
        answers.q9HabitChallenges
      );
      appendTextAnswer(
        lines,
        "10. When you feel overwhelmed or disconnected from your routine, what will help you return to balance?",
        answers.q10ReturnToBalance
      );
      appendTextAnswer(
        lines,
        '11. Complete this sentence: "Going forward, I choose to nourish myself by __________."',
        answers.q11NourishSentence
      );

      lines.push("\n  -- Section 5 – A Note of Gratitude --");
      appendTextAnswer(
        lines,
        "12. What is one thing you are grateful for from this five-day journey?",
        answers.q12GratitudeJourney
      );
      appendTextAnswer(
        lines,
        "13. Write a short message or promise to your future self about the kind of relationship you wish to maintain with food and yourself.",
        answers.q13FutureSelfPromise
      );

      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "aahaar_vidhi_day_5_questions.txt");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setErrorNotice("Unable to download Day 5 questions.");
    } finally {
      setDownloading(false);
    }
  };

  const getSectionPayload = (secNum) => {
    switch (secNum) {
      case 1:
        return {
          q1MeaningfulLearnings: answers.q1MeaningfulLearnings.trim(),
          q2PerspectiveChanged: answers.q2PerspectiveChanged.trim(),
          q3ContinueExploring: answers.q3ContinueExploring.trim(),
        };
      case 2:
        return {
          q4BeyondFoodNourishment: answers.q4BeyondFoodNourishment.trim(),
          q5DailyLifeAttention: answers.q5DailyLifeAttention.trim(),
        };
      case 3:
        return {
          q6PersonalPrinciples: answers.q6PersonalPrinciples.trim(),
          q7DailyRitual: {
            morning: answers.q7DailyRitual.morning.trim(),
            mealTime: answers.q7DailyRitual.mealTime.trim(),
            evening: answers.q7DailyRitual.evening.trim(),
          },
          q8ThirtyDayHabits: {
            habit1: answers.q8ThirtyDayHabits.habit1.trim(),
            habit2: answers.q8ThirtyDayHabits.habit2.trim(),
            habit3: answers.q8ThirtyDayHabits.habit3.trim(),
          },
        };
      case 4:
        return {
          q9HabitChallenges: answers.q9HabitChallenges.trim(),
          q10ReturnToBalance: answers.q10ReturnToBalance.trim(),
          q11NourishSentence: answers.q11NourishSentence.trim(),
        };
      case 5:
      default:
        return {
          q12GratitudeJourney: answers.q12GratitudeJourney.trim(),
          q13FutureSelfPromise: answers.q13FutureSelfPromise.trim(),
        };
    }
  };

  const validateSection = (secNum) => {
    if (secNum === 1) {
      if (
        !answers.q1MeaningfulLearnings.trim() ||
        !answers.q2PerspectiveChanged.trim() ||
        !answers.q3ContinueExploring.trim()
      ) {
        return "Please complete Questions 1, 2, and 3 before continuing.";
      }
    } else if (secNum === 2) {
      if (!answers.q4BeyondFoodNourishment.trim() || !answers.q5DailyLifeAttention.trim()) {
        return "Please complete both Question 4 and Question 5 before continuing.";
      }
    } else if (secNum === 3) {
      if (!answers.q6PersonalPrinciples.trim()) {
        return "Please share your five principles in Question 6 before continuing.";
      }
      const hasRitual =
        answers.q7DailyRitual.morning.trim() ||
        answers.q7DailyRitual.mealTime.trim() ||
        answers.q7DailyRitual.evening.trim();
      if (!hasRitual) {
        return "Please describe at least one daily ritual in Question 7 before continuing.";
      }
      if (
        !answers.q8ThirtyDayHabits.habit1.trim() ||
        !answers.q8ThirtyDayHabits.habit2.trim() ||
        !answers.q8ThirtyDayHabits.habit3.trim()
      ) {
        return "Please enter all three 30-day habits in Question 8 before continuing.";
      }
    } else if (secNum === 4) {
      if (
        !answers.q9HabitChallenges.trim() ||
        !answers.q10ReturnToBalance.trim() ||
        !answers.q11NourishSentence.trim()
      ) {
        return "Please complete Questions 9, 10, and 11 before continuing.";
      }
    } else if (secNum === 5) {
      if (!answers.q12GratitudeJourney.trim() || !answers.q13FutureSelfPromise.trim()) {
        return "Please complete both Question 12 and Question 13 before saving.";
      }
    }
    return "";
  };

  const handleSaveSection = async (e) => {
    e.preventDefault();
    setSavedNotice("");
    setErrorNotice("");

    const validationMessage = validateSection(activeSection);
    if (validationMessage) {
      setErrorNotice(validationMessage);
      return;
    }

    setSaving(true);
    const meta = SECTIONS_META.find((s) => s.num === activeSection) || SECTIONS_META[0];
    try {
      await api.post("/workbook/save", {
        day: 5,
        section: meta.title,
        section_number: activeSection,
        answers: getSectionPayload(activeSection),
      });

      if (activeSection < 5) {
        setSavedNotice(`${meta.label} saved. Moved to Section ${activeSection + 1}.`);
        setActiveSection(activeSection + 1);
      } else {
        navigate("/workbook-index");
      }
    } catch (err) {
      setErrorNotice(
        err.response?.data?.detail || "Error saving responses. Please check your login and backend."
      );
    } finally {
      setSaving(false);
    }
  };

  const renderSmallIcon = (icon) => {
    switch (icon) {
      case "bulb":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18h6M10 21h4" />
            <path d="M12 3a6 6 0 00-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0012 3z" />
          </svg>
        );
      case "heart":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 19s-6.5-4-8.5-7.8C2.2 8.7 3.8 6 6.6 6c1.7 0 2.9.9 3.4 1.9.5-1 1.7-1.9 3.4-1.9 2.8 0 4.4 2.7 3.1 5.2C18.5 15 12 19 12 19z" />
          </svg>
        );
      case "search":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="6" />
            <path d="M15.5 15.5L20 20" />
          </svg>
        );
      case "triangle":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 4L3.5 19h17L12 4z" />
          </svg>
        );
      case "moon":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M17.5 15.5A6.5 6.5 0 019.5 4.5a6.5 6.5 0 108 11z" />
          </svg>
        );
      case "people":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="9.5" cy="9" r="2.3" />
            <circle cx="15.5" cy="9.5" r="2" />
            <path d="M4.5 18c0-2.5 2.2-4 5-4s5 1.5 5 4" />
          </svg>
        );
      case "person":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="8" r="2.8" />
            <path d="M6.5 18.5c0-2.8 2.4-4.5 5.5-4.5s5.5 1.7 5.5 4.5" />
          </svg>
        );
      case "clock":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        );
      case "sun":
      case "sunset":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6L18 18M6 18l1.4-1.4M16.6 7.4L18 6" />
          </svg>
        );
      case "bowl":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 13h14a7 7 0 01-14 0z" />
          </svg>
        );
      case "note":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18V6l10-2v12" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="17" cy="16" r="2" />
          </svg>
        );
      case "repeat":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M17 2l3 3-3 3" />
            <path d="M4 11V9a4 4 0 014-4h12" />
            <path d="M7 22l-3-3 3-3" />
            <path d="M20 13v2a4 4 0 01-4 4H4" />
          </svg>
        );
      case "leaf":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
    }
  };

  const renderLeftPageContent = () => {
    switch (activeSection) {
      case 1:
        return (
          <div className="space-y-2 text-center sm:pl-32">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 5
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              Looking Back
              <br />
              at My Journey
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              FIVE DAYS. MANY INSIGHTS.
              <br />
              ONE TRANSFORMATION.
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[10.5px] sm:text-xs leading-snug text-[#232618]"
            >
              Pause and honour the journey you&apos;ve taken.
              <br />
              Every learning, every awareness, every small shift
              <br />
              has brought you closer to living in alignment
              <br />
              with your body, mind and life.
            </p>

            <div className="rounded-xl bg-[#EAE0CC]/85 border border-[#8A6D46]/35 px-3 py-2 text-left">
              <p
                style={SERIF_FONT}
                className="italic text-xs sm:text-sm text-[#232618] font-medium mb-1"
              >
                Take a moment to reflect...
              </p>
              <p
                style={SERIF_FONT}
                className="text-[10px] leading-snug text-[#232618]"
              >
                Close your eyes. Breathe.
                <br />
                Think about the last five days.
                <br />
                What did you discover about yourself?
                <br />
                What stayed with you the most?
              </p>
            </div>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 text-left">
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold">
                  MY JOURNEY SO FAR
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <div className="divide-y divide-[#8A6D46]/20">
                {SEC1_JOURNEY_PROMPTS.map((item) => (
                  <div key={item.key} className="py-1 flex items-center gap-2">
                    <div
                      style={{ backgroundColor: item.bg }}
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                    >
                      {renderSmallIcon(item.icon)}
                    </div>
                    <span
                      style={SERIF_FONT}
                      className="text-[10px] sm:text-[11px] text-[#232618] leading-tight shrink-0"
                    >
                      {item.text}
                    </span>
                    <span className="flex-1 border-b border-dotted border-[#8A6D46]/50 translate-y-0.5" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-left"
              >
                Small moments of awareness
                <br />
                create big waves of change.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                ”
              </span>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-2 text-center sm:pl-32">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 5
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              What Nourishes Me
              <br />
              Beyond Food?
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              NOURISHMENT IS MORE THAN WHAT WE EAT.
              <br />
              IT IS HOW WE LIVE.
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[10.5px] sm:text-xs leading-snug text-[#232618]"
            >
              Food is one part of the bigger picture.
              <br />
              When all areas of life are nourished, we feel balanced,
              <br />
              resilient and naturally vibrant.
              <br />
              Let&apos;s explore what nourishes you.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2">
              <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold mb-0.5">
                REFLECTION
              </p>
              <p
                style={SERIF_FONT}
                className="text-[10px] text-[#3B3428] leading-tight mb-2"
              >
                For each area below, rate how nourished you feel right now.
                <br />
                1 = Needs attention • 5 = Feeling well nourished
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                {SEC2_NOURISHMENT_AREAS.map((area) => (
                  <div
                    key={area.key}
                    className="rounded-lg border border-[#8A6D46]/30 bg-[#FAF6EE]/85 px-1 py-1.5 flex flex-col items-center justify-between gap-1 overflow-hidden"
                  >
                    <div
                      style={{ backgroundColor: area.bg }}
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                    >
                      {renderSmallIcon(area.icon)}
                    </div>
                    <p className="text-[7px] tracking-[0.08em] uppercase font-bold text-[#232618] leading-tight">
                      {area.title}
                    </p>
                    <p
                      style={SERIF_FONT}
                      className="text-[9px] leading-[1.12] text-[#3B3428]"
                    >
                      {area.prompt}
                    </p>
                    <div className="w-full flex items-center justify-center gap-0.5 pt-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className="w-3 h-3 rounded-full border border-[#8A6D46]/60 text-[7px] leading-none flex items-center justify-center text-[#232618] shrink-0"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-left"
              >
                Nourishment is not just what you eat,
                <br />
                it is everything that fills you with life.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                ”
              </span>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-2 text-center sm:pl-32">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 5
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              My Daily Rhythm
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              STRUCTURE CREATES FREEDOM.
              <br />
              RHYTHM CREATES BALANCE.
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[10.5px] sm:text-xs leading-snug text-[#232618]"
            >
              A gentle, realistic rhythm helps your body, mind
              <br />
              and emotions feel safe, steady and supported.
              <br />
              Design a day that nourishes you.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2">
              <div className="flex items-center justify-center gap-1.5 mb-2">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold">
                  DESIGN YOUR DAY
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-left">
                {SEC3_RHYTHM_SLOTS.map((slot) => (
                  <div
                    key={slot.key}
                    className="rounded-lg border border-[#8A6D46]/30 bg-[#FAF6EE]/85 p-2 flex flex-col justify-between min-h-[58px]"
                  >
                    <div>
                      <p className="text-[7.5px] tracking-[0.14em] uppercase font-bold text-[#232618]">
                        {slot.title}
                      </p>
                      <p
                        style={SERIF_FONT}
                        className="text-[9.5px] leading-tight text-[#3B3428]"
                      >
                        {slot.prompt}
                      </p>
                    </div>
                    <div className="border-b border-dotted border-[#8A6D46]/50 mt-2" />
                  </div>
                ))}

                <div className="rounded-lg border border-[#8A6D46]/35 bg-[#EDE3D0]/80 p-2 flex flex-col items-center justify-center text-center">
                  <p className="text-[8px] tracking-[0.18em] uppercase font-bold text-[#232618]">
                    MY DAILY FLOW
                  </p>
                  <p
                    style={SERIF_FONT}
                    className="italic text-[10px] text-[#5C462E] mt-0.5"
                  >
                    Steady flow through every hour
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-left"
              >
                When your day has rhythm,
                <br />
                your life has harmony.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                ”
              </span>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-2 text-center sm:pl-32">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 5
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              Creating
              <br />
              Sustainable Habits
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              CONSISTENCY OVER INTENSITY.
              <br />
              AWARENESS OVER RULES.
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[10.5px] sm:text-xs leading-snug text-[#232618]"
            >
              Lasting change is built through small, realistic steps
              <br />
              that you can return to every day.
              <br />
              Let&apos;s choose habits that support your well-being
              <br />
              in a natural and joyful way.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-left">
              <div className="sm:col-span-8 rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 space-y-2">
                <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold text-center">
                  THE HABIT MINDSET
                </p>
                {SEC4_MINDSET_ITEMS.map((item) => (
                  <div key={item.key} className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#6E7D5E] flex items-center justify-center shrink-0 mt-0.5">
                      {renderSmallIcon(item.icon)}
                    </div>
                    <div>
                      <p className="text-[7.5px] tracking-[0.14em] uppercase font-bold text-[#232618]">
                        {item.title}
                      </p>
                      <p
                        style={SERIF_FONT}
                        className="text-[9.5px] leading-tight text-[#232618]"
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sm:col-span-4 text-center px-1">
                <p
                  style={SERIF_FONT}
                  className="italic text-xs sm:text-[13.5px] leading-snug text-[#232618]"
                >
                  Small
                  <br />
                  choices,
                  <br />
                  repeated
                  <br />
                  daily,
                  <br />
                  create
                  <br />
                  lasting
                  <br />
                  change.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 text-left">
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold">
                  REFLECTION
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <p
                    style={SERIF_FONT}
                    className="text-[10px] font-medium text-[#232618]"
                  >
                    What helps me stay consistent?
                  </p>
                  <div className="border-b border-dotted border-[#8A6D46]/50" />
                  <div className="border-b border-dotted border-[#8A6D46]/50" />
                </div>

                <div className="space-y-1.5">
                  <p
                    style={SERIF_FONT}
                    className="text-[10px] font-medium text-[#232618]"
                  >
                    What usually makes me give up?
                  </p>
                  <div className="border-b border-dotted border-[#8A6D46]/50" />
                  <div className="border-b border-dotted border-[#8A6D46]/50" />
                </div>
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-left"
              >
                You don&apos;t need to change everything.
                <br />
                You just need to begin with what matters.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                ”
              </span>
            </div>
          </div>
        );

      case 5:
      default:
        return (
          <div className="space-y-2 text-center sm:pl-32">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 5
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              Moving Forward
              <br />
              with Awareness
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              I CHOOSE AWARENESS.
              <br />
              I CHOOSE NOURISHMENT.
              <br />I CHOOSE ME.
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[10.5px] sm:text-xs leading-snug text-[#232618]"
            >
              This is not the end.
              <br />
              It is the beginning of a new way of living.
              <br />
              Take a moment to reflect on your journey,
              <br />
              and how you will carry this wisdom
              <br />
              into your everyday life.
            </p>

            <div className="rounded-xl bg-[#EAE0CC]/85 border border-[#8A6D46]/35 px-3 py-2 text-left space-y-2">
              <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold">
                WHAT I AM PROUD OF
              </p>
              <p
                style={SERIF_FONT}
                className="text-[10px] text-[#232618]"
              >
                What am I proud of myself for during these 5 days?
              </p>
              <div className="space-y-2 pt-1">
                <div className="border-b border-dotted border-[#8A6D46]/50" />
                <div className="border-b border-dotted border-[#8A6D46]/50" />
                <div className="border-b border-dotted border-[#8A6D46]/50" />
              </div>
            </div>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2">
              <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold mb-0.5">
                MY TOP 3 TRANSFORMATIONS
              </p>
              <p
                style={SERIF_FONT}
                className="text-[10px] text-[#3B3428] mb-1.5"
              >
                What shifts did I experience in these 5 days?
              </p>

              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { num: "1", bg: "#6E7D5E", icon: "leaf" },
                  { num: "2", bg: "#B65F38", icon: "heart" },
                  { num: "3", bg: "#C9964E", icon: "sun" },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="rounded-lg border border-[#8A6D46]/30 bg-[#FAF6EE]/85 p-1.5 flex flex-col items-center justify-between min-h-[66px]"
                  >
                    <span
                      style={{ backgroundColor: item.bg }}
                      className="w-5 h-5 rounded-full text-[10px] font-bold text-[#F6EFE2] flex items-center justify-center"
                    >
                      {item.num}
                    </span>
                    <div className="w-full space-y-1.5 mt-2">
                      <div className="border-b border-dotted border-[#8A6D46]/50" />
                      <div className="border-b border-dotted border-[#8A6D46]/50" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-left"
              >
                You didn&apos;t come this far
                <br />
                just to come this far.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#EDE3D0] leading-none">
                ”
              </span>
            </div>
          </div>
        );
    }
  };

  const currentMeta = SECTIONS_META.find((s) => s.num === activeSection) || SECTIONS_META[0];

  return (
    <section
      ref={spreadTopRef}
      style={SANS_FONT}
      className="min-h-screen w-full bg-[#161810] flex items-center justify-center p-2 sm:p-5"
    >
      <div className="relative w-full max-w-6xl rounded-md shadow-2xl border border-[#333725]/65 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT PAGE */}
        <div
          style={{
            backgroundImage:
              "radial-gradient(circle at top left, #F6EFE2 0%, #EDE3D0 58%, #DFD1B7 100%)",
          }}
          className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 text-[#232618] overflow-hidden"
        >
          <img
            src="/images/day5-left-bg-sec1.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-left opacity-100 z-0"
          />
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-[#161810]/35 via-[#232618]/15 to-transparent z-10" />

          <div
            style={{ textShadow: "0 1px 2px rgba(246, 239, 226, 0.85)" }}
            className="relative z-20 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#232618] font-medium border-b border-[#232618]/35 pb-2.5">
              <AahaarVidhiLogo className="h-5 sm:h-6 w-auto shrink-0" />
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <span className="truncate">DAY 5 • INTEGRATION &amp; SUSTAINABLE LIVING</span>

                <div style={{ textShadow: "none" }} className="relative group/daydl shrink-0 hidden sm:block">
                  <button
                    type="button"
                    onClick={handleDownloadDay5}
                    disabled={downloading}
                    className="px-2 py-1 rounded-md bg-[#232618] hover:bg-[#161810] text-[#F6EFE2] text-[10px] tracking-wider uppercase font-semibold transition cursor-pointer disabled:opacity-60"
                  >
                    {downloading ? "..." : "↓ Download"}
                  </button>
                  <div className="pointer-events-none opacity-0 group-hover/daydl:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-2 w-60 p-2.5 rounded-lg bg-[#161810] text-[#F6EFE2] border border-[#DFD1B7]/60 shadow-xl text-[11px] normal-case tracking-normal font-normal leading-snug z-30">
                    If you want to write on paper, download and print this day&apos;s questions.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/workbook-index")}
                  className="underline text-[#161810] font-semibold hover:text-[#333725] cursor-pointer whitespace-nowrap shrink-0"
                >
                  ← Index
                </button>
              </div>
            </div>

            {renderLeftPageContent()}
          </div>

          <div
            style={{ textShadow: "0 1px 2px rgba(246, 239, 226, 0.85)" }}
            className="relative z-20 pt-4 mt-4 border-t border-[#232618]/30 flex items-center justify-between text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#232618] font-medium"
          >
            <span>AAHAAR VIDHI • LEVEL 1</span>
            <span style={SERIF_FONT} className="text-sm tracking-normal text-[#161810]">
              {activeSection}
            </span>
          </div>
        </div>

        {/* RIGHT PAGE */}
        <form
          onSubmit={handleSaveSection}
          style={{
            backgroundImage:
              "radial-gradient(circle at top left, #F6EFE2 0%, #EDE3D0 58%, #DFD1B7 100%)",
          }}
          className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 text-[#232618] overflow-hidden"
        >
          <img
            src="/images/day5-right-bg.png"
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-100 z-0"
          />
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#232618]/20 to-transparent z-10" />

          <div className="relative z-20 space-y-4">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#232618] border-b border-[#333725]/35 pb-2.5">
              <span>RITUALS &amp; SUSTAINABLE LIVING</span>
              <span>SECTION {activeSection} OF 5</span>
            </div>

            {/* Section Selector Tabs (Sections 1–5) */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {SECTIONS_META.map((sec) => {
                const isActive = sec.num === activeSection;
                return (
                  <button
                    key={sec.num}
                    type="button"
                    onClick={() => {
                      setSavedNotice("");
                      setErrorNotice("");
                      setActiveSection(sec.num);
                    }}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition cursor-pointer border ${
                      isActive
                        ? "bg-[#232618] text-[#F6EFE2] border-[#232618]"
                        : "bg-[#F6EFE2]/90 text-[#232618] border-[#333725]/35 hover:bg-[#EDE3D0]"
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#333725] font-semibold">
                {currentMeta.title}
              </p>
              <h2
                style={SERIF_FONT}
                className="text-2xl sm:text-[34px] text-[#232618] leading-[1.12] font-normal mt-0.5"
              >
                {currentMeta.title.split("–").slice(1).join("–").trim() || currentMeta.title}
              </h2>
            </div>

            {/* SECTION 1 */}
            {activeSection === 1 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q1-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
1. What are the three most meaningful learnings you are taking away from this workshop?
                  </label>
                  <textarea
                    id="q1-input"
                    rows={3}
                    value={answers.q1MeaningfulLearnings}
                    onChange={(e) =>
                      setAnswers({ ...answers, q1MeaningfulLearnings: e.target.value })
                    }
                    placeholder="Write your three key learnings..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q2-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
2. Has your perspective on food, nourishment or your daily lifestyle changed during these five days? If yes, how?
                  </label>
                  <textarea
                    id="q2-input"
                    rows={3}
                    value={answers.q2PerspectiveChanged}
                    onChange={(e) =>
                      setAnswers({ ...answers, q2PerspectiveChanged: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q3-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
3. Which learning or practice from this workshop would you most like to continue exploring?
                  </label>
                  <textarea
                    id="q3-input"
                    rows={3}
                    value={answers.q3ContinueExploring}
                    onChange={(e) =>
                      setAnswers({ ...answers, q3ContinueExploring: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 2 */}
            {activeSection === 2 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q4-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
4. Apart from food, what are the three things that contribute most to your overall nourishment and well-being?
                  </label>
                  <p className="text-[11px] text-[#333725] mb-2">
                    Examples: Rest, relationships, nature, meaningful work, creativity, spirituality.
                  </p>
                  <textarea
                    id="q4-input"
                    rows={4}
                    value={answers.q4BeyondFoodNourishment}
                    onChange={(e) =>
                      setAnswers({ ...answers, q4BeyondFoodNourishment: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q5-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
5. What is one aspect of your daily life that you feel needs more attention to support your overall well-being?
                  </label>
                  <textarea
                    id="q5-input"
                    rows={4}
                    value={answers.q5DailyLifeAttention}
                    onChange={(e) =>
                      setAnswers({ ...answers, q5DailyLifeAttention: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 3 */}
            {activeSection === 3 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q6-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
6. What are five food or lifestyle principles that you would like to follow in your personal Aahaar Vidhi?
                  </label>
                  <textarea
                    id="q6-input"
                    rows={3}
                    value={answers.q6PersonalPrinciples}
                    onChange={(e) =>
                      setAnswers({ ...answers, q6PersonalPrinciples: e.target.value })
                    }
                    placeholder="List five principles for your personal Aahaar Vidhi..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
7. What small daily ritual would you like to introduce or continue?
                  </p>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#232618] mb-1">
                        Morning ritual
                      </label>
                      <input
                        type="text"
                        value={answers.q7DailyRitual.morning}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            q7DailyRitual: {
                              ...answers.q7DailyRitual,
                              morning: e.target.value,
                            },
                          })
                        }
                        placeholder="Describe your morning ritual..."
                        className={SHORT_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#232618] mb-1">
                        Meal-time ritual
                      </label>
                      <input
                        type="text"
                        value={answers.q7DailyRitual.mealTime}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            q7DailyRitual: {
                              ...answers.q7DailyRitual,
                              mealTime: e.target.value,
                            },
                          })
                        }
                        placeholder="Describe your meal-time ritual..."
                        className={SHORT_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#232618] mb-1">
                        Evening ritual
                      </label>
                      <input
                        type="text"
                        value={answers.q7DailyRitual.evening}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            q7DailyRitual: {
                              ...answers.q7DailyRitual,
                              evening: e.target.value,
                            },
                          })
                        }
                        placeholder="Describe your evening ritual..."
                        className={SHORT_INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
8. What three small, realistic habits would you like to commit to over the next 30 days?
                  </p>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#232618] mb-1">
                        Habit 1
                      </label>
                      <input
                        type="text"
                        value={answers.q8ThirtyDayHabits.habit1}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            q8ThirtyDayHabits: {
                              ...answers.q8ThirtyDayHabits,
                              habit1: e.target.value,
                            },
                          })
                        }
                        placeholder="Enter Habit 1..."
                        className={SHORT_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#232618] mb-1">
                        Habit 2
                      </label>
                      <input
                        type="text"
                        value={answers.q8ThirtyDayHabits.habit2}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            q8ThirtyDayHabits: {
                              ...answers.q8ThirtyDayHabits,
                              habit2: e.target.value,
                            },
                          })
                        }
                        placeholder="Enter Habit 2..."
                        className={SHORT_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#232618] mb-1">
                        Habit 3
                      </label>
                      <input
                        type="text"
                        value={answers.q8ThirtyDayHabits.habit3}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            q8ThirtyDayHabits: {
                              ...answers.q8ThirtyDayHabits,
                              habit3: e.target.value,
                            },
                          })
                        }
                        placeholder="Enter Habit 3..."
                        className={SHORT_INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 4 */}
            {activeSection === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q9-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
9. What might make it difficult for you to maintain these habits, and how can you make them easier to follow?
                  </label>
                  <textarea
                    id="q9-input"
                    rows={3}
                    value={answers.q9HabitChallenges}
                    onChange={(e) =>
                      setAnswers({ ...answers, q9HabitChallenges: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q10-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
10. When you feel overwhelmed or disconnected from your routine, what will help you return to balance?
                  </label>
                  <textarea
                    id="q10-input"
                    rows={3}
                    value={answers.q10ReturnToBalance}
                    onChange={(e) =>
                      setAnswers({ ...answers, q10ReturnToBalance: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q11-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
11. Complete this sentence: &ldquo;Going forward, I choose to nourish myself by __________ .&rdquo;
                  </label>
                  <input
                    id="q11-input"
                    type="text"
                    value={answers.q11NourishSentence}
                    onChange={(e) =>
                      setAnswers({ ...answers, q11NourishSentence: e.target.value })
                    }
                    placeholder="Going forward, I choose to nourish myself by..."
                    className={SHORT_INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 5 */}
            {activeSection === 5 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q12-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
12. What is one thing you are grateful for from this five-day journey?
                  </label>
                  <textarea
                    id="q12-input"
                    rows={4}
                    value={answers.q12GratitudeJourney}
                    onChange={(e) =>
                      setAnswers({ ...answers, q12GratitudeJourney: e.target.value })
                    }
                    placeholder="Write what you are grateful for..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q13-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
13. Write a short message or promise to your future self about the kind of relationship you wish to maintain with food and yourself.
                  </label>
                  <textarea
                    id="q13-input"
                    rows={4}
                    value={answers.q13FutureSelfPromise}
                    onChange={(e) =>
                      setAnswers({ ...answers, q13FutureSelfPromise: e.target.value })
                    }
                    placeholder="Write your message or promise to your future self..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Save Status, Navigation & Action Button */}
          <div className="relative z-20 pt-4 mt-5 space-y-2">
            {errorNotice && (
              <p className="text-xs sm:text-sm font-medium text-[#7D3526] bg-[#F6EFE2] border border-[#B56B58] px-3.5 py-2 rounded-lg">
                {errorNotice}
              </p>
            )}
            {savedNotice && (
              <p className="text-xs sm:text-sm font-medium text-[#232618] bg-[#EDE3D0] border border-[#232618]/45 px-3.5 py-2 rounded-lg">
                {savedNotice}
              </p>
            )}

            <div className="flex items-center gap-3">
              {activeSection > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setSavedNotice("");
                    setErrorNotice("");
                    setActiveSection(activeSection - 1);
                  }}
                  className="px-4 py-2.5 bg-[#F6EFE2]/90 hover:bg-[#EDE3D0] text-[#232618] border border-[#333725]/45 text-xs sm:text-sm tracking-wider uppercase font-medium rounded-xl transition cursor-pointer"
                >
                  ← Prev
                </button>
              )}

              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-2.5 px-6 bg-[#232618] hover:bg-[#161810] text-[#F6EFE2] text-xs sm:text-sm tracking-wider uppercase font-medium rounded-xl shadow-md transition cursor-pointer disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : activeSection < 5
                  ? `Save & Continue to Section ${activeSection + 1} →`
                  : "Save Day 5 Reflections"}
              </button>
            </div>

            <div
              style={SERIF_FONT}
              className="pt-2 border-t border-[#333725]/30 flex items-center justify-center gap-3 text-sm text-[#232618]"
            >
              <span className="h-px w-12 bg-[#333725]/40" />
              <span>Day 5 • Section {activeSection} of 5</span>
              <span className="h-px w-12 bg-[#333725]/40" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}