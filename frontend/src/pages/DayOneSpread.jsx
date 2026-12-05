import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

const SERIF_FONT = { fontFamily: "'Cormorant Garamond', Georgia, serif" };
const SANS_FONT = { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };

const TEXTAREA_CLASS =
  "w-full min-h-[104px] px-4 py-3 bg-[#F6EFE2]/92 border border-[#3B5536]/45 rounded-lg text-[13px] sm:text-sm leading-relaxed text-[#232618] placeholder:text-[#7A7467] shadow-[inset_0_1px_3px_rgba(35,38,24,0.08)] transition duration-150 focus:outline-none focus:border-[#232618] focus:ring-2 focus:ring-[#333725]/25 focus:bg-[#F6EFE2] resize-y";

const OTHER_INPUT_CLASS =
  "mt-2 w-full px-3.5 py-2 bg-[#F6EFE2]/92 border border-[#3B5536]/45 rounded-lg text-xs sm:text-sm text-[#232618] placeholder:text-[#7A7467] focus:outline-none focus:border-[#232618] focus:ring-2 focus:ring-[#333725]/25";

const Q4_OPTIONS = [
  "Hunger or physical appetite",
  "Emotions (stress, sadness, happiness, etc.)",
  "Taste and cravings",
  "Social situations or company",
  "Work schedule or lack of time",
  "Habits or routine",
  "Availability and convenience of food",
  "Other",
];

const Q5_OPTIONS = [
  "Calm and relaxed",
  "Rushed or hurried",
  "Distracted (phone, TV, work, etc.)",
  "Stressed or anxious",
  "Tired or low in energy",
  "Grateful and content",
  "Eating while multitasking",
  "Other",
];

const Q7_OPTIONS = [
  "Balanced and comfortable appetite",
  "Sharp or intense hunger",
  "Diminished or slow hunger cues",
  "Variable or unpredictable digestive capacity",
  "Sense of heaviness or lethargy after eating",
  "Post-meal bloating or abdominal discomfort",
  "Feeling energized, nourished and content after meals",
  "Appetite returning shortly after eating",
  "Daily variations in digestive tendency",
];

const Q8_OPTIONS = [
  "Nature, quality and quantity of nourishment",
  "Meal timing and routine consistency",
  "Pace of consumption and mastication",
  "Emotional state and mental stress",
  "Sleep patterns and daily regimen",
  "Physical movement and exercise level",
  "Other",
];

const WHAT_IS_AAHAAR_PILLARS = [
  {
    icon: "leaf",
    title: "Everything you eat",
    subtitle: "Food, drinks, tastes, textures.",
  },
  {
    icon: "sun",
    title: "Everything you see",
    subtitle: "Colours, screens, nature, people.",
  },
  {
    icon: "ear",
    title: "Everything you hear",
    subtitle: "Words, music, conversations.",
  },
  {
    icon: "heart",
    title: "Everything you feel",
    subtitle: "Emotions, thoughts, reactions.",
  },
  {
    icon: "meditate",
    title: "Everything you absorb",
    subtitle: "Environment, atmosphere, energy.",
  },
];

const AGNI_EXPERIENCE_ITEMS = [
  "hunger rhythm",
  "digestive comfort",
  "appetite consistency",
  "energy after meals",
  "satisfaction",
  "meal recovery",
];

const SECTIONS_META = [
  { num: 1, label: "Section 1", title: "Section 1 – Understanding Aahaar" },
  { num: 2, label: "Section 2", title: "Section 2 – My Relationship with Food" },
  { num: 3, label: "Section 3", title: "Section 3 – Awareness of the State in Which We Eat" },
  { num: 4, label: "Section 4", title: "Section 4 – Understanding My Digestive Experience" },
  { num: 5, label: "Section 5", title: "Section 5 – Mindful Eating Practice" },
  { num: 6, label: "Section 6", title: "Section 6 – Gratitude & Takeaway" },
];

export default function DayOneSpread() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(1);
  const spreadTopRef = useRef(null);

  const [answers, setAnswers] = useState({
    q1: "",
    q2: "",
    q3: "",
    q4Factors: [],
    q4Other: "",
    q5State: [],
    q5Other: "",
    q6: "",
    q7Digestive: [],
    q8Factors: [],
    q8Other: "",
    q9: "",
    q10: "",
    q11: "",
  });

  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await api.get("/workbook/day/1");
        const sec1 = res.data?.sections?.["1"]?.answers || {};
        const sec2 = res.data?.sections?.["2"]?.answers || {};
        const sec3 = res.data?.sections?.["3"]?.answers || {};
        const sec4 = res.data?.sections?.["4"]?.answers || {};
        const sec5 = res.data?.sections?.["5"]?.answers || {};
        const sec6 = res.data?.sections?.["6"]?.answers || {};
        const flat = res.data?.answers || {};

        const merged = { ...flat, ...sec1, ...sec2, ...sec3, ...sec4, ...sec5, ...sec6 };

        setAnswers({
          q1: merged.q1 || "",
          q2: merged.q2 || "",
          q3: merged.q3 || "",
          q4Factors: Array.isArray(merged.q4Factors) ? merged.q4Factors : [],
          q4Other: merged.q4Other || "",
          q5State: Array.isArray(merged.q5State) ? merged.q5State : [],
          q5Other: merged.q5Other || "",
          q6: merged.q6 || "",
          q7Digestive: Array.isArray(merged.q7Digestive) ? merged.q7Digestive : [],
          q8Factors: Array.isArray(merged.q8Factors) ? merged.q8Factors : [],
          q8Other: merged.q8Other || "",
          q9: merged.q9 || "",
          q10: merged.q10 || "",
          q11: merged.q11 || "",
        });
      } catch (err) {
        console.error("Failed to load Day 1 responses", err);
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

  const handleDownloadDay1 = () => {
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

      const appendMultiChoiceAnswer = (lines, question, options, selectedList, otherText = "") => {
        lines.push(`\n  Q: ${question}`);
        lines.push("  Options:");
        options.forEach((opt) => {
          const isSelected = Array.isArray(selectedList) && selectedList.includes(opt);
          lines.push(`    ${isSelected ? "[x]" : "[ ]"} ${opt}`);
        });

        const selected = Array.isArray(selectedList) ? selectedList : [];
        if (selected.length > 0) {
          const formatted = selected
            .map((item) =>
              item === "Other" && otherText.trim() ? `Other (${otherText.trim()})` : item
            )
            .join(", ");
          lines.push(`  A: ${formatted}`);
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
        "AAHAAR VIDHI – DAY 1 (CONCEPT OF AAHAAR & AGNI AWARENESS)",
        "==============================================================================",
        "",
        "  -- Section 1 – Understanding Aahaar --",
      ];

      appendTextAnswer(
        lines,
        "1. What does Aahaar mean to you after today's session?",
        answers.q1
      );
      appendTextAnswer(
        lines,
        "2. Beyond the food we eat, what are some other things that nourish or influence your body, mind and overall well-being?",
        answers.q2
      );

      lines.push("\n  -- Section 2 – My Relationship with Food --");
      appendTextAnswer(
        lines,
        "3. Reflect on your usual relationship with food. How do you generally feel before, during and after eating?",
        answers.q3
      );
      appendMultiChoiceAnswer(
        lines,
        "4. What factors most often influence your eating habits or food choices? (Select all that apply)",
        Q4_OPTIONS,
        answers.q4Factors,
        answers.q4Other
      );

      lines.push("\n  -- Section 3 – Awareness of the State in Which We Eat --");
      appendMultiChoiceAnswer(
        lines,
        "5. Think about your usual mealtime experience. Which of the following best describes your state while eating? (Select all that apply)",
        Q5_OPTIONS,
        answers.q5State,
        answers.q5Other
      );
      appendTextAnswer(
        lines,
        "6. What is one thing you noticed about your eating habits today that you had not paid much attention to earlier?",
        answers.q6
      );

      lines.push("\n  -- Section 4 – Understanding My Digestive Experience --");
      appendMultiChoiceAnswer(
        lines,
        "7. Reflect on your usual digestive experience (Agni). Which of the following patterns do you observe? (Select all that apply)",
        Q7_OPTIONS,
        answers.q7Digestive
      );
      appendMultiChoiceAnswer(
        lines,
        "8. What key factors do you feel play the biggest role in shaping your digestive state? (Select all that apply)",
        Q8_OPTIONS,
        answers.q8Factors,
        answers.q8Other
      );

      lines.push("\n  -- Section 5 – Mindful Eating Practice --");
      appendTextAnswer(
        lines,
        "9. Did you try the mindful or silent meal practice today? If yes, what did you notice about your eating experience that you might usually miss?",
        answers.q9
      );

      lines.push("\n  -- Section 6 – Gratitude & Takeaway --");
      appendTextAnswer(
        lines,
        "10. Before or during one of your meals today, did you take a moment to express gratitude for the food? What did you feel grateful for?",
        answers.q10
      );
      appendTextAnswer(
        lines,
        "11. What is one small conscious change or intention you would like to carry into your meals tomorrow?",
        answers.q11
      );

      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "aahaar_vidhi_day_1_questions.txt");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setErrorNotice("Unable to download Day 1 questions.");
    } finally {
      setDownloading(false);
    }
  };

  const toggleCheckbox = (listKey, otherKey, option) => {
    setAnswers((prev) => {
      const currentList = Array.isArray(prev[listKey]) ? prev[listKey] : [];
      const exists = currentList.includes(option);
      const updated = exists
        ? currentList.filter((item) => item !== option)
        : [...currentList, option];
      return {
        ...prev,
        [listKey]: updated,
        ...(otherKey && option === "Other" && exists ? { [otherKey]: "" } : {}),
      };
    });
  };

  const getSectionPayload = (secNum) => {
    switch (secNum) {
      case 1:
        return { q1: answers.q1.trim(), q2: answers.q2.trim() };
      case 2:
        return {
          q3: answers.q3.trim(),
          q4Factors: answers.q4Factors,
          q4Other: answers.q4Other.trim(),
        };
      case 3:
        return {
          q5State: answers.q5State,
          q5Other: answers.q5Other.trim(),
          q6: answers.q6.trim(),
        };
      case 4:
        return {
          q7Digestive: answers.q7Digestive,
          q8Factors: answers.q8Factors,
          q8Other: answers.q8Other.trim(),
        };
      case 5:
        return { q9: answers.q9.trim() };
      case 6:
      default:
        return { q10: answers.q10.trim(), q11: answers.q11.trim() };
    }
  };

  const validateSection = (secNum) => {
    if (secNum === 1) {
      if (!answers.q1.trim() || !answers.q2.trim()) {
        return "Please complete both Question 1 and Question 2 before continuing.";
      }
    } else if (secNum === 2) {
      if (!answers.q3.trim()) {
        return "Please complete Question 3 before continuing.";
      }
      if (!answers.q4Factors.length) {
        return "Please select at least one option for Question 4 before continuing.";
      }
      if (answers.q4Factors.includes("Other") && !answers.q4Other.trim()) {
        return "Please specify your 'Other' factor for Question 4 before continuing.";
      }
    } else if (secNum === 3) {
      if (!answers.q5State.length) {
        return "Please select at least one option for Question 5 before continuing.";
      }
      if (answers.q5State.includes("Other") && !answers.q5Other.trim()) {
        return "Please specify your 'Other' mealtime state for Question 5 before continuing.";
      }
      if (!answers.q6.trim()) {
        return "Please complete Question 6 before continuing.";
      }
    } else if (secNum === 4) {
      if (!answers.q7Digestive.length) {
        return "Please select at least one option for Question 7 before continuing.";
      }
      if (!answers.q8Factors.length) {
        return "Please select at least one option for Question 8 before continuing.";
      }
      if (answers.q8Factors.includes("Other") && !answers.q8Other.trim()) {
        return "Please specify your 'Other' factor for Question 8 before continuing.";
      }
    } else if (secNum === 5) {
      if (!answers.q9.trim()) {
        return "Please complete Question 9 for the mindful eating practice before continuing.";
      }
    } else if (secNum === 6) {
      if (!answers.q10.trim() || !answers.q11.trim()) {
        return "Please complete both Question 10 and Question 11 before saving.";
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
        day: 1,
        section: meta.title,
        section_number: activeSection,
        answers: getSectionPayload(activeSection),
      });

      if (activeSection < 6) {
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

  const renderCheckboxGroup = (options, selectedList, listKey, otherKey = null, otherPlaceholder = "Please specify...") => (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((opt) => {
          const checked = selectedList.includes(opt);
          return (
            <label
              key={opt}
              className={`flex items-start gap-2.5 px-3 py-2 rounded-lg border text-xs leading-snug cursor-pointer select-none transition ${
                checked
                  ? "bg-[#232618] border-[#232618] text-[#F6EFE2] font-medium"
                  : "bg-[#F6EFE2]/90 border-[#333725]/35 text-[#232618] hover:border-[#232618]/65 hover:bg-[#EDE3D0]/80"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleCheckbox(listKey, otherKey, opt)}
                className="mt-0.5 accent-[#232618] cursor-pointer shrink-0"
              />
              <span>{opt}</span>
            </label>
          );
        })}
      </div>

      {otherKey && selectedList.includes("Other") && (
        <input
          type="text"
          value={answers[otherKey]}
          onChange={(e) => setAnswers({ ...answers, [otherKey]: e.target.value })}
          placeholder={otherPlaceholder}
          className={OTHER_INPUT_CLASS}
        />
      )}
    </div>
  );

  const renderAahaarPillarIcon = (icon) => {
    switch (icon) {
      case "leaf":
        return (
          <svg className="w-5 h-5 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
      case "sun":
        return (
          <svg className="w-5 h-5 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
          </svg>
        );
      case "ear":
        return (
          <svg className="w-5 h-5 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M8 10a4 4 0 118 0c0 3-2 4-2 7a2 2 0 01-4 0" />
            <path d="M10.5 10.5a1.5 1.5 0 013 0c0 1.2-1 1.8-1 3" />
          </svg>
        );
      case "heart":
        return (
          <svg className="w-5 h-5 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 20s-7-4.4-9.2-8.7C1.4 8.6 3.2 5.5 6.3 5.5c1.9 0 3.3 1 3.7 2.1.4-1.1 1.8-2.1 3.7-2.1 3.1 0 4.9 3.1 3.5 5.8C19 15.6 12 20 12 20z" />
          </svg>
        );
      case "meditate":
      default:
        return (
          <svg className="w-5 h-5 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="12" cy="6" r="2.2" />
            <path d="M7 18c1.5-3 3.2-5 5-5s3.5 2 5 5" />
            <path d="M5 19h14" />
          </svg>
        );
    }
  };

  const renderLeftPageContent = () => {
    switch (activeSection) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#2B331E] font-medium">
                WHAT IS
              </p>
              <h1
                style={SERIF_FONT}
                className="text-4xl sm:text-[52px] tracking-[0.06em] text-[#2B331E] font-normal leading-none mt-0.5"
              >
                AAHAAR?
              </h1>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="h-px w-24 bg-[#8A6D46]/70" />
                <svg
                  className="w-6 h-3 text-[#8A6D46]"
                  viewBox="0 0 36 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M2 8 Q18 2 34 8 Q18 14 2 8 Z" />
                  <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <p
                style={SERIF_FONT}
                className="mt-3 text-lg sm:text-[21px] leading-snug text-[#5C462E] font-semibold max-w-md"
              >
                Aahaar is more than food on a plate.
                <br />
                It is every experience that nourishes you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-1">
              <div
                style={SERIF_FONT}
                className="sm:col-span-7 space-y-0.5 text-sm sm:text-[15.5px] leading-relaxed text-[#232618]"
              >
                <p>It is not just what we eat,</p>
                <p>but what we see, hear, feel, think,</p>
                <p>and absorb through our senses every day.</p>
                <p className="pt-1.5">Everything leaves an impression.</p>
                <p>Everything we repeatedly take in,</p>
                <p>shapes our body, mind and being.</p>
              </div>

              <div
                style={{ textShadow: "none" }}
                className="sm:col-span-5 flex justify-center sm:-mt-4"
              >
                <div className="w-40 h-40 rounded-full border-2 border-[#7A6648]/55 ring-4 ring-[#DFD1B7]/60 bg-[#F6EFE2]/85 shadow-inner flex flex-col items-center justify-center text-center p-4">
                  <p
                    style={SERIF_FONT}
                    className="text-sm sm:text-[15px] leading-snug text-[#232618] font-medium"
                  >
                    Aahaar is that which
                    <br />
                    nourishes, sustains
                    <br />
                    and supports life.
                  </p>
                  <div className="mt-1.5 flex justify-center">
                    <svg
                      className="w-14 h-3.5 text-[#5C664A]"
                      viewBox="0 0 80 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <path d="M8 12 C28 11, 52 10, 72 8" />
                      <path d="M24 11 C20 6, 15 6, 16 10" />
                      <path d="M38 10 C34 5, 29 5, 30 9" />
                      <path d="M52 9 C48 4, 43 4, 44 8" />
                      <path d="M30 11 C34 15, 39 15, 38 11" />
                      <path d="M46 10 C50 14, 55 14, 54 10" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#2B331E] font-medium">
                WHAT IS
              </p>
              <h1
                style={SERIF_FONT}
                className="text-4xl sm:text-[52px] tracking-[0.06em] text-[#2B331E] font-normal leading-none mt-0.5"
              >
                AAHAAR?
              </h1>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="h-px w-28 bg-[#8A6D46]/70" />
                <svg
                  className="w-6 h-3 text-[#8A6D46]"
                  viewBox="0 0 36 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M2 8 Q18 2 34 8 Q18 14 2 8 Z" />
                  <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <p
                style={SERIF_FONT}
                className="mt-3 text-lg sm:text-[21px] leading-snug text-[#5C462E] font-medium max-w-md"
              >
                Aahaar is more than food on a plate.
                <br />
                It is every experience that becomes a part of you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-1">
              <div className="sm:col-span-7 divide-y divide-dashed divide-[#7A6648]/45">
                {WHAT_IS_AAHAAR_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="flex items-center gap-3 py-2">
                    <div className="w-8 h-8 shrink-0 flex items-center justify-center text-[#5C5343]">
                      {renderAahaarPillarIcon(pillar.icon)}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#232618] leading-tight">
                        {pillar.title}
                      </p>
                      <p className="text-[11px] text-[#4E3F2C] leading-snug">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sm:col-span-5 flex justify-center sm:-mt-3">
                <div className="w-40 h-40 rounded-full border-2 border-dashed border-[#7A6648]/55 ring-4 ring-[#F6EFE2]/55 bg-[#F6EFE2]/55 flex flex-col items-center justify-center text-center p-4">
                  <svg
                    className="w-6 h-5 text-[#6E644C] mb-1.5"
                    viewBox="0 0 36 26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  >
                    <path d="M18 3c-2 3-2 6 0 9 2-3 2-6 0-9z" />
                    <path d="M18 12c-4-1.5-7-.5-8 2 3 1.5 6 1 8-2zM18 12c4-1.5 7-.5 8 2-3 1.5-6 1-8-2z" />
                  </svg>
                  <p
                    style={SERIF_FONT}
                    className="text-sm sm:text-[15.5px] leading-snug text-[#161810] font-bold"
                  >
                    Aahaar is
                    <br />
                    what nourishes
                    <br />
                    your body, mind
                    <br />
                    and being.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#2B331E] font-medium">
                THE STATE IN WHICH
              </p>
              <h1
                style={SERIF_FONT}
                className="text-4xl sm:text-[52px] tracking-[0.06em] text-[#2B331E] font-normal leading-none mt-0.5"
              >
                WE EAT
              </h1>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="h-px w-24 bg-[#8A6D46]/70" />
                <svg
                  className="w-6 h-3 text-[#8A6D46]"
                  viewBox="0 0 36 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M2 8 Q18 2 34 8 Q18 14 2 8 Z" />
                  <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <p
                style={SERIF_FONT}
                className="mt-3 text-lg sm:text-[21px] leading-snug text-[#5C462E] font-medium max-w-md"
              >
                Food is received by the body,
                <br />
                but experienced by the mind.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-1">
              <div
                style={SERIF_FONT}
                className="sm:col-span-7 space-y-3 text-sm sm:text-[15.5px] leading-relaxed text-[#232618]"
              >
                <p>
                  The quality of our attention, emotions and surroundings influence how food is digested, assimilated and utilised.
                </p>
                <p>
                  Eating is not just a physical act.
                  <br />
                  It is a moment of connection with ourselves and life.
                </p>
              </div>

              <div className="sm:col-span-5 flex justify-center sm:-mt-2">
                <div className="w-40 h-40 rounded-full border-2 border-[#7A6648]/45 ring-4 ring-[#5E674F]/30 bg-[#5E674F]/90 shadow-md flex flex-col items-center justify-center text-center p-4 text-[#F6EFE2]">
                  <svg
                    className="w-6 h-5 text-[#EDE3D0] mb-1.5"
                    viewBox="0 0 36 26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  >
                    <path d="M18 3c-2 3-2 6 0 9 2-3 2-6 0-9z" />
                    <path d="M18 12c-4-1.5-7-.5-8 2 3 1.5 6 1 8-2zM18 12c4-1.5 7-.5 8 2-3 1.5-6 1-8-2z" />
                  </svg>
                  <p
                    style={SERIF_FONT}
                    className="text-sm sm:text-[15px] leading-snug font-medium"
                  >
                    When we eat
                    <br />
                    with awareness,
                    <br />
                    food becomes
                    <br />
                    nourishment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center gap-2.5">
                <span className="h-px w-10 bg-[#8A6D46]/65" />
                <span
                  style={SERIF_FONT}
                  className="w-9 h-9 rounded-full border border-[#7A6648]/55 bg-[#F6EFE2]/75 flex items-center justify-center text-lg text-[#2B331E] font-medium"
                >
                  4
                </span>
                <span className="h-px w-10 bg-[#8A6D46]/65" />
              </div>

              <h1
                style={SERIF_FONT}
                className="text-3xl sm:text-[42px] tracking-[0.03em] text-[#2B331E] font-normal leading-tight mt-1"
              >
                Understanding Agni
              </h1>

              <div className="flex items-center justify-center gap-2 my-1.5">
                <span className="h-px w-16 bg-[#8A6D46]/65" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
                <span className="h-px w-16 bg-[#8A6D46]/65" />
              </div>

              <p
                style={SERIF_FONT}
                className="italic text-base sm:text-lg leading-snug text-[#2C2217] font-medium max-w-sm mx-auto"
              >
                Digestion is not experienced
                <br />
                the same way every day,
                <br />
                by every person,
                <br />
                or in every condition.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start pt-2">
              <div className="sm:col-span-6 space-y-2">
                <p
                  style={SERIF_FONT}
                  className="text-sm sm:text-[16px] leading-snug text-[#232618] font-medium"
                >
                  Agni may be experienced
                  <br />
                  through:
                </p>
                <ul
                  style={SERIF_FONT}
                  className="space-y-1.5 text-xs sm:text-[14.5px] text-[#232618]"
                >
                  {AGNI_EXPERIENCE_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-[#7A6648] text-xs">❖</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-6 relative min-h-[195px] pt-2" />
            </div>

            <div className="pt-2 border-t border-[#7A6648]/30">
              <p
                style={SERIF_FONT}
                className="text-xs sm:text-[14px] italic text-[#4E3F2C] leading-relaxed"
              >
                Observe how meal timing, rest, stress, and pace subtly change how light or heavy you feel after eating.
              </p>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#2B331E] font-medium">
                THE STATE IN WHICH
              </p>
              <h1
                style={SERIF_FONT}
                className="text-4xl sm:text-[52px] tracking-[0.06em] text-[#2B331E] font-normal leading-none mt-0.5"
              >
                WE EAT
              </h1>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="h-px w-24 bg-[#8A6D46]/70" />
                <svg
                  className="w-6 h-3 text-[#8A6D46]"
                  viewBox="0 0 36 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M2 8 Q18 2 34 8 Q18 14 2 8 Z" />
                  <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <p
                style={SERIF_FONT}
                className="mt-3 italic text-lg sm:text-[21px] leading-snug text-[#8C4A27] font-medium max-w-md"
              >
                How we eat matters
                <br />
                as much as what we eat.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-1">
              <div
                style={SERIF_FONT}
                className="sm:col-span-7 space-y-3 text-sm sm:text-[15.5px] leading-relaxed text-[#232618]"
              >
                <p>
                  Our body receives the food,
                  <br />
                  but our mind decides
                  <br />
                  how it is used.
                </p>
                <p>
                  The state in which we eat
                  <br />
                  becomes the foundation
                  <br />
                  of our digestion, energy
                  <br />
                  and overall well-being.
                </p>
              </div>

              <div className="sm:col-span-5 flex justify-center sm:-mt-2">
                <div className="w-40 h-40 rounded-full border-2 border-[#7A6648]/45 ring-4 ring-[#5E674F]/30 bg-[#5E674F]/90 shadow-md flex flex-col items-center justify-center text-center p-4 text-[#F6EFE2]">
                  <svg
                    className="w-6 h-5 text-[#EDE3D0] mb-1.5"
                    viewBox="0 0 36 26"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  >
                    <path d="M18 3c-2 3-2 6 0 9 2-3 2-6 0-9z" />
                    <path d="M18 12c-4-1.5-7-.5-8 2 3 1.5 6 1 8-2zM18 12c4-1.5 7-.5 8 2-3 1.5-6 1-8-2z" />
                  </svg>
                  <p
                    style={SERIF_FONT}
                    className="text-sm sm:text-[15px] leading-snug font-medium"
                  >
                    Eat in awareness.
                    <br />
                    Live in alignment.
                    <br />
                    Nourish deeply.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 6:
      default:
        return (
          <div className="space-y-4">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#2B331E] font-medium">
                THE STATE IN WHICH
              </p>
              <h1
                style={SERIF_FONT}
                className="text-4xl sm:text-[52px] tracking-[0.06em] text-[#2B331E] font-normal leading-none mt-0.5"
              >
                WE EAT
              </h1>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="h-px w-24 bg-[#8A6D46]/70" />
                <svg
                  className="w-6 h-3 text-[#8A6D46]"
                  viewBox="0 0 36 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M2 8 Q18 2 34 8 Q18 14 2 8 Z" />
                  <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <p
                style={SERIF_FONT}
                className="mt-3 italic text-lg sm:text-[21px] leading-snug text-[#8C4A27] font-medium max-w-md"
              >
                The more aware we are,
                <br />
                the more grateful we become.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start pt-1">
              <div
                style={SERIF_FONT}
                className="sm:col-span-7 space-y-3 text-sm sm:text-[15.5px] leading-relaxed text-[#232618]"
              >
                <p>
                  Gratitude transforms the way we receive food.
                  <br />
                  It shifts our focus from what&apos;s missing
                  <br />
                  to what is present.
                </p>
                <p>
                  When we eat with gratitude,
                  <br />
                  we nourish not just the body,
                  <br />
                  but also the heart.
                </p>
              </div>

              <div className="sm:col-span-5 flex justify-center sm:mt-4">
                <div className="w-40 h-40 rounded-full border-2 border-dashed border-[#7A6648]/55 ring-4 ring-[#F6EFE2]/55 bg-[#F6EFE2]/55 flex flex-col items-center justify-center text-center p-3.5 text-[#232618]">
                  <svg
                    className="w-8 h-4 text-[#5C664A] mb-1"
                    viewBox="0 0 80 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M8 12 C28 11, 52 10, 72 8" />
                    <path d="M24 11 C20 6, 15 6, 16 10" />
                    <path d="M38 10 C34 5, 29 5, 30 9" />
                    <path d="M52 9 C48 4, 43 4, 44 8" />
                    <path d="M30 11 C34 15, 39 15, 38 11" />
                    <path d="M46 10 C50 14, 55 14, 54 10" />
                  </svg>
                  <p
                    style={SERIF_FONT}
                    className="text-[13px] sm:text-[14px] leading-snug font-normal"
                  >
                    Gratitude
                    <br />
                    turns food into
                    <br />
                    nourishment and
                    <br />
                    nourishment into
                    <br />
                    blessing.
                  </p>
                </div>
              </div>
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
        {/* LEFT PAGE: WARM CREAM ON SECTION 1 (MATCHING IMAGE), DARK BOTANICAL ON SECTIONS 2-6 */}
        <div
          style={{
            backgroundImage:
              activeSection === 1 || activeSection === 2 || activeSection === 3
                ? "radial-gradient(circle at top left, #F6EFE2 0%, #EDE3D0 58%, #DFD1B7 100%)"
                : "radial-gradient(ellipse at 60% 24%, #333725 0%, #232618 54%, #161810 100%)",
          }}
          className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 text-[#232618] overflow-hidden"
        >
          <img
            src="/images/day1-left-bg.png"
            alt=""
            aria-hidden="true"
            style={{ opacity: 1 }}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-[#161810]/35 via-[#232618]/15 to-transparent z-10" />

          <div
            style={{ textShadow: "0 1px 2px rgba(246, 239, 226, 0.85)" }}
            className="relative z-20 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#232618] font-medium border-b border-[#232618]/35 pb-2.5">
              <AahaarVidhiLogo className="h-5 sm:h-6 w-auto shrink-0" />
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <span className="truncate">DAY 1 • CONCEPT OF AAHAAR &amp; AGNI AWARENESS</span>

                {/* Download Button Beside Day 1 with Hover Print Message */}
                <div style={{ textShadow: "none" }} className="relative group/daydl shrink-0 hidden sm:block">
                  <button
                    type="button"
                    onClick={handleDownloadDay1}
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

        {/* RIGHT PAGE: #F6EFE2 -> #EDE3D0 -> #DFD1B7 GRADIENT + BACKGROUND IMAGE */}
        <form
          onSubmit={handleSaveSection}
          style={{
            backgroundImage:
              "radial-gradient(circle at top left, #F6EFE2 0%, #EDE3D0 58%, #DFD1B7 100%)",
          }}
          className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 text-[#232618] overflow-hidden"
        >
          <img
            src="/images/day1-right-bg.png"
            alt=""
            aria-hidden="true"
            style={{ opacity: 1 }}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
          />
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#232618]/20 to-transparent z-10" />

          <div className="relative z-20 space-y-4">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#232618] border-b border-[#333725]/35 pb-2.5">
              <span>AWARENESS IS THE FIRST INGREDIENT</span>
              <span>SECTION {activeSection} OF 6</span>
            </div>

            {/* Section Selector Tabs (Sections 1–6) */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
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
                {currentMeta.title.split("–")[1]?.trim() || currentMeta.title}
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
1. What does Aahaar mean to you after today&apos;s session?
                  </label>
                  <textarea
                    id="q1-input"
                    rows={4}
                    value={answers.q1}
                    onChange={(e) => setAnswers({ ...answers, q1: e.target.value })}
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q2-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
2. Beyond the food we eat, what are some other things that nourish or influence your body, mind and overall well-being?
                  </label>
                  <textarea
                    id="q2-input"
                    rows={4}
                    value={answers.q2}
                    onChange={(e) => setAnswers({ ...answers, q2: e.target.value })}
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
                    htmlFor="q3-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
3. Reflect on your usual relationship with food. How do you generally feel before, during and after eating?
                  </label>
                  <textarea
                    id="q3-input"
                    rows={4}
                    value={answers.q3}
                    onChange={(e) => setAnswers({ ...answers, q3: e.target.value })}
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
4. What factors most often influence your eating habits or food choices?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q4_OPTIONS,
                    answers.q4Factors,
                    "q4Factors",
                    "q4Other",
                    "Specify other factors influencing your eating habits..."
                  )}
                </div>
              </div>
            )}

            {/* SECTION 3 */}
            {activeSection === 3 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
5. Think about your usual mealtime experience. Which of the following best describes your state while eating?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q5_OPTIONS,
                    answers.q5State,
                    "q5State",
                    "q5Other",
                    "Specify another mealtime state..."
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q6-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
6. What is one thing you noticed about your eating habits today that you had not paid much attention to earlier?
                  </label>
                  <textarea
                    id="q6-input"
                    rows={4}
                    value={answers.q6}
                    onChange={(e) => setAnswers({ ...answers, q6: e.target.value })}
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 4 */}
            {activeSection === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
7. Reflect on your usual digestive experience (Agni). Which of the following patterns do you observe?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(Q7_OPTIONS, answers.q7Digestive, "q7Digestive")}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
8. What key factors do you feel play the biggest role in shaping your digestive state?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q8_OPTIONS,
                    answers.q8Factors,
                    "q8Factors",
                    "q8Other",
                    "Specify other factors shaping your digestive state..."
                  )}
                </div>
              </div>
            )}

            {/* SECTION 5 */}
            {activeSection === 5 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#EDE3D0]/90 border border-[#333725]/40">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#232618] font-semibold mb-1">
                    Practice for Today
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#232618]">
                    Try having at least one meal (or part of a meal) without screens or other distractions. Eat at a comfortable pace and pay attention to your hunger, taste, chewing and sense of satisfaction.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q9-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
9. Did you try the mindful or silent meal practice today? If yes, what did you notice about your eating experience that you might usually miss?
                  </label>
                  <textarea
                    id="q9-input"
                    rows={5}
                    value={answers.q9}
                    onChange={(e) => setAnswers({ ...answers, q9: e.target.value })}
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 6 */}
            {activeSection === 6 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q10-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
10. Before or during one of your meals today, did you take a moment to express gratitude for the food? What did you feel grateful for?
                  </label>
                  <textarea
                    id="q10-input"
                    rows={4}
                    value={answers.q10}
                    onChange={(e) => setAnswers({ ...answers, q10: e.target.value })}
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
11. What is one small conscious change or intention you would like to carry into your meals tomorrow?
                  </label>
                  <textarea
                    id="q11-input"
                    rows={4}
                    value={answers.q11}
                    onChange={(e) => setAnswers({ ...answers, q11: e.target.value })}
                    placeholder="Write your reflection here..."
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
                  : activeSection < 6
                  ? `Save & Continue to Section ${activeSection + 1} →`
                  : "Save Day 1 Reflections"}
              </button>
            </div>

            <div
              style={SERIF_FONT}
              className="pt-2 border-t border-[#333725]/30 flex items-center justify-center gap-3 text-sm text-[#232618]"
            >
              <span className="h-px w-12 bg-[#333725]/40" />
              <span>Day 1 • Section {activeSection} of 6</span>
              <span className="h-px w-12 bg-[#333725]/40" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}