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

const Q1_SIX_RASAS = [
  "Madhura – Sweet",
  "Amla – Sour",
  "Lavana – Salty",
  "Katu – Pungent",
  "Tikta – Bitter",
  "Kashaya – Astringent",
];

const SIX_TASTES_OPTIONS = [
  "Sweet",
  "Sour",
  "Salty",
  "Pungent",
  "Bitter",
  "Astringent",
];

const Q5_POST_MEAL_FEELING = [
  "Light and energetic",
  "Satisfied and nourished",
  "Calm and relaxed",
  "Heavy or sleepy",
  "Bloated or uncomfortable",
  "Refreshing and active",
  "No noticeable change",
  "Other",
];

const Q6_INFLUENCING_FACTORS = [
  "Time of the day",
  "Season or weather",
  "Hunger level",
  "Emotional state (stress, happiness, sadness, etc.)",
  "Physical activity or energy levels",
  "Previous meal",
  "Environment or company",
  "Other",
];

const Q7_SPICE_ACTIVITY = ["Yes", "No"];

const Q8_SENSORY_EXPERIENCES = [
  "Sweet",
  "Sour",
  "Salty",
  "Pungent",
  "Bitter",
  "Astringent",
  "Warmth",
  "Sharpness",
  "Freshness",
  "Grounding",
  "Stimulation",
];

const Q12_CONFIDENCE_SCALE = [
  { value: 1, label: "1 – Not confident" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5 – Very confident" },
];

const SECTIONS_META = [
  { num: 1, label: "Section 1", title: "Section 1 – Understanding the Six Rasas" },
  { num: 2, label: "Section 2", title: "Section 2 – Understanding My Food & Body" },
  { num: 3, label: "Section 3", title: "Section 3 – Practical Activity – Creating Balance Through Taste" },
  { num: 4, label: "Section 4", title: "Section 4 – Reflection & Application" },
];

const SEC1_EXPLORE_ITEMS = [
  {
    key: "meaning",
    lines: ["What Rasa", "means and why", "it matters"],
    circleBg: "#6F7C63",
    icon: "bowl",
  },
  {
    key: "six",
    lines: ["The 6 Rasas", "and their", "qualities"],
    circleBg: "#B6643E",
    icon: "circles",
  },
  {
    key: "wellbeing",
    lines: ["How Rasa", "influences", "our well-being"],
    circleBg: "#8B9784",
    icon: "leafBowl",
  },
  {
    key: "balance",
    lines: ["Building", "balanced meals", "with Rasas"],
    circleBg: "#C79658",
    icon: "scales",
  },
  {
    key: "listening",
    lines: ["Listening to", "my body's", "Rasa needs"],
    circleBg: "#82919C",
    icon: "person",
  },
];

const SEC2_SIX_RASAS = [
  {
    key: "sweet",
    title: "SWEET",
    color: "#8C4A27",
    circleBg: "#C5D0B4",
    icon: "sweet",
    lines: ["Nourishes, builds,", "strengthens, brings", "stability."],
  },
  {
    key: "sour",
    title: "SOUR",
    color: "#B57329",
    circleBg: "#F3D399",
    icon: "sour",
    lines: ["Stimulates digestion,", "increases absorption,", "awakens appetite."],
  },
  {
    key: "salty",
    title: "SALTY",
    color: "#9A5833",
    circleBg: "#E6C7BA",
    icon: "salty",
    lines: ["Softens, retains water,", "supports digestion,", "enhances taste."],
  },
  {
    key: "pungent",
    title: "PUNGENT",
    color: "#A84332",
    circleBg: "#EBC3B4",
    icon: "pungent",
    lines: ["Increases circulation,", "reduces congestion,", "brings clarity."],
  },
  {
    key: "bitter",
    title: "BITTER",
    color: "#4E6649",
    circleBg: "#C9D6C5",
    icon: "bitter",
    lines: ["Purifies, reduces heat,", "supports detox,", "brings lightness."],
  },
  {
    key: "astringent",
    title: "ASTRINGENT",
    color: "#6E563E",
    circleBg: "#E3D3C2",
    icon: "astringent",
    lines: ["Dries excess, tones tissues,", "supports healing,", "brings balance."],
  },
];

const SEC3_SPICE_ROWS = [
  {
    ingredient: "Cumin (Jeera)",
    rasa: "Pungent",
    role: "Stimulating, aids digestion",
  },
  {
    ingredient: "Coriander (Dhania)",
    rasa: "Sweet, Pungent",
    role: "Cooling, grounding",
  },
  {
    ingredient: "Black Pepper",
    rasa: "Pungent",
    role: "Ignites appetite, clears",
  },
  {
    ingredient: "Rock Salt (Sendha Namak)",
    rasa: "Salty",
    role: "Enhances, softens, balances",
  },
  {
    ingredient: "Dry Mango (Amchur)",
    rasa: "Sour",
    role: "Awakens taste, uplifts",
  },
  {
    ingredient: "Fenugreek (Methi)",
    rasa: "Bitter",
    role: "Detoxifying, balances sugar",
  },
  {
    ingredient: "Fennel (Saunf)",
    rasa: "Sweet",
    role: "Cooling, soothes, rounds off",
  },
];

const SEC3_PRACTICE_STEPS = [
  "1. Smell each spice. Notice its aroma.",
  "2. Taste a tiny pinch. Observe the Rasa.",
  "3. Combine slowly and mindfully.",
  "4. Taste your blend. Adjust with intention.",
  "5. Notice how it feels in your body.",
];

const SEC3_TIPS = [
  "Start with small amounts.",
  "Add one spice at a time.",
  "Balance, don't overpower.",
  "Let your intuition guide you.",
  "There is no right or wrong.",
];

const SEC4_LEARNED_ITEMS = [
  {
    key: "rasas",
    title: "RASAS",
    color: "#5C6B4E",
    circleBg: "#D2DBBE",
    icon: "tongue",
    lines: ["Affect body,", "mind and emotions."],
  },
  {
    key: "awareness",
    title: "AWARENESS",
    color: "#A86332",
    circleBg: "#F3D6B3",
    icon: "eye",
    lines: ["Helps me notice", "patterns and needs."],
  },
  {
    key: "context",
    title: "CONTEXT",
    color: "#8C6844",
    circleBg: "#E6D2BC",
    icon: "pin",
    lines: ["Changes the way", "I experience food."],
  },
  {
    key: "response",
    title: "RESPONSE",
    color: "#5C6658",
    circleBg: "#DCE0D8",
    icon: "heartPerson",
    lines: ["My body shares", "its signals."],
  },
  {
    key: "adaptation",
    title: "ADAPTATION",
    color: "#9E7435",
    circleBg: "#F3E1B6",
    icon: "scales",
    lines: ["I can choose with", "intelligence."],
  },
  {
    key: "balance",
    title: "BALANCE",
    color: "#A85644",
    circleBg: "#F0CBC2",
    icon: "lotus",
    lines: ["Feeds me at every", "level."],
  },
];

export default function DayThreeSpread() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(1);
  const spreadTopRef = useRef(null);

  const [answers, setAnswers] = useState({
    q1SixRasas: [],
    q2EnjoyMost: [],
    q3AvoidOrLess: [],
    q4MealToday: "",
    q5PostMealFeeling: [],
    q5Other: "",
    q6InfluencingFactors: [],
    q6Other: "",
    q7SpiceBlendActivity: "",
    q8SensoryExperiences: [],
    q9CombiningSpices: "",
    q10RasaInsight: "",
    q11SmallChange: "",
    q12Confidence: null,
  });

  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await api.get("/workbook/day/3");
        const sec1 = res.data?.sections?.["1"]?.answers || {};
        const sec2 = res.data?.sections?.["2"]?.answers || {};
        const sec3 = res.data?.sections?.["3"]?.answers || {};
        const sec4 = res.data?.sections?.["4"]?.answers || {};
        const flat = res.data?.answers || {};

        const merged = { ...flat, ...sec1, ...sec2, ...sec3, ...sec4 };

        setAnswers({
          q1SixRasas: Array.isArray(merged.q1SixRasas) ? merged.q1SixRasas : [],
          q2EnjoyMost: Array.isArray(merged.q2EnjoyMost) ? merged.q2EnjoyMost : [],
          q3AvoidOrLess: Array.isArray(merged.q3AvoidOrLess) ? merged.q3AvoidOrLess : [],
          q4MealToday: merged.q4MealToday || "",
          q5PostMealFeeling: Array.isArray(merged.q5PostMealFeeling)
            ? merged.q5PostMealFeeling
            : [],
          q5Other: merged.q5Other || "",
          q6InfluencingFactors: Array.isArray(merged.q6InfluencingFactors)
            ? merged.q6InfluencingFactors
            : [],
          q6Other: merged.q6Other || "",
          q7SpiceBlendActivity: merged.q7SpiceBlendActivity || "",
          q8SensoryExperiences: Array.isArray(merged.q8SensoryExperiences)
            ? merged.q8SensoryExperiences
            : [],
          q9CombiningSpices: merged.q9CombiningSpices || "",
          q10RasaInsight: merged.q10RasaInsight || "",
          q11SmallChange: merged.q11SmallChange || "",
          q12Confidence:
            typeof merged.q12Confidence === "number" ? merged.q12Confidence : null,
        });
      } catch (err) {
        console.error("Failed to load Day 3 responses", err);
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

  const handleDownloadDay3 = () => {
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

      const appendChoiceAnswer = (lines, question, options, selectedValue) => {
        lines.push(`\n  Q: ${question}`);
        lines.push("  Options:");
        options.forEach((opt) => {
          const isSelected = selectedValue === opt;
          lines.push(`    ${isSelected ? "[x]" : "[ ]"} ${opt}`);
        });

        if (selectedValue) {
          lines.push(`  A: ${selectedValue}`);
        } else {
          lines.push("  A:");
          lines.push("");
          lines.push("");
          lines.push("");
          lines.push("");
        }
      };

      const appendMultiChoiceAnswer = (
        lines,
        question,
        options,
        selectedList,
        otherText = ""
      ) => {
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
        "AAHAAR VIDHI – DAY 3 (THE LANGUAGE OF RASA – UNDERSTANDING TASTE & CREATING BALANCE)",
        "==============================================================================",
        "",
        "  -- Section 1 – Understanding the Six Rasas --",
      ];

      appendMultiChoiceAnswer(
        lines,
        "1. Can you identify the six Rasas discussed today? (Select all that apply)",
        Q1_SIX_RASAS,
        answers.q1SixRasas
      );
      appendMultiChoiceAnswer(
        lines,
        "2. Which tastes do you naturally enjoy the most? (Select all that apply)",
        SIX_TASTES_OPTIONS,
        answers.q2EnjoyMost
      );
      appendMultiChoiceAnswer(
        lines,
        "3. Which tastes do you tend to avoid or consume less frequently? (Select all that apply)",
        SIX_TASTES_OPTIONS,
        answers.q3AvoidOrLess
      );

      lines.push("\n  -- Section 2 – Understanding My Food & Body --");
      appendTextAnswer(
        lines,
        "4. Think of one meal you had today. What did you eat?",
        answers.q4MealToday
      );
      appendMultiChoiceAnswer(
        lines,
        "5. How did you feel after eating this meal? (Select all that apply)",
        Q5_POST_MEAL_FEELING,
        answers.q5PostMealFeeling,
        answers.q5Other
      );
      appendMultiChoiceAnswer(
        lines,
        "6. What factors might have influenced your food experience? (Select all that apply)",
        Q6_INFLUENCING_FACTORS,
        answers.q6InfluencingFactors,
        answers.q6Other
      );

      lines.push("\n  -- Section 3 – Practical Activity – Creating Balance Through Taste --");
      appendChoiceAnswer(
        lines,
        "7. Did you participate in creating or tasting the Rasa-balancing spice blend (Masala activity)?",
        Q7_SPICE_ACTIVITY,
        answers.q7SpiceBlendActivity
      );
      appendMultiChoiceAnswer(
        lines,
        "8. Which tastes or sensory experiences did you notice in your spice blend? (Select all that apply)",
        Q8_SENSORY_EXPERIENCES,
        answers.q8SensoryExperiences
      );
      appendTextAnswer(
        lines,
        "9. What did you notice when combining different spices? (Aroma, taste, intensity or overall experience)",
        answers.q9CombiningSpices
      );

      lines.push("\n  -- Section 4 – Reflection & Application --");
      appendTextAnswer(
        lines,
        "10. What is one important insight you gained today about how the six Rasas influence your food choices and overall experience?",
        answers.q10RasaInsight
      );
      appendTextAnswer(
        lines,
        "11. What is one small change you would like to make in your everyday eating habits after today's session?",
        answers.q11SmallChange
      );

      const scaleLabels = Q12_CONFIDENCE_SCALE.map((item) => item.label);
      const selectedScaleLabel = answers.q12Confidence
        ? Q12_CONFIDENCE_SCALE.find((item) => item.value === answers.q12Confidence)?.label ||
          String(answers.q12Confidence)
        : "";
      appendChoiceAnswer(
        lines,
        "12. After today's session, how confident do you feel about identifying the six Rasas and applying the concept of taste balance in everyday cooking?",
        scaleLabels,
        selectedScaleLabel
      );

      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "aahaar_vidhi_day_3_questions.txt");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setErrorNotice("Unable to download Day 3 questions.");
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
        return {
          q1SixRasas: answers.q1SixRasas,
          q2EnjoyMost: answers.q2EnjoyMost,
          q3AvoidOrLess: answers.q3AvoidOrLess,
        };
      case 2:
        return {
          q4MealToday: answers.q4MealToday.trim(),
          q5PostMealFeeling: answers.q5PostMealFeeling,
          q5Other: answers.q5Other.trim(),
          q6InfluencingFactors: answers.q6InfluencingFactors,
          q6Other: answers.q6Other.trim(),
        };
      case 3:
        return {
          q7SpiceBlendActivity: answers.q7SpiceBlendActivity,
          q8SensoryExperiences: answers.q8SensoryExperiences,
          q9CombiningSpices: answers.q9CombiningSpices.trim(),
        };
      case 4:
      default:
        return {
          q10RasaInsight: answers.q10RasaInsight.trim(),
          q11SmallChange: answers.q11SmallChange.trim(),
          q12Confidence: answers.q12Confidence,
        };
    }
  };

  const validateSection = (secNum) => {
    if (secNum === 1) {
      if (!answers.q1SixRasas.length) {
        return "Please select at least one option for Question 1 before continuing.";
      }
      if (!answers.q2EnjoyMost.length) {
        return "Please select at least one taste for Question 2 before continuing.";
      }
      if (!answers.q3AvoidOrLess.length) {
        return "Please select at least one option for Question 3 before continuing.";
      }
    } else if (secNum === 2) {
      if (!answers.q4MealToday.trim()) {
        return "Please describe what you ate in Question 4 before continuing.";
      }
      if (!answers.q5PostMealFeeling.length) {
        return "Please select at least one post-meal feeling for Question 5 before continuing.";
      }
      if (answers.q5PostMealFeeling.includes("Other") && !answers.q5Other.trim()) {
        return "Please specify your 'Other' feeling for Question 5 before continuing.";
      }
      if (!answers.q6InfluencingFactors.length) {
        return "Please select at least one influencing factor for Question 6 before continuing.";
      }
      if (answers.q6InfluencingFactors.includes("Other") && !answers.q6Other.trim()) {
        return "Please specify your 'Other' factor for Question 6 before continuing.";
      }
    } else if (secNum === 3) {
      if (!answers.q7SpiceBlendActivity) {
        return "Please answer Question 7 before continuing.";
      }
      if (!answers.q8SensoryExperiences.length) {
        return "Please select at least one taste or sensory experience for Question 8 before continuing.";
      }
      if (!answers.q9CombiningSpices.trim()) {
        return "Please share what you noticed when combining spices in Question 9 before continuing.";
      }
    } else if (secNum === 4) {
      if (!answers.q10RasaInsight.trim() || !answers.q11SmallChange.trim()) {
        return "Please complete both Question 10 and Question 11 before saving.";
      }
      if (!answers.q12Confidence) {
        return "Please choose a rating from 1 to 5 for Question 12 before saving.";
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
        day: 3,
        section: meta.title,
        section_number: activeSection,
        answers: getSectionPayload(activeSection),
      });

      if (activeSection < 4) {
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

  const renderCheckboxGroup = (
    options,
    selectedList,
    listKey,
    otherKey = null,
    otherPlaceholder = "Please specify..."
  ) => (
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

  const renderExploreIcon = (icon) => {
    switch (icon) {
      case "bowl":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 13h14a7 7 0 01-14 0z" />
            <path d="M9 9.5c0-1.5 1-2.5 1-4M14 9.5c0-1.5 1-2.5 1-4" />
          </svg>
        );
      case "circles":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="8.5" r="2.5" />
            <circle cx="8.5" cy="14.5" r="2.5" />
            <circle cx="15.5" cy="14.5" r="2.5" />
          </svg>
        );
      case "leafBowl":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 14h14a7 7 0 01-14 0z" />
            <path d="M12 11c0-3 2.5-5 5-5-1 3-3 5-5 5z" />
          </svg>
        );
      case "scales":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M7 19h10M6 9h12" />
            <path d="M6 9l-2 5h4l-2-5zM18 9l-2 5h4l-2-5z" />
          </svg>
        );
      case "person":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="8" r="3" />
            <path d="M6 19c0-3 2.7-5 6-5s6 2 6 5" />
          </svg>
        );
    }
  };

  const renderRasaIcon = (icon) => {
    switch (icon) {
      case "sweet":
        return (
          <svg className="w-4 h-4 text-[#3F5635]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 19v-8" />
            <path d="M12 13c-3.5 0-6-2-6-5 3.5 0 6 2 6 5z" />
            <path d="M12 11c0-2.5 1.5-4.5 3.5-5" />
          </svg>
        );
      case "sour":
        return (
          <svg className="w-4 h-4 text-[#9A5833]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="7.5" />
            <path d="M12 4.5v15M4.5 12h15M6.7 6.7l10.6 10.6" />
          </svg>
        );
      case "salty":
        return (
          <svg className="w-4 h-4 text-[#7D3526]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 17h14l-2-5H7l-2 5z" />
            <path d="M8 12l2-3 2 2 2-3 2 4" />
          </svg>
        );
      case "pungent":
        return (
          <svg className="w-4 h-4 text-[#9E2A2B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M18 6c-2 0-4 2-6 5-2 3-5 5-7 5 1 2 4 3 7 1.5 3-1.5 5.5-5.5 6-11.5z" />
          </svg>
        );
      case "bitter":
        return (
          <svg className="w-4 h-4 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 19v-7" />
            <path d="M12 14c-3 0-5-2-5-4.5 3 0 5 2 5 4.5z" />
            <path d="M12 12c3 0 5-2 5-4.5-3 0-5 2-5 4.5z" />
          </svg>
        );
      case "astringent":
      default:
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M7 11h10c0 4.5-2.2 7.5-5 7.5S7 15.5 7 11z" />
            <path d="M6 11h12M12 6v5" />
          </svg>
        );
    }
  };

  const renderLearnedIcon = (icon) => {
    switch (icon) {
      case "tongue":
        return (
          <svg className="w-4 h-4 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 10h12" />
            <path d="M8 10v5a4 4 0 008 0v-5" />
            <path d="M12 10v4" />
          </svg>
        );
      case "eye":
        return (
          <svg className="w-4 h-4 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 12s3.5-5 9-5 9 5 9 5-3.5 5-9 5-9-5-9-5z" />
            <circle cx="12" cy="12" r="2.2" />
          </svg>
        );
      case "pin":
        return (
          <svg className="w-4 h-4 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 20s6-5.5 6-10.5a6 6 0 10-12 0C6 14.5 12 20 12 20z" />
            <circle cx="12" cy="9.5" r="2" />
          </svg>
        );
      case "heartPerson":
        return (
          <svg className="w-4 h-4 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="7.5" r="2.5" />
            <path d="M6.5 19c0-2.8 2.4-4.5 5.5-4.5s5.5 1.7 5.5 4.5" />
            <path d="M12 14.5c-1.5-1.2-3.5-.5-3.5 1.2 0 1.4 3.5 3.3 3.5 3.3s3.5-1.9 3.5-3.3c0-1.7-2-2.4-3.5-1.2z" />
          </svg>
        );
      case "scales":
        return (
          <svg className="w-4 h-4 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M7 19h10M6 9h12" />
            <path d="M6 9l-2 5h4l-2-5zM18 9l-2 5h4l-2-5z" />
          </svg>
        );
      case "lotus":
      default:
        return (
          <svg className="w-4 h-4 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 6c-2 2.8-2 6 0 9 2-3 2-6.2 0-9z" />
            <path d="M12 15c-3.5-1.2-6-.3-7 1.8 2.6 1.2 5 .8 7-1.8zM12 15c3.5-1.2 6-.3 7 1.8-2.6 1.2-5 .8-7-1.8z" />
          </svg>
        );
    }
  };

  const renderLeftPageContent = () => {
    switch (activeSection) {
      case 1:
        return (
          <div className="space-y-2.5 text-center sm:pl-28">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 3
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[32px] text-[#232618] font-normal leading-[1.06]"
            >
              The Language
              <br />
              of Rasa
            </h1>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-sm sm:text-base leading-snug text-[#8C4A27] font-semibold"
            >
              Understanding Taste.
              <br />
              Creating Balance.
            </p>

            <div
              style={SERIF_FONT}
              className="space-y-1.5 text-[11px] sm:text-xs leading-snug text-[#232618]"
            >
              <p>
                In Ayurveda, taste is more than flavour—
                <br />
                it is information.
              </p>
              <p>
                Each Rasa carries a unique energy
                <br />
                that influences our body, mind and emotions.
              </p>
              <p>
                When we understand Rasa,
                <br />
                we learn to build meals
                <br />
                that nourish, satisfy and bring balance.
              </p>
            </div>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/75 px-2.5 py-2">
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#232618] font-semibold mb-2">
                ON DAY 3, WE WILL EXPLORE
              </p>

              <div className="grid grid-cols-5 gap-1 text-center">
                {SEC1_EXPLORE_ITEMS.map((item) => (
                  <div key={item.key} className="flex flex-col items-center">
                    <div
                      style={{ backgroundColor: item.circleBg }}
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-2xs mb-1"
                    >
                      {renderExploreIcon(item.icon)}
                    </div>
                    <p
                      style={SERIF_FONT}
                      className="text-[9.5px] leading-[1.12] text-[#232618] font-medium"
                    >
                      {item.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5">
              <p
                style={SERIF_FONT}
                className="italic text-[11px] sm:text-xs leading-snug"
              >
                Rasa is the bridge between food and well-being.
                <br />
                Awareness turns every meal into medicine.
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-2 text-center sm:pl-28">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 3
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[32px] text-[#232618] font-normal leading-[1.06]"
            >
              How Rasas Affect Me
            </h1>

            <p className="text-[9.5px] tracking-[0.2em] uppercase text-[#5C462E] font-semibold">
              TASTE INFLUENCES MY BODY, MIND AND EMOTIONS.
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[11px] sm:text-xs leading-snug text-[#232618]"
            >
              Every time I eat, the Rasas in my food create a response
              <br />
              in my body, mind and emotions.
              <br />
              When I am aware, I can choose what I need,
              <br />
              not just what I crave.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/75 px-2.5 py-2">
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#232618] font-semibold mb-1.5">
                THE 6 RASAS
              </p>

              <div className="grid grid-cols-3 gap-x-2 gap-y-2 text-center">
                {SEC2_SIX_RASAS.map((rasa) => (
                  <div key={rasa.key} className="flex flex-col items-center">
                    <div
                      style={{ backgroundColor: rasa.circleBg }}
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-2xs mb-0.5"
                    >
                      {renderRasaIcon(rasa.icon)}
                    </div>
                    <p
                      style={{ color: rasa.color }}
                      className="text-[9px] tracking-[0.14em] uppercase font-bold leading-tight"
                    >
                      {rasa.title}
                    </p>
                    <p
                      style={SERIF_FONT}
                      className="text-[9.5px] leading-[1.12] text-[#232618] mt-0.5"
                    >
                      {rasa.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#EAE0CC]/90 border border-[#8A6D46]/35 px-2.5 py-1.5 text-left flex items-center justify-between gap-2">
              <div>
                <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#5C462E] font-bold">
                  AYURVEDIC WISDOM
                </p>
                <p
                  style={SERIF_FONT}
                  className="text-[10.5px] sm:text-xs leading-snug text-[#232618]"
                >
                  Rasas are not &lsquo;good&rsquo; or &lsquo;bad&rsquo;.
                  <br />
                  Each Rasa has a purpose.
                  <br />
                  Balance happens when I include variety with awareness.
                </p>
              </div>
              <svg
                className="w-7 h-7 text-[#8A6D46] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <path d="M12 4v16M7 20h10M5 8h14" />
                <path d="M5 8l-2 5h4l-2-5zM19 8l-2 5h4l-2-5z" />
              </svg>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-2 text-center sm:pl-28">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 3
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-xl sm:text-[28px] text-[#232618] font-normal leading-[1.06]"
            >
              Creating Balance
              <br />
              Through Taste
            </h1>

            <p className="text-[9px] tracking-[0.2em] uppercase text-[#5C462E] font-semibold">
              THE MASALA EXPERIENCE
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
              A balanced meal is not accidental.
              <br />
              It is composed with awareness.
              <br />
              Today we explore how different Rasas come together
              <br />
              through simple spices to create harmony in our body,
              <br />
              mind and emotions.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 text-left">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold">
                  TODAY&apos;S PRACTICAL
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <p
                style={SERIF_FONT}
                className="text-[11px] sm:text-xs text-center text-[#232618] leading-tight mb-1.5"
              >
                Create your own simple Rasa balancing
                <br />
                masala blend using the spices below.
              </p>

              <div className="grid grid-cols-12 gap-1 text-[8px] tracking-wider uppercase font-bold text-[#5C462E] border-b border-[#8A6D46]/30 pb-1">
                <span className="col-span-5">INGREDIENT</span>
                <span className="col-span-3 text-center">DOMINANT RASA</span>
                <span className="col-span-4 text-right">ROLE IN BALANCE</span>
              </div>

              <div className="divide-y divide-[#8A6D46]/20">
                {SEC3_SPICE_ROWS.map((row) => (
                  <div
                    key={row.ingredient}
                    style={SERIF_FONT}
                    className="grid grid-cols-12 gap-1 py-0.5 text-[10px] leading-tight text-[#232618] items-center"
                  >
                    <span className="col-span-5 font-semibold">{row.ingredient}</span>
                    <span className="col-span-3 text-center italic text-[#4E3F2C]">
                      {row.rasa}
                    </span>
                    <span className="col-span-4 text-right">{row.role}</span>
                  </div>
                ))}
              </div>

              <p
                style={SERIF_FONT}
                className="text-[9.5px] italic text-center text-[#3B3428] mt-1.5 pt-1 border-t border-[#8A6D46]/25 leading-tight"
              >
                You may add or skip any ingredient intuitively.
                <br />
                Trust your senses. This is your creation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-left">
              <div className="rounded-lg border border-[#8A6D46]/40 bg-[#F6EFE2]/75 p-2">
                <p className="text-[8.5px] tracking-[0.16em] uppercase font-bold text-[#232618] text-center mb-1">
                  HOW TO PRACTICE
                </p>
                <ul
                  style={SERIF_FONT}
                  className="space-y-0.5 text-[9.5px] leading-tight text-[#232618]"
                >
                  {SEC3_PRACTICE_STEPS.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#8A6D46]/40 bg-[#F6EFE2]/75 p-2">
                <p className="text-[8.5px] tracking-[0.16em] uppercase font-bold text-[#232618] text-center mb-1">
                  TIPS
                </p>
                <ul
                  style={SERIF_FONT}
                  className="space-y-0.5 text-[9.5px] leading-tight text-[#232618]"
                >
                  {SEC3_TIPS.map((tip) => (
                    <li key={tip} className="flex items-start gap-1">
                      <span className="text-[#8A6D46] text-[8px] mt-0.5">◆</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5">
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug"
              >
                Each spice has a voice.
                <br />
                When they listen to each other,
                <br />
                the dish becomes medicine.
              </p>
            </div>
          </div>
        );

      case 4:
      default:
        return (
          <div className="space-y-2.5 text-center sm:pl-28">
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="italic text-xl sm:text-2xl text-[#232618] font-medium"
              >
                Day 3
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[32px] text-[#232618] font-normal leading-[1.06]"
            >
              Bringing It All Together
            </h1>

            <p className="text-[9px] tracking-[0.18em] uppercase text-[#5C462E] font-semibold">
              AWARENESS • CONTEXT • CHOICE • BALANCE
            </p>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-[11px] sm:text-xs leading-snug text-[#232618]"
            >
              Rasas are not just tastes.
              <br />
              They are experiences that inform my body, mind and life.
              <br />
              When I observe with awareness,
              <br />
              I can choose with intelligence and eat with balance.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/75 px-2.5 py-2">
              <div className="flex items-center justify-center gap-1.5 mb-2">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[9px] tracking-[0.18em] uppercase text-[#232618] font-bold">
                  WHAT I LEARNED TODAY
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <div className="grid grid-cols-3 gap-x-2 gap-y-2.5 text-center">
                {SEC4_LEARNED_ITEMS.map((item) => (
                  <div key={item.key} className="flex flex-col items-center">
                    <div
                      style={{ backgroundColor: item.circleBg }}
                      className="w-9 h-9 rounded-full flex items-center justify-center shadow-2xs mb-1"
                    >
                      {renderLearnedIcon(item.icon)}
                    </div>
                    <p
                      style={{ color: item.color }}
                      className="text-[9px] tracking-[0.14em] uppercase font-bold leading-tight"
                    >
                      {item.title}
                    </p>
                    <p
                      style={SERIF_FONT}
                      className="text-[10px] leading-[1.15] text-[#232618] mt-0.5"
                    >
                      {item.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#C8CEB8]/85 border border-[#8A6D46]/35 px-3 py-2 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#5C462E] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-[#232618] text-left"
              >
                Awareness is the light.
                <br />
                Context is the lens.
                <br />
                Intelligent choice is the action.
                <br />
                Balance is the result.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#5C462E] leading-none">
                ”
              </span>
            </div>
          </div>
        );
    }
  };

  const currentMeta = SECTIONS_META.find((s) => s.num === activeSection) || SECTIONS_META[0];
  const leftBgSrc =
    activeSection === 1 || activeSection === 2
      ? "/images/day3-left-bg-sec1.png"
      : activeSection === 3
      ? "/images/day2-left-sec2-bg.png"
      : "/images/day3-left-bg-sec4.png";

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
              activeSection === 1 || activeSection === 2 || activeSection === 3 || activeSection === 4
                ? "radial-gradient(circle at top left, #F6EFE2 0%, #EDE3D0 58%, #DFD1B7 100%)"
                : "radial-gradient(ellipse at 60% 24%, #333725 0%, #232618 54%, #161810 100%)",
          }}
          className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 text-[#232618] overflow-hidden"
        >
          <img
            key={leftBgSrc}
            src={leftBgSrc}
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
                <span className="truncate">DAY 3 • SHAD RASA (SIX TASTES)</span>

                <div style={{ textShadow: "none" }} className="relative group/daydl shrink-0 hidden sm:block">
                  <button
                    type="button"
                    onClick={handleDownloadDay3}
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
            src="/images/day3-right-bg.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-100 z-0"
          />
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#232618]/20 to-transparent z-10" />

          <div className="relative z-20 space-y-4">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#232618] border-b border-[#333725]/35 pb-2.5">
              <span>RASA &amp; BALANCE</span>
              <span>SECTION {activeSection} OF 4</span>
            </div>

            {/* Section Selector Tabs (Sections 1–4) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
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
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
1. Can you identify the six Rasas discussed today?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(Q1_SIX_RASAS, answers.q1SixRasas, "q1SixRasas")}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
2. Which tastes do you naturally enjoy the most?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(SIX_TASTES_OPTIONS, answers.q2EnjoyMost, "q2EnjoyMost")}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
3. Which tastes do you tend to avoid or consume less frequently?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    SIX_TASTES_OPTIONS,
                    answers.q3AvoidOrLess,
                    "q3AvoidOrLess"
                  )}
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
4. Think of one meal you had today. What did you eat?
                  </label>
                  <textarea
                    id="q4-input"
                    rows={3}
                    value={answers.q4MealToday}
                    onChange={(e) => setAnswers({ ...answers, q4MealToday: e.target.value })}
                    placeholder="Describe the meal you had today..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
5. How did you feel after eating this meal?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q5_POST_MEAL_FEELING,
                    answers.q5PostMealFeeling,
                    "q5PostMealFeeling",
                    "q5Other",
                    "Specify another post-meal feeling..."
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
6. What factors might have influenced your food experience?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q6_INFLUENCING_FACTORS,
                    answers.q6InfluencingFactors,
                    "q6InfluencingFactors",
                    "q6Other",
                    "Specify other influencing factors..."
                  )}
                </div>
              </div>
            )}

            {/* SECTION 3 */}
            {activeSection === 3 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
7. Did you participate in creating or tasting the Rasa-balancing spice blend (Masala activity)?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {Q7_SPICE_ACTIVITY.map((opt) => {
                      const checked = answers.q7SpiceBlendActivity === opt;
                      return (
                        <label
                          key={opt}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs leading-snug cursor-pointer select-none transition ${
                            checked
                              ? "bg-[#232618] border-[#232618] text-[#F6EFE2] font-medium"
                              : "bg-[#F6EFE2]/90 border-[#333725]/35 text-[#232618] hover:bg-[#EDE3D0]/80"
                          }`}
                        >
                          <input
                            type="radio"
                            name="q7-spice-activity"
                            checked={checked}
                            onChange={() =>
                              setAnswers({ ...answers, q7SpiceBlendActivity: opt })
                            }
                            className="accent-[#232618] cursor-pointer shrink-0"
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
8. Which tastes or sensory experiences did you notice in your spice blend?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q8_SENSORY_EXPERIENCES,
                    answers.q8SensoryExperiences,
                    "q8SensoryExperiences"
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q9-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
9. What did you notice when combining different spices?
                  </label>
                  <p className="text-[11px] text-[#333725] mb-2">
                    Mention any changes in aroma, taste, intensity or overall experience.
                  </p>
                  <textarea
                    id="q9-input"
                    rows={3}
                    value={answers.q9CombiningSpices}
                    onChange={(e) =>
                      setAnswers({ ...answers, q9CombiningSpices: e.target.value })
                    }
                    placeholder="Write your observations here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 4 */}
            {activeSection === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q10-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
10. What is one important insight you gained today about how the six Rasas influence your food choices and overall experience?
                  </label>
                  <textarea
                    id="q10-input"
                    rows={3}
                    value={answers.q10RasaInsight}
                    onChange={(e) => setAnswers({ ...answers, q10RasaInsight: e.target.value })}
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
11. What is one small change you would like to make in your everyday eating habits after today&apos;s session?
                  </label>
                  <textarea
                    id="q11-input"
                    rows={3}
                    value={answers.q11SmallChange}
                    onChange={(e) => setAnswers({ ...answers, q11SmallChange: e.target.value })}
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
12. After today&apos;s session, how confident do you feel about identifying the six Rasas and applying the concept of taste balance in everyday cooking?
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {Q12_CONFIDENCE_SCALE.map((item) => {
                      const active = answers.q12Confidence === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() =>
                            setAnswers({ ...answers, q12Confidence: item.value })
                          }
                          className={`py-2 px-2 rounded-lg border text-[11px] leading-snug text-center transition cursor-pointer ${
                            active
                              ? "bg-[#232618] border-[#232618] text-[#F6EFE2] font-semibold"
                              : "bg-[#F6EFE2] border-[#333725]/35 text-[#232618] hover:bg-[#EDE3D0]"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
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
                  : activeSection < 4
                  ? `Save & Continue to Section ${activeSection + 1} →`
                  : "Save Day 3 Reflections"}
              </button>
            </div>

            <div
              style={SERIF_FONT}
              className="pt-2 border-t border-[#333725]/30 flex items-center justify-center gap-3 text-sm text-[#232618]"
            >
              <span className="h-px w-12 bg-[#333725]/40" />
              <span>Day 3 • Section {activeSection} of 4</span>
              <span className="h-px w-12 bg-[#333725]/40" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}