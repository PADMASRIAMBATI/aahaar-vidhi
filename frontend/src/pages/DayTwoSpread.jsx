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

const Q1_OPTIONS = [
  "Yes, frequently",
  "Sometimes",
  "Rarely",
  "I haven't noticed this before",
];

const Q3_GRID_ROWS = [
  {
    key: "appetite",
    label: "1. Appetite",
    options: [
      "Regular and consistent",
      "Varies during the day",
      "Usually low",
      "Usually high",
    ],
  },
  {
    key: "digestion",
    label: "2. Digestion",
    options: [
      "Generally comfortable",
      "Sometimes uncomfortable",
      "Often uncomfortable",
    ],
  },
  {
    key: "energy",
    label: "3. Energy levels",
    options: [
      "Consistent energy",
      "Energy fluctuates",
      "Often feel low",
      "Easily feel tired",
    ],
  },
  {
    key: "sleep",
    label: "4. Sleep patterns",
    options: [
      "Regular and restful",
      "Regular but disturbed",
      "Irregular timings",
      "Difficulty sleeping",
    ],
  },
  {
    key: "temperature",
    label: "5. Temperature preference",
    options: [
      "Prefer warmth",
      "Prefer coolness",
      "Comfortable with both",
      "Sensitive to temperature changes",
    ],
  },
];

const Q4_OPTIONS = [
  "I tend to eat more",
  "I tend to eat less",
  "I experience cravings",
  "My digestion feels different",
  "I don't notice much difference",
  "Other",
];

const Q5_OPTIONS = [
  "Changes in hunger",
  "Feeling comfortable",
  "Feeling uncomfortable",
  "Feeling light",
  "Feeling heavy",
  "Changes in energy",
  "Changes in mental clarity",
  "Feeling warm",
  "Feeling cool",
  "Changes in bowel movements",
  "Changes in mood",
  "Changes in sleep",
  "No noticeable changes",
];

const Q7_CATEGORIES = [
  {
    category: "Temperature",
    options: ["Warm foods", "Cool foods"],
  },
  {
    category: "Quantity & heaviness",
    options: ["Light foods", "Heavy foods"],
  },
  {
    category: "Texture",
    options: ["Soft textures", "Crunchy textures"],
  },
  {
    category: "Taste",
    options: ["Mild flavours", "Strong flavours"],
  },
  {
    category: "Consistency",
    options: ["Dry preparations", "Moist preparations"],
  },
  {
    category: "Meal style",
    options: ["Simple meals", "Elaborate meals"],
  },
];

const Q7_ALL_OPTIONS = Q7_CATEGORIES.flatMap((group) => group.options);

const Q11_SCALE = [
  { value: 1, label: "1 – Not confident yet" },
  { value: 2, label: "2 – Slightly confident" },
  { value: 3, label: "3 – Moderately confident" },
  { value: 4, label: "4 – Very confident" },
  { value: 5, label: "5 – Highly confident" },
];

const SECTIONS_META = [
  { num: 1, label: "Section 1", title: "Section 1 – Understanding my food responses" },
  { num: 2, label: "Section 2", title: "Section 2 – Understanding my natural tendencies" },
  { num: 3, label: "Section 3", title: "Section 3 – Listening to my body" },
  { num: 4, label: "Section 4", title: "Section 4 – Food preferences and intelligent adaptation" },
  { num: 5, label: "Section 5", title: "Section 5 – Reflection and integration" },
];

const SEC2_DIFFER_ITEMS = [
  {
    key: "appetite",
    line1: "Appetite",
    line2: "& Hunger",
    circleBg: "#9CA78A",
    icon: "cloche",
  },
  {
    key: "digestion",
    line1: "Digestive",
    line2: "Speed & Strength",
    circleBg: "#C9A17A",
    icon: "stomach",
  },
  {
    key: "temperature",
    line1: "Heat–Cold",
    line2: "Preference",
    circleBg: "#C6A47E",
    icon: "thermometer",
  },
  {
    key: "sleep",
    line1: "Sleep",
    line2: "Patterns",
    circleBg: "#D7C6A8",
    icon: "moon",
  },
  {
    key: "energy",
    line1: "Energy",
    line2: "Expression",
    circleBg: "#8A9AA4",
    icon: "lotus",
  },
  {
    key: "emotions",
    line1: "Emotional",
    line2: "Responses",
    circleBg: "#B3B89A",
    icon: "sprout",
  },
];

const SEC3_BODY_SIGNALS = [
  {
    key: "appetite",
    line1: "Appetite",
    line2: "& Hunger",
    circleBg: "#9B6A4A",
    icon: "stomach",
  },
  {
    key: "comfort",
    line1: "Comfort",
    line2: "& Ease",
    circleBg: "#C89B74",
    icon: "smile",
  },
  {
    key: "lightness",
    line1: "Lightness",
    line2: "or Heaviness",
    circleBg: "#9D855E",
    icon: "scale",
  },
  {
    key: "energy",
    line1: "Energy",
    line2: "Levels",
    circleBg: "#8F9A8A",
    icon: "battery",
  },
  {
    key: "clarity",
    line1: "Mental",
    line2: "Clarity",
    circleBg: "#889683",
    icon: "mind",
  },
  {
    key: "temperature",
    line1: "Body",
    line2: "Temperature",
    circleBg: "#B96E45",
    icon: "flame",
  },
  {
    key: "elimination",
    line1: "Elimination",
    line2: "& Regularity",
    circleBg: "#B6865A",
    icon: "waves",
  },
  {
    key: "emotional",
    line1: "Emotional",
    line2: "State",
    circleBg: "#9E8D78",
    icon: "heart",
  },
  {
    key: "sleep",
    line1: "Sleep",
    line2: "Quality",
    circleBg: "#6E7B68",
    icon: "moon",
  },
];

const SEC4_MAPPING_CARDS = [
  {
    key: "temperature",
    heading: "TEMPERATURE",
    subheading: "Warm / Cool",
    caption: "Some foods create warmth, some bring coolness.",
  },
  {
    key: "weight",
    heading: "WEIGHT",
    subheading: "Light / Heavy",
    caption: "Some foods feel light and easy, others feel dense and slow.",
  },
  {
    key: "oiliness",
    heading: "OILINESS",
    subheading: "Dry / Oily",
    caption: "Some foods feel nourishing and lubricating, others feel dry.",
  },
  {
    key: "taste",
    heading: "TASTE INTENSITY",
    subheading: "Mild / Strong",
    caption: "Some flavors feel gentle and soothing, others feel intense or stimulating.",
  },
  {
    key: "texture",
    heading: "TEXTURE",
    subheading: "Soft / Crisp",
    caption: "Some textures feel comforting and smooth, others feel rough or stimulating.",
  },
  {
    key: "satiety",
    heading: "SATIETY",
    subheading: "Filling / Light",
    caption: "Some foods satisfy quickly, others leave us wanting more.",
  },
  {
    key: "effect",
    heading: "EFFECT",
    subheading: "Energizing / Calming",
    caption: "Some foods energize the body and mind, others bring calm.",
  },
  {
    key: "season",
    heading: "SEASONAL FIT",
    subheading: "Seasonal Comfort",
    caption: "Some foods feel just right in a season, others feel out of place.",
  },
];

const SEC5_PILLARS = [
  {
    num: "1",
    label: "OBSERVE",
    circleBg: "#6E7B63",
    icon: "eye",
    text: "I notice how different foods and situations affect me.",
  },
  {
    num: "2",
    label: "UNDERSTAND",
    circleBg: "#B65B34",
    icon: "brain",
    text: "I look for patterns and learn from my experience.",
  },
  {
    num: "3",
    label: "RESPECT",
    circleBg: "#7D8866",
    icon: "heart",
    text: "I honor my body, mind and individual needs.",
  },
  {
    num: "4",
    label: "ADAPT",
    circleBg: "#C69353",
    icon: "sprout",
    text: "I choose and prepare food in ways that support me.",
  },
  {
    num: "5",
    label: "EVOLVE",
    circleBg: "#778896",
    icon: "sun",
    text: "I remain open and continue to learn and grow.",
  },
];

const SEC5_REMEMBER_ITEMS = [
  "Everyone responds differently to the same food.",
  "Conditions influence us, but not equally.",
  "Observation reveals my unique patterns.",
  "Awareness helps me make better choices.",
  "I am the best observer of myself.",
];

export default function DayTwoSpread() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(1);
  const spreadTopRef = useRef(null);

  const [answers, setAnswers] = useState({
    q1FoodResponse: "",
    q2EnjoyUncomfortable: "",
    q3Patterns: {
      appetite: "",
      digestion: "",
      energy: "",
      sleep: "",
      temperature: "",
    },
    q4EmotionEffects: [],
    q4Other: "",
    q5PostMealSignals: [],
    q6ContextChanges: "",
    q7FoodQualities: [],
    q8BalanceAdjustments: "",
    q9PersonalInsight: "",
    q10SmallPractice: "",
    q11Confidence: null,
  });

  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await api.get("/workbook/day/2");
        const sec1 = res.data?.sections?.["1"]?.answers || {};
        const sec2 = res.data?.sections?.["2"]?.answers || {};
        const sec3 = res.data?.sections?.["3"]?.answers || {};
        const sec4 = res.data?.sections?.["4"]?.answers || {};
        const sec5 = res.data?.sections?.["5"]?.answers || {};
        const flat = res.data?.answers || {};

        const merged = { ...flat, ...sec1, ...sec2, ...sec3, ...sec4, ...sec5 };
        const grid =
          merged.q3Patterns && typeof merged.q3Patterns === "object"
            ? merged.q3Patterns
            : {};

        setAnswers({
          q1FoodResponse: merged.q1FoodResponse || "",
          q2EnjoyUncomfortable: merged.q2EnjoyUncomfortable || "",
          q3Patterns: {
            appetite: grid.appetite || "",
            digestion: grid.digestion || "",
            energy: grid.energy || "",
            sleep: grid.sleep || "",
            temperature: grid.temperature || "",
          },
          q4EmotionEffects: Array.isArray(merged.q4EmotionEffects)
            ? merged.q4EmotionEffects
            : [],
          q4Other: merged.q4Other || "",
          q5PostMealSignals: Array.isArray(merged.q5PostMealSignals)
            ? merged.q5PostMealSignals
            : [],
          q6ContextChanges: merged.q6ContextChanges || "",
          q7FoodQualities: Array.isArray(merged.q7FoodQualities)
            ? merged.q7FoodQualities
            : [],
          q8BalanceAdjustments: merged.q8BalanceAdjustments || "",
          q9PersonalInsight: merged.q9PersonalInsight || "",
          q10SmallPractice: merged.q10SmallPractice || "",
          q11Confidence:
            typeof merged.q11Confidence === "number" ? merged.q11Confidence : null,
        });
      } catch (err) {
        console.error("Failed to load Day 2 responses", err);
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

  const handleDownloadDay2 = () => {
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
        "AAHAAR VIDHI – DAY 2 (UNDERSTANDING INDIVIDUAL NATURE & FOOD RESPONSE)",
        "==============================================================================",
        "",
        "  -- Section 1 – Understanding my food responses --",
      ];

      appendChoiceAnswer(
        lines,
        "1. Do you notice that the same food can make you feel differently at different times or compared to other people?",
        Q1_OPTIONS,
        answers.q1FoodResponse
      );
      appendTextAnswer(
        lines,
        "2. What kind of food experiences do you generally enjoy, and what foods tend to leave you feeling uncomfortable or heavy?",
        answers.q2EnjoyUncomfortable
      );

      lines.push("\n  -- Section 2 – Understanding my natural tendencies --");
      lines.push(
        "\n  Q: 3. How would you describe your natural body patterns? (Appetite, Digestion, Energy levels, Sleep patterns, Temperature preference)"
      );
      const gridSummary = Q3_GRID_ROWS.map((row) =>
        answers.q3Patterns?.[row.key] ? `${row.label}: ${answers.q3Patterns[row.key]}` : ""
      )
        .filter(Boolean)
        .join("; ");
      if (gridSummary) {
        lines.push(`  A: ${gridSummary}`);
      } else {
        lines.push("  A:");
        lines.push("");
        lines.push("");
        lines.push("");
        lines.push("");
      }

      appendMultiChoiceAnswer(
        lines,
        "4. How do your emotions or stress levels influence your appetite, food choices or digestion? (Select all that apply)",
        Q4_OPTIONS,
        answers.q4EmotionEffects,
        answers.q4Other
      );

      lines.push("\n  -- Section 3 – Listening to my body --");
      appendMultiChoiceAnswer(
        lines,
        "5. After eating a meal, what changes or signals do you usually notice in your body? (Select all that apply)",
        Q5_OPTIONS,
        answers.q5PostMealSignals
      );
      appendTextAnswer(
        lines,
        "6. Do you notice changes in your food preferences or digestion depending on the season, weather, activity level, sleep or travel? Can you share an example?",
        answers.q6ContextChanges
      );

      lines.push("\n  -- Section 4 – Food preferences and intelligent adaptation --");
      appendMultiChoiceAnswer(
        lines,
        "7. What types of food and food characteristics do you naturally prefer? (Select all that apply)",
        Q7_ALL_OPTIONS,
        answers.q7FoodQualities
      );
      appendTextAnswer(
        lines,
        "8. What changes in meal timing, quantity, food preparation or food choices help you feel more comfortable and balanced?",
        answers.q8BalanceAdjustments
      );

      lines.push("\n  -- Section 5 – Reflection and integration --");
      appendTextAnswer(
        lines,
        "9. What is one personal pattern or new insight you discovered about yourself today?",
        answers.q9PersonalInsight
      );
      appendTextAnswer(
        lines,
        "10. What is one small change or practice you would like to try based on today's learning?",
        answers.q10SmallPractice
      );

      const scaleLabels = Q11_SCALE.map((item) => item.label);
      const selectedScaleLabel = answers.q11Confidence
        ? Q11_SCALE.find((item) => item.value === answers.q11Confidence)?.label ||
          String(answers.q11Confidence)
        : "";
      appendChoiceAnswer(
        lines,
        "11. On a scale of 1–5, how confident do you feel about observing your body's responses and understanding your food preferences?",
        scaleLabels,
        selectedScaleLabel
      );

      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "aahaar_vidhi_day_2_questions.txt");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setErrorNotice("Unable to download Day 2 questions.");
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

  const setGridPattern = (rowKey, option) => {
    setAnswers((prev) => ({
      ...prev,
      q3Patterns: {
        ...prev.q3Patterns,
        [rowKey]: option,
      },
    }));
  };

  const getSectionPayload = (secNum) => {
    switch (secNum) {
      case 1:
        return {
          q1FoodResponse: answers.q1FoodResponse,
          q2EnjoyUncomfortable: answers.q2EnjoyUncomfortable.trim(),
        };
      case 2:
        return {
          q3Patterns: answers.q3Patterns,
          q4EmotionEffects: answers.q4EmotionEffects,
          q4Other: answers.q4Other.trim(),
        };
      case 3:
        return {
          q5PostMealSignals: answers.q5PostMealSignals,
          q6ContextChanges: answers.q6ContextChanges.trim(),
        };
      case 4:
        return {
          q7FoodQualities: answers.q7FoodQualities,
          q8BalanceAdjustments: answers.q8BalanceAdjustments.trim(),
        };
      case 5:
      default:
        return {
          q9PersonalInsight: answers.q9PersonalInsight.trim(),
          q10SmallPractice: answers.q10SmallPractice.trim(),
          q11Confidence: answers.q11Confidence,
        };
    }
  };

  const validateSection = (secNum) => {
    if (secNum === 1) {
      if (!answers.q1FoodResponse) {
        return "Please select an option for Question 1 before continuing.";
      }
      if (!answers.q2EnjoyUncomfortable.trim()) {
        return "Please complete Question 2 before continuing.";
      }
    } else if (secNum === 2) {
      const allGridSelected = Q3_GRID_ROWS.every(
        (row) => Boolean(answers.q3Patterns?.[row.key])
      );
      if (!allGridSelected) {
        return "Please select a pattern for every row in Question 3 before continuing.";
      }
      if (!answers.q4EmotionEffects.length) {
        return "Please select at least one option for Question 4 before continuing.";
      }
      if (answers.q4EmotionEffects.includes("Other") && !answers.q4Other.trim()) {
        return "Please specify your 'Other' response for Question 4 before continuing.";
      }
    } else if (secNum === 3) {
      if (!answers.q5PostMealSignals.length) {
        return "Please select at least one signal for Question 5 before continuing.";
      }
      if (!answers.q6ContextChanges.trim()) {
        return "Please complete Question 6 before continuing.";
      }
    } else if (secNum === 4) {
      if (!answers.q7FoodQualities.length) {
        return "Please select at least one food quality for Question 7 before continuing.";
      }
      if (!answers.q8BalanceAdjustments.trim()) {
        return "Please complete Question 8 before continuing.";
      }
    } else if (secNum === 5) {
      if (!answers.q9PersonalInsight.trim() || !answers.q10SmallPractice.trim()) {
        return "Please complete both Question 9 and Question 10 before saving.";
      }
      if (!answers.q11Confidence) {
        return "Please choose a rating from 1 to 5 for Question 11 before saving.";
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
        day: 2,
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

  const renderRadioGroup = (options, selectedValue, onSelect) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {options.map((opt) => {
        const checked = selectedValue === opt;
        return (
          <label
            key={opt}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs leading-snug cursor-pointer select-none transition ${
              checked
                ? "bg-[#232618] border-[#232618] text-[#F6EFE2] font-medium"
                : "bg-[#F6EFE2]/90 border-[#333725]/35 text-[#232618] hover:border-[#232618]/65 hover:bg-[#EDE3D0]/80"
            }`}
          >
            <input
              type="radio"
              name="q1-food-response"
              checked={checked}
              onChange={() => onSelect(opt)}
              className="accent-[#232618] cursor-pointer shrink-0"
            />
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
  );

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

  const renderDifferIcon = (icon) => {
    switch (icon) {
      case "cloche":
        return (
          <svg className="w-5 h-5 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 17h16" />
            <path d="M6 17a6 6 0 0112 0" />
            <path d="M12 9V7.5" />
            <circle cx="12" cy="6.5" r="1" fill="currentColor" />
          </svg>
        );
      case "stomach":
        return (
          <svg className="w-5 h-5 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 5v3c0 1.5-3 2.5-3 6 0 3.2 2.8 5 6 5 3.5 0 6-2 6-4.8 0-2.4-2.2-3.4-3.8-4.2-1.2-.6-1.7-1.5-1.7-3V5" />
          </svg>
        );
      case "thermometer":
        return (
          <svg className="w-5 h-5 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 14.76V6a2 2 0 10-4 0v8.76a4 4 0 104 0z" />
            <path d="M12 10v6" />
          </svg>
        );
      case "moon":
        return (
          <svg className="w-5 h-5 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M17.5 15.5A6.5 6.5 0 019.5 4.5a6.5 6.5 0 108 11z" />
            <path d="M17 6l.6 1.2L19 7.8l-1.4.6L17 9.6l-.6-1.2L15 7.8l1.4-.6L17 6z" />
          </svg>
        );
      case "lotus":
        return (
          <svg className="w-5 h-5 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 6c-2 2.8-2 6 0 9 2-3 2-6.2 0-9z" />
            <path d="M12 15c-3.5-1.2-6-.3-7 1.8 2.6 1.2 5 .8 7-1.8zM12 15c3.5-1.2 6-.3 7 1.8-2.6 1.2-5 .8-7-1.8z" />
          </svg>
        );
      case "sprout":
      default:
        return (
          <svg className="w-5 h-5 text-[#232618]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 19v-8" />
            <path d="M12 13c-3.5 0-6-2-6-5 3.5 0 6 2 6 5z" />
            <path d="M12 13c3.5 0 6-2 6-5-3.5 0-6 2-6 5z" />
            <path d="M12 11c0-2.5-1.5-4.5-3.5-5" />
          </svg>
        );
    }
  };

  const renderBodySignalIcon = (icon) => {
    switch (icon) {
      case "stomach":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M9 5v3c0 1.5-3 2.5-3 6 0 3.2 2.8 5 6 5 3.5 0 6-2 6-4.8 0-2.4-2.2-3.4-3.8-4.2-1.2-.6-1.7-1.5-1.7-3V5" />
          </svg>
        );
      case "smile":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="8" />
            <path d="M9 14c1 1.5 5 1.5 6 0" />
            <circle cx="9.5" cy="10" r="1" fill="currentColor" />
            <circle cx="14.5" cy="10" r="1" fill="currentColor" />
          </svg>
        );
      case "scale":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="6" y="7" width="12" height="11" rx="2" />
            <path d="M9 11h6M12 9v4" />
          </svg>
        );
      case "battery":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="7" y="6" width="10" height="13" rx="2" />
            <path d="M10 4h4M12.5 10l-2 3h3l-2 3" />
          </svg>
        );
      case "mind":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="7.5" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M12 4.5V7M12 17v2.5M4.5 12H7M17 12h2.5" />
          </svg>
        );
      case "flame":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 4c2.5 3 4 5.5 4 8.5a4 4 0 11-8 0c0-2 1-4 4-8.5z" />
          </svg>
        );
      case "waves":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 10c2-1.5 4-1.5 6 0s4 1.5 6 0 2-1.5 2-1.5" />
            <path d="M5 14.5c2-1.5 4-1.5 6 0s4 1.5 6 0 2-1.5 2-1.5" />
          </svg>
        );
      case "heart":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 19s-6.5-4-8.5-7.8C2.2 8.7 3.8 6 6.6 6c1.7 0 2.9.9 3.4 1.9.5-1 1.7-1.9 3.4-1.9 2.8 0 4.4 2.7 3.1 5.2C18.5 15 12 19 12 19z" />
          </svg>
        );
      case "moon":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M17.5 15.5A6.5 6.5 0 019.5 4.5a6.5 6.5 0 108 11z" />
          </svg>
        );
    }
  };

  const renderMappingVisual = (key) => {
    switch (key) {
      case "temperature":
        return (
          <svg className="w-6 h-6 text-[#8C4A27]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 14.76V6a2 2 0 10-4 0v8.76a4 4 0 104 0z" />
            <path d="M12 10v6" />
          </svg>
        );
      case "weight":
        return (
          <svg className="w-6 h-6 text-[#4E5E3E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 13h16a8 8 0 01-16 0z" />
            <path d="M12 8v3" />
          </svg>
        );
      case "oiliness":
        return (
          <svg className="w-6 h-6 text-[#9A5833]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 4c3.5 4.5 6 7.5 6 10.5a6 6 0 11-12 0C6 11.5 8.5 8.5 12 4z" />
          </svg>
        );
      case "taste":
        return (
          <svg className="w-6 h-6 text-[#7D3526]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="7.5" />
            <path d="M12 7v5l3 2" />
          </svg>
        );
      case "texture":
        return (
          <svg className="w-6 h-6 text-[#5C664A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 9c3-2 5 2 8 0s5 2 8 0" />
            <path d="M4 15c3-2 5 2 8 0s5 2 8 0" />
          </svg>
        );
      case "satiety":
        return (
          <svg className="w-6 h-6 text-[#2F482B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="8" />
            <path d="M8 12l2.5 2.5L16 9" />
          </svg>
        );
      case "effect":
        return (
          <svg className="w-6 h-6 text-[#6E644C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
          </svg>
        );
      case "season":
      default:
        return (
          <svg className="w-6 h-6 text-[#4E5E3E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
    }
  };

  const renderPillarIcon = (icon) => {
    switch (icon) {
      case "eye":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2.5 12s3.5-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.5 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" />
            <circle cx="12" cy="12" r="2.3" />
          </svg>
        );
      case "brain":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 5a5.5 5.5 0 00-5.5 5.5c0 2 1 3.7 2.6 4.7V18h5.8v-2.8c1.6-1 2.6-2.7 2.6-4.7A5.5 5.5 0 0012 5z" />
            <path d="M12 5v13" />
          </svg>
        );
      case "heart":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 19s-6.5-4-8.5-7.8C2.2 8.7 3.8 6 6.6 6c1.7 0 2.9.9 3.4 1.9.5-1 1.7-1.9 3.4-1.9 2.8 0 4.4 2.7 3.1 5.2C18.5 15 12 19 12 19z" />
          </svg>
        );
      case "sprout":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 19v-8" />
            <path d="M12 13c-3.5 0-6-2-6-5 3.5 0 6 2 6 5z" />
            <path d="M12 13c3.5 0 6-2 6-5-3.5 0-6 2-6 5z" />
          </svg>
        );
      case "sun":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6L18 18M6 18l1.4-1.4M16.6 7.4L18 6" />
          </svg>
        );
    }
  };

  const renderLeftPageContent = () => {
    switch (activeSection) {
      case 1:
        return (
          <div className="space-y-3.5 text-center">
            <div className="flex items-center justify-center gap-2.5 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="w-8 h-8 rounded-full border border-[#7A6648]/55 bg-[#F6EFE2]/80 flex items-center justify-center text-base text-[#232618] font-medium"
              >
                1
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[34px] text-[#232618] font-normal leading-[1.12] max-w-md mx-auto"
            >
              Why Does the
              <br />
              Same Food Affect
              <br />
              People Differently?
            </h1>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-12 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-12 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="italic text-sm sm:text-[16.5px] leading-snug text-[#232618] font-medium max-w-md mx-auto"
            >
              We may eat the same meal,
              <br />
              but our bodies, minds and experiences
              <br />
              respond in their own unique way.
            </p>

            <p
              style={SANS_FONT}
              className="text-[11px] sm:text-xs leading-relaxed text-[#3B3428] max-w-md mx-auto"
            >
              Our digestion, environment, emotions, routines and natural tendencies all influence how food is received, transformed and experienced.
            </p>

            <div className="grid grid-cols-12 gap-2 items-center pt-1 text-left">
              <div className="col-span-5 space-y-1.5">
                <div className="relative rounded-lg overflow-hidden border border-[#7A6648]/40 bg-[#EDE3D0] aspect-[4/3]">
                  <img
                    src="/images/person-a.png"
                    alt="Person A meal"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#4E5E3E]/95 py-0.5 text-center">
                    <span style={SERIF_FONT} className="italic text-xs sm:text-sm text-[#F6EFE2]">
                      Person A
                    </span>
                  </div>
                </div>
                <div
                  style={SERIF_FONT}
                  className="text-[11px] sm:text-xs leading-snug text-[#232618] space-y-0.5 pl-0.5"
                >
                  <p>Feels light and satisfied.</p>
                  <p>Good energy.</p>
                  <p>Comfortable digestion.</p>
                </div>
              </div>

              <div className="col-span-2 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#8A6D46]/65 bg-[#F6EFE2]/80 flex items-center justify-center shadow-2xs">
                  <span
                    style={SERIF_FONT}
                    className="italic text-xs sm:text-sm leading-none text-[#232618] font-medium"
                  >
                    Same
                    <br />
                    Meal
                  </span>
                </div>
              </div>

              <div className="col-span-5 space-y-1.5">
                <div className="relative rounded-lg overflow-hidden border border-[#7A6648]/40 bg-[#EDE3D0] aspect-[4/3]">
                  <img
                    src="/images/person-b.png"
                    alt="Person B meal"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#9A5833]/95 py-0.5 text-center">
                    <span style={SERIF_FONT} className="italic text-xs sm:text-sm text-[#F6EFE2]">
                      Person B
                    </span>
                  </div>
                </div>
                <div
                  style={SERIF_FONT}
                  className="text-[11px] sm:text-xs leading-snug text-[#232618] space-y-0.5 pl-0.5"
                >
                  <p>Feels heavy and sleepy.</p>
                  <p>Bloating or discomfort.</p>
                  <p>Low energy.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-xl text-[#8A6D46] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="text-xs sm:text-sm leading-snug text-[#232618] text-left"
              >
                Food is the same.
                <br />
                The experience is unique.
              </p>
              <span style={SERIF_FONT} className="text-xl text-[#8A6D46] leading-none">
                ”
              </span>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-3 text-center">
            <div className="flex items-center justify-center gap-2.5 pt-0.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="w-8 h-8 rounded-full border border-[#7A6648]/55 bg-[#F6EFE2]/80 flex items-center justify-center text-base text-[#232618] font-medium"
              >
                2
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[34px] text-[#232618] font-normal leading-[1.08] max-w-md mx-auto"
            >
              Understanding
              <br />
              Natural Tendencies
            </h1>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-12 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-12 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="italic text-xs sm:text-[15px] leading-snug text-[#232618] font-medium max-w-md mx-auto"
            >
              We are each naturally different.
              <br />
              Our bodies, minds and rhythms
              <br />
              express their own unique tendencies.
            </p>

            <p
              style={SERIF_FONT}
              className="text-[11px] sm:text-xs leading-snug text-[#3B3428] max-w-md mx-auto"
            >
              These tendencies influence how we feel, what we need,
              <br />
              how we respond to food and how we experience the world.
              <br />
              There is no one ideal way—only your way.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/55 px-3 py-2.5 max-w-md mx-auto">
              <p
                style={SERIF_FONT}
                className="italic text-xs sm:text-sm text-[#232618] font-medium mb-2"
              >
                We may differ in:
              </p>

              <div className="grid grid-cols-3 gap-x-2 gap-y-2.5">
                {SEC2_DIFFER_ITEMS.map((item) => (
                  <div key={item.key} className="flex flex-col items-center text-center">
                    <div
                      style={{ backgroundColor: item.circleBg }}
                      className="w-10 h-10 rounded-full flex items-center justify-center shadow-2xs mb-1"
                    >
                      {renderDifferIcon(item.icon)}
                    </div>
                    <p
                      style={SERIF_FONT}
                      className="text-[11px] sm:text-xs leading-tight text-[#232618] font-medium"
                    >
                      {item.line1}
                      <br />
                      {item.line2}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#BAC0A6]/55 border border-[#8A6D46]/30 px-3 py-2 max-w-md mx-auto">
              <p
                style={SERIF_FONT}
                className="italic text-[11px] sm:text-xs leading-snug text-[#232618]"
              >
                These are not labels.
                <br />
                They are invitations to observe.
                <br />
                They can shift with time, season and lifestyle.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-2.5 text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="w-8 h-8 rounded-full border border-[#7A6648]/55 bg-[#F6EFE2]/80 flex items-center justify-center text-base text-[#232618] font-medium"
              >
                3
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[34px] text-[#232618] font-normal leading-[1.06] max-w-md mx-auto"
            >
              The Language
              <br />
              of the Body
            </h1>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-12 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-12 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="italic text-xs sm:text-[15px] leading-snug text-[#232618] font-medium max-w-md mx-auto"
            >
              Your body is always communicating.
              <br />
              It speaks through signals, sensations
              <br />
              and responses.
            </p>

            <p
              style={SERIF_FONT}
              className="text-[11px] sm:text-xs leading-snug text-[#3B3428] max-w-md mx-auto"
            >
              When we learn to listen, food becomes more than
              <br />
              nourishment—it becomes information.
            </p>

            <div className="pt-1 max-w-md mx-auto">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#232618] font-semibold mb-2 text-right pr-1">
                YOUR BODY SPEAKS THROUGH:
              </p>

              <div className="grid grid-cols-3 gap-x-2 gap-y-2 sm:pl-24">
                {SEC3_BODY_SIGNALS.map((sig) => (
                  <div key={sig.key} className="flex flex-col items-center text-center">
                    <div
                      style={{ backgroundColor: sig.circleBg }}
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-2xs mb-0.5"
                    >
                      {renderBodySignalIcon(sig.icon)}
                    </div>
                    <p
                      style={SERIF_FONT}
                      className="text-[11px] leading-tight text-[#232618] font-medium"
                    >
                      {sig.line1}
                      <br />
                      {sig.line2}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#8A6D46]/45 bg-[#F6EFE2]/65 px-3 py-2 max-w-md mx-auto sm:ml-24">
              <p
                style={SERIF_FONT}
                className="italic text-xs sm:text-sm text-[#232618] font-semibold"
              >
                Remember
              </p>
              <p
                style={SERIF_FONT}
                className="text-[11px] sm:text-xs leading-snug text-[#232618] mt-0.5"
              >
                There are no good or bad signals.
                <br />
                Each signal is simply information.
                <br />
                Information helps us make
                <br />
                wise choices.
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-2.5 text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="w-8 h-8 rounded-full border border-[#7A6648]/55 bg-[#F6EFE2]/80 flex items-center justify-center text-base text-[#232618] font-medium"
              >
                4
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[32px] text-[#232618] font-normal leading-[1.06] max-w-md mx-auto"
            >
              Food Preference
              <br />
              <span className="italic">Mapping</span>
            </h1>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-[#8A6D46]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6D46]" />
              <span className="h-px w-10 bg-[#8A6D46]/60" />
            </div>

            <p
              style={SERIF_FONT}
              className="text-xs sm:text-[13.5px] leading-snug text-[#232618] font-medium max-w-md mx-auto"
            >
              Our food preferences are not random.
              <br />
              They are shaped by our body, mind,
              <br />
              environment and experiences.
            </p>

            <p
              style={SERIF_FONT}
              className="text-[11px] sm:text-xs leading-snug text-[#3B3428] max-w-md mx-auto"
            >
              Not every food suits everyone,
              <br />
              and that is completely natural.
            </p>

            <div className="pt-1 max-w-md mx-auto">
              <p className="text-[9.5px] tracking-[0.2em] uppercase text-[#232618] font-semibold mb-1.5">
                FOODS CAN FEEL DIFFERENT TO US BASED ON:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                {SEC4_MAPPING_CARDS.map((card) => (
                  <div
                    key={card.key}
                    className="rounded-lg border border-[#8A6D46]/40 bg-[#F6EFE2]/70 p-2 flex flex-col items-center justify-between gap-1"
                  >
                    <div>
                      <p className="text-[9px] tracking-[0.14em] uppercase font-bold text-[#232618] leading-tight">
                        {card.heading}
                      </p>
                      <p
                        style={SERIF_FONT}
                        className="italic text-[11px] text-[#4E3F2C] leading-tight"
                      >
                        {card.subheading}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#EDE3D0]/90 border border-[#8A6D46]/35 flex items-center justify-center my-0.5">
                      {renderMappingVisual(card.key)}
                    </div>

                    <p
                      style={SERIF_FONT}
                      className="text-[10px] leading-[1.15] text-[#232618]"
                    >
                      {card.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#DFD1B7]/75 border border-[#8A6D46]/35 px-3 py-1.5 max-w-md mx-auto flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#8A6D46] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[11px] sm:text-xs leading-snug text-[#232618] text-left"
              >
                When we understand how foods truly feel in us,
                <br />
                we begin to eat with awareness, not assumption.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#8A6D46] leading-none">
                ”
              </span>
            </div>
          </div>
        );

      case 5:
      default:
        return (
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span className="h-px w-8 bg-[#8A6D46]/65" />
              <span
                style={SERIF_FONT}
                className="w-8 h-8 rounded-full border border-[#7A6648]/55 bg-[#F6EFE2]/80 flex items-center justify-center text-base text-[#232618] font-medium"
              >
                5
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.05] max-w-md mx-auto"
            >
              Bringing It All Together
              <br />
              <span className="italic text-xl sm:text-[26px]">My Food Intelligence</span>
            </h1>

            <p
              style={SERIF_FONT}
              className="text-[11px] sm:text-xs leading-snug text-[#232618] max-w-md mx-auto"
            >
              Food intelligence is the art of observing, understanding
              <br />
              and responding with awareness.
              <br />
              It grows with practice, patience and honesty.
              <br />
              There is no finish line—only deeper understanding.
            </p>

            <div className="pt-0.5 max-w-md mx-auto">
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#232618] font-semibold mb-1.5">
                THE 5 PILLARS OF FOOD INTELLIGENCE
              </p>

              <div className="grid grid-cols-5 gap-1 text-center">
                {SEC5_PILLARS.map((pillar) => (
                  <div key={pillar.num} className="flex flex-col items-center">
                    <div
                      style={{ backgroundColor: pillar.circleBg }}
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-2xs mb-1"
                    >
                      {renderPillarIcon(pillar.icon)}
                    </div>
                    <p
                      style={SERIF_FONT}
                      className="text-xs font-bold text-[#232618] leading-none"
                    >
                      {pillar.num}
                    </p>
                    <p className="text-[8.5px] tracking-wider uppercase font-bold text-[#232618] mt-0.5 leading-tight">
                      {pillar.label}
                    </p>
                    <p
                      style={SERIF_FONT}
                      className="text-[9.5px] leading-[1.12] text-[#232618] mt-1"
                    >
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#8A6D46]/40 bg-[#F6EFE2]/75 px-3 py-2 max-w-md mx-auto text-left">
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#232618] font-semibold text-center mb-1">
                WHAT I AM REMEMBERING FROM DAY 2
              </p>
              <ul
                style={SERIF_FONT}
                className="space-y-0.5 text-[10.5px] sm:text-[11.5px] leading-snug text-[#232618]"
              >
                {SEC5_REMEMBER_ITEMS.map((line) => (
                  <li key={line} className="flex items-start gap-1.5">
                    <span className="text-[#8A6D46] text-[10px] mt-0.5 shrink-0">❖</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md bg-[#6E7B63]/85 text-[#F6EFE2] px-3 py-1.5 max-w-md mx-auto">
              <p
                style={SERIF_FONT}
                className="italic text-[11px] sm:text-xs leading-snug"
              >
                Awareness is the light that reveals what is right for me.
                <br />
                Intelligence is the courage to act on it.
              </p>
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
              activeSection === 1 ||
              activeSection === 2 ||
              activeSection === 3 ||
              activeSection === 4 ||
              activeSection === 5
                ? "radial-gradient(circle at top left, #F6EFE2 0%, #EDE3D0 58%, #DFD1B7 100%)"
                : "radial-gradient(ellipse at 60% 24%, #333725 0%, #232618 54%, #161810 100%)",
          }}
          className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 text-[#232618] overflow-hidden"
        >
          {(activeSection === 2 || activeSection === 4 || activeSection === 5) && (
            <img
              src="/images/day2-left-sec2-bg.png"
              alt=""
              aria-hidden="true"
              style={{ opacity: 1 }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
            />
          )}
          {activeSection === 3 && (
            <img
              src="/images/day2-left-sec2-bg.png"
              alt=""
              aria-hidden="true"
              style={{ opacity: 1 }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
            />
          )}
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-[#161810]/35 via-[#232618]/15 to-transparent z-10" />

          <div
            style={{ textShadow: "0 1px 2px rgba(246, 239, 226, 0.85)" }}
            className="relative z-20 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#232618] font-medium border-b border-[#232618]/35 pb-2.5">
              <AahaarVidhiLogo className="h-5 sm:h-6 w-auto shrink-0" />
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <span className="truncate">DAY 2 • INDIVIDUAL NATURE &amp; FOOD RESPONSE</span>

                <div style={{ textShadow: "none" }} className="relative group/daydl shrink-0 hidden sm:block">
                  <button
                    type="button"
                    onClick={handleDownloadDay2}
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
            src="/images/day2-right-bg.png"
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
              <span>UNDERSTANDING INDIVIDUAL NATURE &amp; FOOD RESPONSE</span>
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
                {currentMeta.title.split("–")[1]?.trim() || currentMeta.title}
              </h2>
            </div>

            {/* SECTION 1 */}
            {activeSection === 1 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p
                    style={SERIF_FONT}
                    className="text-base sm:text-[17px] font-medium text-[#232618]"
                  >
1. Do you notice that the same food can make you feel differently at different times or compared to other people?
                  </p>
                  {renderRadioGroup(Q1_OPTIONS, answers.q1FoodResponse, (opt) =>
                    setAnswers({ ...answers, q1FoodResponse: opt })
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q2-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
2. What kind of food experiences do you generally enjoy, and what foods tend to leave you feeling uncomfortable or heavy?
                  </label>
                  <textarea
                    id="q2-input"
                    rows={4}
                    value={answers.q2EnjoyUncomfortable}
                    onChange={(e) =>
                      setAnswers({ ...answers, q2EnjoyUncomfortable: e.target.value })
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
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-3">
                  <p
                    style={SERIF_FONT}
                    className="text-base sm:text-[17px] font-medium text-[#232618]"
                  >
3. How would you describe your natural body patterns?
                  </p>
                  <div className="space-y-2.5">
                    {Q3_GRID_ROWS.map((row) => (
                      <div
                        key={row.key}
                        className="p-2.5 rounded-lg bg-[#EDE3D0]/65 border border-[#333725]/25 space-y-1.5"
                      >
                        <p className="text-xs font-semibold text-[#232618]">
                          {row.label}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {row.options.map((opt) => {
                            const selected = answers.q3Patterns?.[row.key] === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setGridPattern(row.key, opt)}
                                className={`px-2.5 py-1 rounded-md border text-[11px] leading-tight transition cursor-pointer ${
                                  selected
                                    ? "bg-[#232618] border-[#232618] text-[#F6EFE2] font-medium"
                                    : "bg-[#F6EFE2] border-[#333725]/35 text-[#232618] hover:bg-[#EDE3D0]"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p
                    style={SERIF_FONT}
                    className="text-base sm:text-[17px] font-medium text-[#232618]"
                  >
4. How do your emotions or stress levels influence your appetite, food choices or digestion?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q4_OPTIONS,
                    answers.q4EmotionEffects,
                    "q4EmotionEffects",
                    "q4Other",
                    "Specify other emotional or stress effects..."
                  )}
                </div>
              </div>
            )}

            {/* SECTION 3 */}
            {activeSection === 3 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p
                    style={SERIF_FONT}
                    className="text-base sm:text-[17px] font-medium text-[#232618]"
                  >
5. After eating a meal, what changes or signals do you usually notice in your body?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q5_OPTIONS,
                    answers.q5PostMealSignals,
                    "q5PostMealSignals"
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q6-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
6. Do you notice changes in your food preferences or digestion depending on the season, weather, activity level, sleep or travel? Can you share an example?
                  </label>
                  <textarea
                    id="q6-input"
                    rows={4}
                    value={answers.q6ContextChanges}
                    onChange={(e) =>
                      setAnswers({ ...answers, q6ContextChanges: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 4 */}
            {activeSection === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <div>
                    <p
                      style={SERIF_FONT}
                      className="text-base sm:text-[17px] font-medium text-[#232618]"
                    >
7. What types of food and food characteristics do you naturally prefer?
                    </p>
                    <p className="text-[11px] text-[#333725]">Select all that apply.</p>
                  </div>

                  <div className="space-y-2">
                    {Q7_CATEGORIES.map((group) => (
                      <div
                        key={group.category}
                        className="p-2.5 rounded-lg bg-[#EDE3D0]/65 border border-[#333725]/25 space-y-1.5"
                      >
                        <p className="text-xs font-semibold text-[#232618]">
                          {group.category}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {group.options.map((opt) => {
                            const checked = answers.q7FoodQualities.includes(opt);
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
                                  onChange={() =>
                                    toggleCheckbox("q7FoodQualities", null, opt)
                                  }
                                  className="mt-0.5 accent-[#232618] cursor-pointer shrink-0"
                                />
                                <span>{opt}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q8-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
8. What changes in meal timing, quantity, food preparation or food choices help you feel more comfortable and balanced?
                  </label>
                  <textarea
                    id="q8-input"
                    rows={4}
                    value={answers.q8BalanceAdjustments}
                    onChange={(e) =>
                      setAnswers({ ...answers, q8BalanceAdjustments: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 5 */}
            {activeSection === 5 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q9-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
9. What is one personal pattern or new insight you discovered about yourself today?
                  </label>
                  <textarea
                    id="q9-input"
                    rows={3}
                    value={answers.q9PersonalInsight}
                    onChange={(e) =>
                      setAnswers({ ...answers, q9PersonalInsight: e.target.value })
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
10. What is one small change or practice you would like to try based on today&apos;s learning?
                  </label>
                  <textarea
                    id="q10-input"
                    rows={3}
                    value={answers.q10SmallPractice}
                    onChange={(e) =>
                      setAnswers({ ...answers, q10SmallPractice: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2">
                  <p
                    style={SERIF_FONT}
                    className="text-base sm:text-[17px] font-medium text-[#232618]"
                  >
11. On a scale of 1–5, how confident do you feel about observing your body&apos;s responses and understanding your food preferences?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-1.5">
                    {Q11_SCALE.map((item) => {
                      const active = answers.q11Confidence === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() =>
                            setAnswers({ ...answers, q11Confidence: item.value })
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
                  : activeSection < 5
                  ? `Save & Continue to Section ${activeSection + 1} →`
                  : "Save Day 2 Reflections"}
              </button>
            </div>

            <div
              style={SERIF_FONT}
              className="pt-2 border-t border-[#333725]/30 flex items-center justify-center gap-3 text-sm text-[#232618]"
            >
              <span className="h-px w-12 bg-[#333725]/40" />
              <span>Day 2 • Section {activeSection} of 5</span>
              <span className="h-px w-12 bg-[#333725]/40" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}