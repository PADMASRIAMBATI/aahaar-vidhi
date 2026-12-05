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

const Q1_BALANCED_MEAL = [
  "Variety of food groups",
  "Appropriate portion sizes",
  "Combination of nutrients",
  "Different tastes and textures",
  "Freshly prepared foods",
  "A combination of all these",
];

const Q2_INCLUDED_ELEMENTS = [
  "Staples / Grains",
  "Dal / Protein sources",
  "Cooked vegetables",
  "Raw vegetables / Salad",
  "Healthy fats / Condiments",
  "Curd / Buttermilk / Fermented foods",
];

const Q4_EATING_PATTERN = [
  "I eat at regular timings.",
  "My meal timings vary depending on my schedule.",
  "I sometimes skip meals.",
  "I tend to eat late.",
  "I often eat in a hurry or while distracted.",
];

const Q5_AFTER_MAIN_MEALS = [
  "Light and energetic",
  "Comfortable and satisfied",
  "Heavy or bloated",
  "Sleepy or sluggish",
  "Still hungry or unsatisfied",
  "It varies depending on the meal.",
];

const Q6_BIGGEST_INFLUENCES = [
  "Hunger and appetite",
  "Work / Study schedule",
  "Family routines",
  "Cravings or emotions",
  "Food availability",
  "Social occasions",
];

const Q7_FOOD_COMBINATIONS = [
  "Yes, I have noticed some patterns.",
  "Sometimes.",
  "Not really.",
  "I have never paid attention to this.",
];

const Q9_MEAL_TO_IMPROVE = [
  "Breakfast",
  "Lunch",
  "Evening snack",
  "Dinner",
];

const Q10_BALANCE_CHANGES = [
  "Add more vegetables or salad.",
  "Include a protein source.",
  "Improve portion balance.",
  "Choose fresh and seasonal ingredients.",
  "Reduce excess oil, sugar or salt.",
  "Improve variety and texture.",
  "Be more mindful of meal timing.",
];

const Q13_CONSISTENT_HABITS = [
  "Listen to my hunger and fullness cues.",
  "Eat without distractions.",
  "Maintain consistent meal timings.",
  "Prioritise balanced meals over excess.",
  "Include fresh and seasonal foods.",
  "Keep my meals simple and nourishing.",
  "Practise mindful eating.",
];

const SECTIONS_META = [
  { num: 1, label: "Section 1", title: "Section 1 – Understanding Meal Balance" },
  { num: 2, label: "Section 2", title: "Section 2 – My Eating Habits & Food Awareness" },
  { num: 3, label: "Section 3", title: "Section 3 – Food Combinations & Simplicity" },
  { num: 4, label: "Section 4", title: "Section 4 – Practical Application – Improve Your Meal" },
  { num: 5, label: "Section 5", title: "Section 5 – My Personal Food Philosophy" },
];

const SEC1_MEAL_ELEMENTS = [
  {
    key: "variety",
    title: "VARIETY",
    circleBg: "#6E7D5E",
    icon: "leaf",
    lines: ["Different foods bring different", "nutrients and life energy."],
  },
  {
    key: "proportion",
    title: "PROPORTION",
    circleBg: "#B65F38",
    icon: "bowlFlame",
    lines: ["The right quantity of each element", "supports easy digestion."],
  },
  {
    key: "rasaDiversity",
    title: "RASA DIVERSITY",
    circleBg: "#C9964E",
    icon: "tongue",
    lines: ["Including multiple Rasas satisfies", "senses and mind."],
  },
  {
    key: "temperature",
    title: "TEMPERATURE",
    circleBg: "#B86E4A",
    icon: "thermometer",
    lines: ["A balance of hot, warm and cool", "foods supports Agni."],
  },
  {
    key: "texture",
    title: "TEXTURE",
    circleBg: "#8B9784",
    icon: "dots",
    lines: ["Soft, crunchy, liquid, creamy—", "variety supports enjoyment."],
  },
  {
    key: "digestibility",
    title: "DIGESTIBILITY",
    circleBg: "#B67D54",
    icon: "stomach",
    lines: ["Foods that are fresh, light and", "suitable for you are easiest to digest."],
  },
];

const SEC2_COMBINATION_ROWS = [
  {
    key: "harmonious",
    title: "HARMONIOUS",
    subtitle: "COMBINATIONS",
    circleBg: "#748365",
    icon: "leaf",
    desc: ["Feel light, supportive", "and nourishing."],
    examples: [
      "Moong dal + rice + ghee",
      "Cumin + coriander + fennel",
      "Steamed vegetables + sesame",
      "Warm food + a little sour",
    ],
    feeling: ["Usually leaves me", "feeling comfortable,", "light and satisfied."],
  },
  {
    key: "neutral",
    title: "NEUTRAL",
    subtitle: "COMBINATIONS",
    circleBg: "#C8954B",
    icon: "scales",
    desc: ["Neither heavy", "nor light.", "Depends on context", "and quantity."],
    examples: [
      "Chapati + vegetables",
      "Rice + cooked dal",
      "Fruits alone",
      "Nuts in small amount",
    ],
    feeling: ["My experience", "changes with", "quantity, timing", "and my state."],
  },
  {
    key: "conflicting",
    title: "HEAVY OR",
    subtitle: "CONFLICTING",
    suffix: "COMBINATIONS",
    circleBg: "#B6633D",
    icon: "cloud",
    desc: ["May feel dense,", "difficult to digest", "or draining."],
    examples: [
      "Fruit + milk (for some)",
      "Deep fried + sweet",
      "Very heavy + very cold",
      "Excess of cheese + refined flour",
    ],
    feeling: ["Often leaves me", "feeling heavy, dull,", "bloated or sleepy."],
  },
];

const SEC3_SIMPLICITY_PILLARS = [
  {
    key: "digestion",
    title: "Easier Digestion",
    icon: "stomach",
    lines: ["Fewer ingredients and lighter", "combinations are easier for the body", "to process."],
  },
  {
    key: "absorption",
    title: "More Absorption",
    icon: "leaf",
    lines: ["When the body is not busy digesting", "heavy or conflicting foods, it absorbs", "nutrients better."],
  },
  {
    key: "clarity",
    title: "Mental Clarity",
    icon: "lotus",
    lines: ["Lightness in food often creates", "lightness in the mind."],
  },
  {
    key: "satisfaction",
    title: "Natural Satisfaction",
    icon: "heart",
    lines: ["Simple meals allow you to feel truly", "satisfied without overeating."],
  },
  {
    key: "cravings",
    title: "Resets Cravings",
    icon: "clock",
    lines: ["Simplicity helps break the cycle of", "constant cravings and overstimulation."],
  },
];

const SEC3_NOT_SIMPLE = [
  "Boring or tasteless",
  "Eating the same thing every day",
  "Avoiding all variety",
  "Eating too little",
];

const SEC3_IS_SIMPLE = [
  "Eating what your body understands",
  "Honouring hunger and satiety",
  "Using fewer, fresher, real ingredients",
  "Creating balance with ease",
];

const SEC4_PRACTICE_STEPS = [
  {
    key: "observe",
    title: "OBSERVE",
    circleBg: "#6E7D5E",
    icon: "eye",
    lines: ["Look at the meal", "as it is."],
  },
  {
    key: "understand",
    title: "UNDERSTAND",
    circleBg: "#B65F38",
    icon: "search",
    lines: ["What might be making", "it heavy, imbalanced", "or incomplete?"],
  },
  {
    key: "improve",
    title: "IMPROVE",
    circleBg: "#C9964E",
    icon: "bulb",
    lines: ["Make intelligent", "changes. Keep what", "is good, adjust what", "is not."],
  },
  {
    key: "intend",
    title: "INTEND",
    circleBg: "#8B9784",
    icon: "heart",
    lines: ["How will this", "improvement help", "you feel?"],
  },
];

const SEC4_SCENARIOS = [
  {
    key: "festival",
    title: "HEAVY FESTIVAL MEAL",
    headerBg: "#B65F38",
    lines: ["Too rich, oily, sweet", "and heavy."],
  },
  {
    key: "fastfood",
    title: "FAST FOOD COMBO",
    headerBg: "#5C462E",
    lines: ["Fried, processed,", "low in nutrients", "and high in additives."],
  },
  {
    key: "breakfast",
    title: "RUSHED BREAKFAST",
    headerBg: "#6E7D5E",
    lines: ["Low in protein,", "low in fibre,", "not sustaining."],
  },
  {
    key: "latenight",
    title: "LATE NIGHT MEAL",
    headerBg: "#9A5833",
    lines: ["Late timing,", "heavy to digest,", "disrupts sleep."],
  },
];

const SEC5_DISCOVERIES = [
  { key: "body", label: "About my body", icon: "heartPerson" },
  { key: "habits", label: "About my eating habits", icon: "bowlFlame" },
  { key: "balance", label: "About balance", icon: "scales" },
  { key: "combinations", label: "About food combinations", icon: "leaf" },
  { key: "timing", label: "About timing", icon: "clock" },
  { key: "myself", label: "About myself", icon: "heart" },
];

export default function DayFourSpread() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(1);
  const spreadTopRef = useRef(null);

  const [answers, setAnswers] = useState({
    q1BalancedMeal: [],
    q2IncludedElements: [],
    q3IncludeMoreOften: "",
    q4EatingPattern: "",
    q5AfterMainMeals: "",
    q6BiggestInfluences: [],
    q7FoodCombinations: "",
    q8SimplifyOrImprove: "",
    q9MealToImprove: "",
    q10BalanceChanges: [],
    q11SpecificChange: "",
    q12FoodPhilosophy: "",
    q13ConsistentHabits: [],
    q14PersonalCommitment: "",
  });

  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [errorNotice, setErrorNotice] = useState("");

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await api.get("/workbook/day/4");
        const sec1 = res.data?.sections?.["1"]?.answers || {};
        const sec2 = res.data?.sections?.["2"]?.answers || {};
        const sec3 = res.data?.sections?.["3"]?.answers || {};
        const sec4 = res.data?.sections?.["4"]?.answers || {};
        const sec5 = res.data?.sections?.["5"]?.answers || {};
        const flat = res.data?.answers || {};

        const merged = { ...flat, ...sec1, ...sec2, ...sec3, ...sec4, ...sec5 };

        setAnswers({
          q1BalancedMeal: Array.isArray(merged.q1BalancedMeal) ? merged.q1BalancedMeal : [],
          q2IncludedElements: Array.isArray(merged.q2IncludedElements)
            ? merged.q2IncludedElements
            : [],
          q3IncludeMoreOften: merged.q3IncludeMoreOften || "",
          q4EatingPattern: merged.q4EatingPattern || "",
          q5AfterMainMeals: merged.q5AfterMainMeals || "",
          q6BiggestInfluences: Array.isArray(merged.q6BiggestInfluences)
            ? merged.q6BiggestInfluences
            : [],
          q7FoodCombinations: merged.q7FoodCombinations || "",
          q8SimplifyOrImprove: merged.q8SimplifyOrImprove || "",
          q9MealToImprove: merged.q9MealToImprove || "",
          q10BalanceChanges: Array.isArray(merged.q10BalanceChanges)
            ? merged.q10BalanceChanges
            : [],
          q11SpecificChange: merged.q11SpecificChange || "",
          q12FoodPhilosophy: merged.q12FoodPhilosophy || "",
          q13ConsistentHabits: Array.isArray(merged.q13ConsistentHabits)
            ? merged.q13ConsistentHabits
            : [],
          q14PersonalCommitment: merged.q14PersonalCommitment || "",
        });
      } catch (err) {
        console.error("Failed to load Day 4 responses", err);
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

  const handleDownloadDay4 = () => {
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

      const appendMultiChoiceAnswer = (lines, question, options, selectedList) => {
        lines.push(`\n  Q: ${question}`);
        lines.push("  Options:");
        options.forEach((opt) => {
          const isSelected = Array.isArray(selectedList) && selectedList.includes(opt);
          lines.push(`    ${isSelected ? "[x]" : "[ ]"} ${opt}`);
        });

        const selected = Array.isArray(selectedList) ? selectedList : [];
        if (selected.length > 0) {
          lines.push(`  A: ${selected.join(", ")}`);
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
        "AAHAAR VIDHI – DAY 4 (BUILDING INTELLIGENT MEALS / SAMYOGA & COMPATIBILITY)",
        "==============================================================================",
        "",
        "  -- Section 1 – Understanding Meal Balance --",
      ];

      appendMultiChoiceAnswer(
        lines,
        "1. What do you think makes a meal balanced and complete? (Select all that apply)",
        Q1_BALANCED_MEAL,
        answers.q1BalancedMeal
      );
      appendMultiChoiceAnswer(
        lines,
        "2. Which of the following elements do you usually include in your meals? (Select all that apply)",
        Q2_INCLUDED_ELEMENTS,
        answers.q2IncludedElements
      );
      appendTextAnswer(
        lines,
        "3. What is one element you feel you could include more often in your meals?",
        answers.q3IncludeMoreOften
      );

      lines.push("\n  -- Section 2 – My Eating Habits & Food Awareness --");
      appendChoiceAnswer(
        lines,
        "4. How would you describe your usual eating pattern?",
        Q4_EATING_PATTERN,
        answers.q4EatingPattern
      );
      appendChoiceAnswer(
        lines,
        "5. How do you generally feel after your main meals?",
        Q5_AFTER_MAIN_MEALS,
        answers.q5AfterMainMeals
      );
      appendMultiChoiceAnswer(
        lines,
        "6. What influences your food choices and meal timings the most? (Select all that apply)",
        Q6_BIGGEST_INFLUENCES,
        answers.q6BiggestInfluences
      );

      lines.push("\n  -- Section 3 – Food Combinations & Simplicity --");
      appendChoiceAnswer(
        lines,
        "7. Have you noticed certain food combinations that make you feel more comfortable or uncomfortable after eating?",
        Q7_FOOD_COMBINATIONS,
        answers.q7FoodCombinations
      );
      appendTextAnswer(
        lines,
        "8. What is one way you could simplify or improve your everyday meals?",
        answers.q8SimplifyOrImprove
      );

      lines.push("\n  -- Section 4 – Practical Application – Improve Your Meal --");
      appendChoiceAnswer(
        lines,
        "9. Choose one meal from your daily routine that you would like to improve.",
        Q9_MEAL_TO_IMPROVE,
        answers.q9MealToImprove
      );
      appendMultiChoiceAnswer(
        lines,
        "10. What changes would make this meal more balanced and nourishing? (Select all that apply)",
        Q10_BALANCE_CHANGES,
        answers.q10BalanceChanges
      );
      appendTextAnswer(
        lines,
        "11. What is one specific change you would like to implement in this meal?",
        answers.q11SpecificChange
      );

      lines.push("\n  -- Section 5 – My Personal Food Philosophy --");
      appendTextAnswer(
        lines,
        "12. What does mindful and intelligent eating mean to you after today's session?",
        answers.q12FoodPhilosophy
      );
      appendMultiChoiceAnswer(
        lines,
        "13. Which three food habits would you like to practise consistently? (Select all that apply)",
        Q13_CONSISTENT_HABITS,
        answers.q13ConsistentHabits
      );
      appendTextAnswer(
        lines,
        "14. What is one personal commitment you would like to make towards building a healthier relationship with food?",
        answers.q14PersonalCommitment
      );

      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "aahaar_vidhi_day_4_questions.txt");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setErrorNotice("Unable to download Day 4 questions.");
    } finally {
      setDownloading(false);
    }
  };

  const toggleCheckbox = (listKey, option) => {
    setAnswers((prev) => {
      const currentList = Array.isArray(prev[listKey]) ? prev[listKey] : [];
      const exists = currentList.includes(option);
      const updated = exists
        ? currentList.filter((item) => item !== option)
        : [...currentList, option];
      return {
        ...prev,
        [listKey]: updated,
      };
    });
  };

  const getSectionPayload = (secNum) => {
    switch (secNum) {
      case 1:
        return {
          q1BalancedMeal: answers.q1BalancedMeal,
          q2IncludedElements: answers.q2IncludedElements,
          q3IncludeMoreOften: answers.q3IncludeMoreOften.trim(),
        };
      case 2:
        return {
          q4EatingPattern: answers.q4EatingPattern,
          q5AfterMainMeals: answers.q5AfterMainMeals,
          q6BiggestInfluences: answers.q6BiggestInfluences,
        };
      case 3:
        return {
          q7FoodCombinations: answers.q7FoodCombinations,
          q8SimplifyOrImprove: answers.q8SimplifyOrImprove.trim(),
        };
      case 4:
        return {
          q9MealToImprove: answers.q9MealToImprove,
          q10BalanceChanges: answers.q10BalanceChanges,
          q11SpecificChange: answers.q11SpecificChange.trim(),
        };
      case 5:
      default:
        return {
          q12FoodPhilosophy: answers.q12FoodPhilosophy.trim(),
          q13ConsistentHabits: answers.q13ConsistentHabits,
          q14PersonalCommitment: answers.q14PersonalCommitment.trim(),
        };
    }
  };

  const validateSection = (secNum) => {
    if (secNum === 1) {
      if (!answers.q1BalancedMeal.length) {
        return "Please select at least one option for Question 1 before continuing.";
      }
      if (!answers.q2IncludedElements.length) {
        return "Please select at least one meal element for Question 2 before continuing.";
      }
      if (!answers.q3IncludeMoreOften.trim()) {
        return "Please share one element to include more often in Question 3 before continuing.";
      }
    } else if (secNum === 2) {
      if (!answers.q4EatingPattern) {
        return "Please select an eating pattern for Question 4 before continuing.";
      }
      if (!answers.q5AfterMainMeals) {
        return "Please select how you feel after main meals for Question 5 before continuing.";
      }
      if (!answers.q6BiggestInfluences.length) {
        return "Please select at least one influence for Question 6 before continuing.";
      }
    } else if (secNum === 3) {
      if (!answers.q7FoodCombinations) {
        return "Please select an option for Question 7 before continuing.";
      }
      if (!answers.q8SimplifyOrImprove.trim()) {
        return "Please share one way to simplify or improve meals in Question 8 before continuing.";
      }
    } else if (secNum === 4) {
      if (!answers.q9MealToImprove) {
        return "Please choose one meal to improve in Question 9 before continuing.";
      }
      if (!answers.q10BalanceChanges.length) {
        return "Please select at least one change for Question 10 before continuing.";
      }
      if (!answers.q11SpecificChange.trim()) {
        return "Please share one specific change for Question 11 before continuing.";
      }
    } else if (secNum === 5) {
      if (!answers.q12FoodPhilosophy.trim()) {
        return "Please complete Question 12 before saving.";
      }
      if (!answers.q13ConsistentHabits.length) {
        return "Please select food habits for Question 13 before saving.";
      }
      if (!answers.q14PersonalCommitment.trim()) {
        return "Please complete Question 14 before saving.";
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
        day: 4,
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

  const renderRadioGroup = (name, options, selectedValue, onSelect) => (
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
              name={name}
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

  const renderCheckboxGroup = (options, selectedList, listKey) => (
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
              onChange={() => toggleCheckbox(listKey, opt)}
              className="mt-0.5 accent-[#232618] cursor-pointer shrink-0"
            />
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
  );

  const renderMealElementIcon = (icon) => {
    switch (icon) {
      case "leaf":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
      case "bowlFlame":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 13h14a7 7 0 01-14 0z" />
            <path d="M12 4.5c1.5 2 2.5 3.2 2.5 4.5a2.5 2.5 0 11-5 0c0-1.3 1-2.5 2.5-4.5z" />
          </svg>
        );
      case "tongue":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 10h12" />
            <path d="M8 10v5a4 4 0 008 0v-5" />
          </svg>
        );
      case "thermometer":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 14.76V6a2 2 0 10-4 0v8.76a4 4 0 104 0z" />
          </svg>
        );
      case "dots":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="8" cy="8" r="1.2" fill="currentColor" />
            <circle cx="12" cy="8" r="1.2" fill="currentColor" />
            <circle cx="16" cy="8" r="1.2" fill="currentColor" />
            <circle cx="8" cy="12" r="1.2" fill="currentColor" />
            <circle cx="12" cy="12" r="1.2" fill="currentColor" />
            <circle cx="16" cy="12" r="1.2" fill="currentColor" />
            <circle cx="8" cy="16" r="1.2" fill="currentColor" />
            <circle cx="12" cy="16" r="1.2" fill="currentColor" />
            <circle cx="16" cy="16" r="1.2" fill="currentColor" />
          </svg>
        );
      case "stomach":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 5v3c0 1.5-3 2.5-3 6 0 3.2 2.8 5 6 5 3.5 0 6-2 6-4.8 0-2.4-2.2-3.4-3.8-4.2-1.2-.6-1.7-1.5-1.7-3V5" />
          </svg>
        );
    }
  };

  const renderCombinationIcon = (icon) => {
    switch (icon) {
      case "leaf":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
      case "scales":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M7 19h10M6 9h12" />
            <path d="M6 9l-2 5h4l-2-5zM18 9l-2 5h4l-2-5z" />
          </svg>
        );
      case "cloud":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 17h10a4 4 0 00.5-8A5.5 5.5 0 007 10.5 3.5 3.5 0 007 17z" />
          </svg>
        );
    }
  };

  const renderSimplicityIcon = (icon) => {
    switch (icon) {
      case "stomach":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 5v3c0 1.5-3 2.5-3 6 0 3.2 2.8 5 6 5 3.5 0 6-2 6-4.8 0-2.4-2.2-3.4-3.8-4.2-1.2-.6-1.7-1.5-1.7-3V5" />
          </svg>
        );
      case "leaf":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
      case "lotus":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 6c-2 2.8-2 6 0 9 2-3 2-6.2 0-9z" />
            <path d="M12 15c-3.5-1.2-6-.3-7 1.8 2.6 1.2 5 .8 7-1.8zM12 15c3.5-1.2 6-.3 7 1.8-2.6 1.2-5 .8-7-1.8z" />
          </svg>
        );
      case "heart":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 19s-6.5-4-8.5-7.8C2.2 8.7 3.8 6 6.6 6c1.7 0 2.9.9 3.4 1.9.5-1 1.7-1.9 3.4-1.9 2.8 0 4.4 2.7 3.1 5.2C18.5 15 12 19 12 19z" />
          </svg>
        );
      case "clock":
      default:
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        );
    }
  };

  const renderPracticeIcon = (icon) => {
    switch (icon) {
      case "eye":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2.5 12s3.5-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.5 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" />
            <circle cx="12" cy="12" r="2.2" />
          </svg>
        );
      case "search":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="6" />
            <path d="M15.5 15.5L20 20" />
          </svg>
        );
      case "bulb":
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18h6M10 21h4" />
            <path d="M12 3a6 6 0 00-3.5 10.9c.7.5 1.2 1.3 1.3 2.1h4.4c.1-.8.6-1.6 1.3-2.1A6 6 0 0012 3z" />
          </svg>
        );
      case "heart":
      default:
        return (
          <svg className="w-4 h-4 text-[#F6EFE2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 19s-6.5-4-8.5-7.8C2.2 8.7 3.8 6 6.6 6c1.7 0 2.9.9 3.4 1.9.5-1 1.7-1.9 3.4-1.9 2.8 0 4.4 2.7 3.1 5.2C18.5 15 12 19 12 19z" />
          </svg>
        );
    }
  };

  const renderDiscoveryIcon = (icon) => {
    switch (icon) {
      case "heartPerson":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="7.5" r="2.4" />
            <path d="M6.5 19c0-2.8 2.4-4.5 5.5-4.5s5.5 1.7 5.5 4.5" />
          </svg>
        );
      case "bowlFlame":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 13h14a7 7 0 01-14 0z" />
            <path d="M12 4.5c1.5 2 2.5 3.2 2.5 4.5a2.5 2.5 0 11-5 0c0-1.3 1-2.5 2.5-4.5z" />
          </svg>
        );
      case "scales":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M7 19h10M6 9h12" />
            <path d="M6 9l-2 5h4l-2-5zM18 9l-2 5h4l-2-5z" />
          </svg>
        );
      case "leaf":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 19c8 0 14-5 14-14-9 0-14 6-14 14z" />
            <path d="M5 19l8-8" />
          </svg>
        );
      case "clock":
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        );
      case "heart":
      default:
        return (
          <svg className="w-4 h-4 text-[#5C462E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 19s-6.5-4-8.5-7.8C2.2 8.7 3.8 6 6.6 6c1.7 0 2.9.9 3.4 1.9.5-1 1.7-1.9 3.4-1.9 2.8 0 4.4 2.7 3.1 5.2C18.5 15 12 19 12 19z" />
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
                Day 4
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              Understanding
              <br />
              Meal Balance
            </h1>

            <p className="text-[9px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              BALANCE IS THE SECRET INGREDIENT
              <br />
              IN EVERY MEAL.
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
              A balanced meal supports digestion, nourishes the body,
              <br />
              calms the mind and keeps us energised for our day.
              <br />
              It is created not by rules, but by intelligent choices
              <br />
              that bring harmony to the plate.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 text-left">
              <p className="text-[9px] tracking-[0.18em] uppercase text-[#232618] font-bold text-center mb-1.5">
                THE ELEMENTS OF A BALANCED MEAL
              </p>

              <div className="divide-y divide-[#8A6D46]/25">
                {SEC1_MEAL_ELEMENTS.map((item) => (
                  <div
                    key={item.key}
                    className="py-1 flex items-center gap-2.5"
                  >
                    <div
                      style={{ backgroundColor: item.circleBg }}
                      className="w-7 h-7 rounded-full flex items-center justify-center shadow-2xs shrink-0"
                    >
                      {renderMealElementIcon(item.icon)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[8.5px] tracking-[0.16em] uppercase font-bold text-[#232618] leading-tight">
                        {item.title}
                      </p>
                      <p
                        style={SERIF_FONT}
                        className="text-[10px] leading-[1.15] text-[#232618]"
                      >
                        {item.lines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#C8CEB8]/90 border border-[#8A6D46]/35 px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#5C462E] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[11px] sm:text-xs leading-snug text-[#232618] text-left"
              >
                Balance on the plate
                <br />
                creates balance in life.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#5C462E] leading-none">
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
                Day 4
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-2xl sm:text-[30px] text-[#232618] font-normal leading-[1.06]"
            >
              Food Relationships
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              FOODS DON&apos;T EXIST IN ISOLATION.
              <br />
              HOW THEY COME TOGETHER MATTERS.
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
              Every combination creates a different experience
              <br />
              in the body and mind. There is no universal rule—
              <br />
              only your awareness, your observation, and your wisdom.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2 py-2 text-left">
              <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold text-center mb-1.5">
                THE LANGUAGE OF COMBINATIONS
              </p>

              <div className="divide-y divide-[#8A6D46]/25">
                {SEC2_COMBINATION_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="py-1.5 grid grid-cols-12 gap-1.5 items-start"
                  >
                    <div className="col-span-4 flex flex-col items-center text-center">
                      <div
                        style={{ backgroundColor: row.circleBg }}
                        className="w-7 h-7 rounded-full flex items-center justify-center shadow-2xs mb-0.5"
                      >
                        {renderCombinationIcon(row.icon)}
                      </div>
                      <p className="text-[7.5px] tracking-[0.12em] uppercase font-bold text-[#232618] leading-tight">
                        {row.title}
                        <br />
                        {row.subtitle}
                        {row.suffix && (
                          <>
                            <br />
                            {row.suffix}
                          </>
                        )}
                      </p>
                      <p
                        style={SERIF_FONT}
                        className="text-[9.5px] leading-[1.12] text-[#3B3428] mt-0.5"
                      >
                        {row.desc.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>

                    <div className="col-span-4 border-l border-[#8A6D46]/20 pl-1.5">
                      <p
                        style={SERIF_FONT}
                        className="italic text-[10px] font-semibold text-[#232618] mb-0.5"
                      >
                        Examples:
                      </p>
                      <ul
                        style={SERIF_FONT}
                        className="space-y-0.5 text-[9.5px] leading-[1.12] text-[#232618]"
                      >
                        {row.examples.map((ex) => (
                          <li key={ex}>• {ex}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-4 border-l border-[#8A6D46]/20 pl-1.5">
                      <p
                        style={SERIF_FONT}
                        className="italic text-[10px] leading-[1.15] text-[#232618]"
                      >
                        {row.feeling.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#C8CEB8]/90 border border-[#8A6D46]/35 px-3 py-1.5 flex items-center justify-center gap-2">
              <span style={SERIF_FONT} className="text-lg text-[#5C462E] leading-none">
                “
              </span>
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug text-[#232618] text-left"
              >
                Food combinations have a language.
                <br />
                Your body is the best interpreter.
              </p>
              <span style={SERIF_FONT} className="text-lg text-[#5C462E] leading-none">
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
                Day 4
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-xl sm:text-[28px] text-[#232618] font-normal leading-[1.06]"
            >
              When Simplicity
              <br />
              Feels Better
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              SOMETIMES, LESS CREATES MORE.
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
              A simple meal is not about eating less—
              <br />
              it is about eating with awareness.
              <br />
              When we reduce excess, our body can focus
              <br />
              on digesting, nourishing and renewing.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 text-left">
              <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold text-center mb-1.5">
                THE POWER OF SIMPLICITY
              </p>

              <div className="divide-y divide-[#8A6D46]/25">
                {SEC3_SIMPLICITY_PILLARS.map((item) => (
                  <div
                    key={item.key}
                    className="py-1 flex items-start gap-2"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#EDE3D0] border border-[#8A6D46]/35 flex items-center justify-center shrink-0 mt-0.5">
                      {renderSimplicityIcon(item.icon)}
                    </div>
                    <div className="min-w-0">
                      <p
                        style={SERIF_FONT}
                        className="text-xs font-semibold text-[#232618] leading-tight"
                      >
                        {item.title}
                      </p>
                      <p
                        style={SERIF_FONT}
                        className="text-[10px] leading-[1.15] text-[#232618]"
                      >
                        {item.lines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-left">
              <div className="rounded-lg border border-[#8A6D46]/40 bg-[#F6EFE2]/75 p-2">
                <p className="text-[8px] tracking-[0.15em] uppercase font-bold text-[#232618] text-center mb-1">
                  SIMPLICITY IS NOT...
                </p>
                <ul
                  style={SERIF_FONT}
                  className="space-y-0.5 text-[9.5px] leading-tight text-[#232618]"
                >
                  {SEC3_NOT_SIMPLE.map((item) => (
                    <li key={item} className="flex items-start gap-1">
                      <span className="text-[#9A4332] font-bold text-[9px] mt-0.5 shrink-0">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[#8A6D46]/40 bg-[#F6EFE2]/75 p-2">
                <p className="text-[8px] tracking-[0.15em] uppercase font-bold text-[#232618] text-center mb-1">
                  SIMPLICITY IS...
                </p>
                <ul
                  style={SERIF_FONT}
                  className="space-y-0.5 text-[9.5px] leading-tight text-[#232618]"
                >
                  {SEC3_IS_SIMPLE.map((item) => (
                    <li key={item} className="flex items-start gap-1">
                      <span className="text-[#4E6649] font-bold text-[9px] mt-0.5 shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 text-left">
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug"
              >
                Simplicity is the ultimate sophistication
                <br />
                in food.
              </p>
              <p
                style={SERIF_FONT}
                className="italic text-[10px] text-[#EDE3D0] text-right"
              >
                — Nourish with less, feel your best.
              </p>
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
                Day 4
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-xl sm:text-[28px] text-[#232618] font-normal leading-[1.06]"
            >
              Meal Improvement
              <br />
              Challenge
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              INTELLIGENCE IS NOT RESTRICTION,
              <br />
              IT IS ADAPTATION.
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
              Every meal can be improved.
              <br />
              Not to be perfect, but to be
              <br />
              more balanced, nourishing and
              <br />
              supportive for you.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2">
              <div className="flex items-center justify-center gap-1.5 mb-2">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[8.5px] tracking-[0.16em] uppercase text-[#232618] font-bold">
                  HOW TO USE THIS PRACTICE
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                {SEC4_PRACTICE_STEPS.map((step) => (
                  <div key={step.key} className="flex flex-col items-center">
                    <div
                      style={{ backgroundColor: step.circleBg }}
                      className="w-7 h-7 rounded-full flex items-center justify-center shadow-2xs mb-1"
                    >
                      {renderPracticeIcon(step.icon)}
                    </div>
                    <p className="text-[8px] tracking-[0.14em] uppercase font-bold text-[#232618] leading-tight">
                      {step.title}
                    </p>
                    <p
                      style={SERIF_FONT}
                      className="text-[9.5px] leading-[1.12] text-[#232618] mt-0.5"
                    >
                      {step.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-0.5">
              <div className="flex items-center justify-center gap-1.5 mb-1.5">
                <span className="h-px w-6 bg-[#8A6D46]/60" />
                <span className="text-[8.5px] tracking-[0.16em] uppercase text-[#232618] font-bold">
                  EXAMPLE SCENARIOS
                </span>
                <span className="h-px w-6 bg-[#8A6D46]/60" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                {SEC4_SCENARIOS.map((sc) => (
                  <div
                    key={sc.key}
                    className="rounded-lg overflow-hidden border border-[#8A6D46]/35 bg-[#F6EFE2]/80 flex flex-col justify-between"
                  >
                    <div
                      style={{ backgroundColor: sc.headerBg }}
                      className="px-1 py-1 text-[7.5px] tracking-wider uppercase font-bold text-[#F6EFE2] leading-tight"
                    >
                      {sc.title}
                    </div>
                    <p
                      style={SERIF_FONT}
                      className="px-1.5 py-1.5 text-[9.5px] leading-[1.12] text-[#232618]"
                    >
                      {sc.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 text-left">
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug"
              >
                You don&apos;t have to eat less.
                <br />
                You just have to eat with more intelligence.
              </p>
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
                Day 4
              </span>
              <span className="h-px w-8 bg-[#8A6D46]/65" />
            </div>

            <h1
              style={SERIF_FONT}
              className="text-xl sm:text-[28px] text-[#232618] font-normal leading-[1.06]"
            >
              Living Meal
              <br />
              Intelligence
            </h1>

            <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#8C4A27] font-semibold">
              AWARENESS TODAY,
              <br />
              INTELLIGENCE EVERYDAY.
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
              You&apos;ve explored, observed, designed and improved.
              <br />
              Now, take a moment to reflect and integrate.
              <br />
              Let this learning become a part of how you live,
              <br />
              not just what you eat.
            </p>

            <div className="rounded-xl border border-[#8A6D46]/45 bg-[#F6EFE2]/80 px-2.5 py-2 text-left">
              <p className="text-[8.5px] tracking-[0.18em] uppercase text-[#232618] font-bold text-center mb-1.5">
                WHAT I&apos;VE DISCOVERED TODAY
              </p>

              <div className="divide-y divide-[#8A6D46]/25">
                {SEC5_DISCOVERIES.map((item) => (
                  <div
                    key={item.key}
                    className="py-1 flex items-center gap-2.5"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#EDE3D0] border border-[#8A6D46]/35 flex items-center justify-center shrink-0">
                      {renderDiscoveryIcon(item.icon)}
                    </div>
                    <span
                      style={SERIF_FONT}
                      className="text-xs text-[#232618] font-medium shrink-0"
                    >
                      {item.label}
                    </span>
                    <span className="flex-1 border-b border-dotted border-[#8A6D46]/55 translate-y-0.5" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[#7D8A6B]/90 text-[#F6EFE2] px-3 py-1.5 text-left">
              <p
                style={SERIF_FONT}
                className="italic text-[10.5px] sm:text-xs leading-snug"
              >
                Intelligent eating is not about rules.
                <br />
                It is about remembering what truly nourishes you.
              </p>
            </div>
          </div>
        );
    }
  };

  const currentMeta = SECTIONS_META.find((s) => s.num === activeSection) || SECTIONS_META[0];
  const leftBgSrc =
    activeSection === 1
      ? "/images/day4-left-bg-sec1.png"
      : activeSection === 2
      ? "/images/day4-left-bg-sec2.png"
      : activeSection === 3 || activeSection === 4 || activeSection === 5
      ? "/images/day2-left-sec1-bg.png"
      : "/images/day4-left-bg.png";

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
                <span className="truncate">DAY 4 • BUILDING INTELLIGENT MEALS</span>

                <div style={{ textShadow: "none" }} className="relative group/daydl shrink-0 hidden sm:block">
                  <button
                    type="button"
                    onClick={handleDownloadDay4}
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
            src="/images/day4-right-bg.png"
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
              <span>SAMYOGA &amp; INTELLIGENT MEALS</span>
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
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
1. What do you think makes a meal balanced and complete?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q1_BALANCED_MEAL,
                    answers.q1BalancedMeal,
                    "q1BalancedMeal"
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
2. Which of the following elements do you usually include in your meals?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q2_INCLUDED_ELEMENTS,
                    answers.q2IncludedElements,
                    "q2IncludedElements"
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q3-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
3. What is one element you feel you could include more often in your meals?
                  </label>
                  <input
                    id="q3-input"
                    type="text"
                    value={answers.q3IncludeMoreOften}
                    onChange={(e) =>
                      setAnswers({ ...answers, q3IncludeMoreOften: e.target.value })
                    }
                    placeholder="Write a short answer..."
                    className={SHORT_INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 2 */}
            {activeSection === 2 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
4. How would you describe your usual eating pattern?
                  </p>
                  {renderRadioGroup(
                    "q4-eating-pattern",
                    Q4_EATING_PATTERN,
                    answers.q4EatingPattern,
                    (opt) => setAnswers({ ...answers, q4EatingPattern: opt })
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
5. How do you generally feel after your main meals?
                  </p>
                  {renderRadioGroup(
                    "q5-after-main-meals",
                    Q5_AFTER_MAIN_MEALS,
                    answers.q5AfterMainMeals,
                    (opt) => setAnswers({ ...answers, q5AfterMainMeals: opt })
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
6. What influences your food choices and meal timings the most?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q6_BIGGEST_INFLUENCES,
                    answers.q6BiggestInfluences,
                    "q6BiggestInfluences"
                  )}
                </div>
              </div>
            )}

            {/* SECTION 3 */}
            {activeSection === 3 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
7. Have you noticed certain food combinations that make you feel more comfortable or uncomfortable after eating?
                  </p>
                  {renderRadioGroup(
                    "q7-food-combinations",
                    Q7_FOOD_COMBINATIONS,
                    answers.q7FoodCombinations,
                    (opt) => setAnswers({ ...answers, q7FoodCombinations: opt })
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q8-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
8. What is one way you could simplify or improve your everyday meals?
                  </label>
                  <input
                    id="q8-input"
                    type="text"
                    value={answers.q8SimplifyOrImprove}
                    onChange={(e) =>
                      setAnswers({ ...answers, q8SimplifyOrImprove: e.target.value })
                    }
                    placeholder="Write a short answer..."
                    className={SHORT_INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            {/* SECTION 4 */}
            {activeSection === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35 space-y-2.5">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
9. Choose one meal from your daily routine that you would like to improve.
                  </p>
                  {renderRadioGroup(
                    "q9-meal-to-improve",
                    Q9_MEAL_TO_IMPROVE,
                    answers.q9MealToImprove,
                    (opt) => setAnswers({ ...answers, q9MealToImprove: opt })
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
10. What changes would make this meal more balanced and nourishing?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q10_BALANCE_CHANGES,
                    answers.q10BalanceChanges,
                    "q10BalanceChanges"
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q11-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
11. What is one specific change you would like to implement in this meal?
                  </label>
                  <input
                    id="q11-input"
                    type="text"
                    value={answers.q11SpecificChange}
                    onChange={(e) =>
                      setAnswers({ ...answers, q11SpecificChange: e.target.value })
                    }
                    placeholder="Write a short answer..."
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
12. What does mindful and intelligent eating mean to you after today&apos;s session?
                  </label>
                  <textarea
                    id="q12-input"
                    rows={3}
                    value={answers.q12FoodPhilosophy}
                    onChange={(e) =>
                      setAnswers({ ...answers, q12FoodPhilosophy: e.target.value })
                    }
                    placeholder="Write your reflection here..."
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <p style={SERIF_FONT} className="text-base sm:text-[17px] font-medium text-[#232618]">
13. Which three food habits would you like to practise consistently?
                  </p>
                  <p className="text-[11px] text-[#333725] mb-2.5">Select all that apply.</p>
                  {renderCheckboxGroup(
                    Q13_CONSISTENT_HABITS,
                    answers.q13ConsistentHabits,
                    "q13ConsistentHabits"
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#F6EFE2]/85 border border-[#333725]/35">
                  <label
                    htmlFor="q14-input"
                    style={SERIF_FONT}
                    className="block text-base sm:text-[17px] font-medium text-[#232618] mb-2"
                  >
14. What is one personal commitment you would like to make towards building a healthier relationship with food?
                  </label>
                  <textarea
                    id="q14-input"
                    rows={3}
                    value={answers.q14PersonalCommitment}
                    onChange={(e) =>
                      setAnswers({ ...answers, q14PersonalCommitment: e.target.value })
                    }
                    placeholder="Write your commitment here..."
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
                  : "Save Day 4 Reflections"}
              </button>
            </div>

            <div
              style={SERIF_FONT}
              className="pt-2 border-t border-[#333725]/30 flex items-center justify-center gap-3 text-sm text-[#232618]"
            >
              <span className="h-px w-12 bg-[#333725]/40" />
              <span>Day 4 • Section {activeSection} of 5</span>
              <span className="h-px w-12 bg-[#333725]/40" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}