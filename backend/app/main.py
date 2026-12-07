from datetime import datetime, timezone
from io import BytesIO
from typing import Any, Dict, List, Optional, Tuple

from fastapi import FastAPI, HTTPException, Depends, Query, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from pydantic import BaseModel, EmailStr, Field

from .database import db
from .auth import (
    ADMIN_USERNAME,
    ADMIN_PASSWORD,
    hash_password,
    verify_password,
    create_access_token,
    get_current_session,
    get_current_user,
    get_current_admin,
)

app = FastAPI(title="Aahaar Vidhi Workbook API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://aahaar-vidhi.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DAY_TITLES: Dict[int, str] = {
    1: "Concept of Aahaar & Agni Awareness",
    2: "Understanding Individual Nature & Food Response",
    3: "Shad Rasa (Six Tastes)",
    4: "Samyoga & Compatibility",
    5: "Ahara Vidhi Vidhana",
}

DAY_SECTIONS: Dict[int, Dict[int, str]] = {
    1: {
        1: "Section 1 – Understanding Aahaar",
        2: "Section 2 – My Relationship with Food",
        3: "Section 3 – Awareness of the State in Which We Eat",
        4: "Section 4 – Understanding My Digestive Experience",
        5: "Section 5 – Mindful Eating Practice",
        6: "Section 6 – Gratitude & Takeaway",
    },
    2: {
        1: "Section 1 – Understanding my food responses",
        2: "Section 2 – Understanding my natural tendencies",
        3: "Section 3 – Listening to my body",
        4: "Section 4 – Food preferences and intelligent adaptation",
        5: "Section 5 – Reflection and integration",
    },
    3: {
        1: "Section 1 – Understanding the Six Rasas",
        2: "Section 2 – Understanding My Food & Body",
        3: "Section 3 – Practical Activity – Creating Balance Through Taste",
        4: "Section 4 – Reflection & Application",
    },
    4: {
        1: "Section 1 – Understanding Meal Balance",
        2: "Section 2 – My Eating Habits & Food Awareness",
        3: "Section 3 – Food Combinations & Simplicity",
        4: "Section 4 – Practical Application – Improve Your Meal",
        5: "Section 5 – My Personal Food Philosophy",
    },
    5: {
        1: "Section 1 – My Key Takeaways",
        2: "Section 2 – Nourishment Beyond Food",
        3: "Section 3 – Creating My Personal Aahaar Vidhi",
        4: "Section 4 – My Commitment Going Forward",
        5: "Section 5 – A Note of Gratitude",
    },
}

# Ordered list of (section_number, answer_key, question_text) per day
DAY_QUESTIONS: Dict[int, List[Tuple[int, str, str]]] = {
    1: [
        (1, "q1", "1. What does Aahaar mean to you after today's session?"),
        (1, "q2", "2. Beyond the food we eat, what are some other things that nourish or influence your body, mind and overall well-being?"),
        (2, "q3", "3. Reflect on your usual relationship with food. How do you generally feel before, during and after eating?"),
        (2, "q4Factors", "4. What factors most often influence your eating habits or food choices?"),
        (2, "q4Other", "4b. Other factors influencing eating habits"),
        (3, "q5State", "5. Think about your usual mealtime experience. Which of the following best describes your state while eating?"),
        (3, "q5Other", "5b. Other mealtime state"),
        (3, "q6", "6. What is one thing you noticed about your eating habits today that you had not paid much attention to earlier?"),
        (4, "q7Digestive", "7. Reflect on your usual digestive experience (Agni). Which of the following patterns do you observe?"),
        (4, "q8Factors", "8. What key factors do you feel play the biggest role in shaping your digestive state?"),
        (4, "q8Other", "8b. Other factors shaping digestive state"),
        (5, "q9", "9. Did you try the mindful or silent meal practice today? If yes, what did you notice about your eating experience that you might usually miss?"),
        (6, "q10", "10. Before or during one of your meals today, did you take a moment to express gratitude for the food? What did you feel grateful for?"),
        (6, "q11", "11. What is one small conscious change or intention you would like to carry into your meals tomorrow?"),
    ],
    2: [
        (1, "q1FoodResponse", "1. Do you notice that the same food can make you feel differently at different times or compared to other people?"),
        (1, "q2EnjoyUncomfortable", "2. What kind of food experiences do you generally enjoy, and what foods tend to leave you feeling uncomfortable or heavy?"),
        (2, "q3Patterns", "3. How would you describe your natural body patterns? (Appetite, Digestion, Energy levels, Sleep patterns, Temperature preference)"),
        (2, "q4EmotionEffects", "4. How do your emotions or stress levels influence your appetite, food choices or digestion?"),
        (2, "q4Other", "4b. Other emotional or stress effects"),
        (3, "q5PostMealSignals", "5. After eating a meal, what changes or signals do you usually notice in your body?"),
        (3, "q6ContextChanges", "6. Do you notice changes in your food preferences or digestion depending on the season, weather, activity level, sleep or travel? Can you share an example?"),
        (4, "q7FoodQualities", "7. What types of food and food characteristics do you naturally prefer?"),
        (4, "q8BalanceAdjustments", "8. What changes in meal timing, quantity, food preparation or food choices help you feel more comfortable and balanced?"),
        (5, "q9PersonalInsight", "9. What is one personal pattern or new insight you discovered about yourself today?"),
        (5, "q10SmallPractice", "10. What is one small change or practice you would like to try based on today's learning?"),
        (5, "q11Confidence", "11. On a scale of 1–5, how confident do you feel about observing your body's responses and understanding your food preferences?"),
    ],
    3: [
        (1, "q1SixRasas", "1. Can you identify the six Rasas discussed today?"),
        (1, "q2EnjoyMost", "2. Which tastes do you naturally enjoy the most?"),
        (1, "q3AvoidOrLess", "3. Which tastes do you tend to avoid or consume less frequently?"),
        (2, "q4MealToday", "4. Think of one meal you had today. What did you eat?"),
        (2, "q5PostMealFeeling", "5. How did you feel after eating this meal?"),
        (2, "q5Other", "5b. Other post-meal feeling"),
        (2, "q6InfluencingFactors", "6. What factors might have influenced your food experience?"),
        (2, "q6Other", "6b. Other influencing factors"),
        (3, "q7SpiceBlendActivity", "7. Did you participate in creating or tasting the Rasa-balancing spice blend (Masala activity)?"),
        (3, "q8SensoryExperiences", "8. Which tastes or sensory experiences did you notice in your spice blend?"),
        (3, "q9CombiningSpices", "9. What did you notice when combining different spices? (Aroma, taste, intensity or overall experience)"),
        (4, "q10RasaInsight", "10. What is one important insight you gained today about how the six Rasas influence your food choices and overall experience?"),
        (4, "q11SmallChange", "11. What is one small change you would like to make in your everyday eating habits after today's session?"),
        (4, "q12Confidence", "12. After today's session, how confident do you feel about identifying the six Rasas and applying the concept of taste balance in everyday cooking?"),
    ],
    4: [
        (1, "q1BalancedMeal", "1. What do you think makes a meal balanced and complete?"),
        (1, "q2IncludedElements", "2. Which of the following elements do you usually include in your meals?"),
        (1, "q3IncludeMoreOften", "3. What is one element you feel you could include more often in your meals?"),
        (2, "q4EatingPattern", "4. How would you describe your usual eating pattern?"),
        (2, "q5AfterMainMeals", "5. How do you generally feel after your main meals?"),
        (2, "q6BiggestInfluences", "6. What influences your food choices and meal timings the most?"),
        (3, "q7FoodCombinations", "7. Have you noticed certain food combinations that make you feel more comfortable or uncomfortable after eating?"),
        (3, "q8SimplifyOrImprove", "8. What is one way you could simplify or improve your everyday meals?"),
        (4, "q9MealToImprove", "9. Choose one meal from your daily routine that you would like to improve."),
        (4, "q10BalanceChanges", "10. What changes would make this meal more balanced and nourishing?"),
        (4, "q11SpecificChange", "11. What is one specific change you would like to implement in this meal?"),
        (5, "q12FoodPhilosophy", "12. What does mindful and intelligent eating mean to you after today's session?"),
        (5, "q13ConsistentHabits", "13. Which three food habits would you like to practise consistently?"),
        (5, "q14PersonalCommitment", "14. What is one personal commitment you would like to make towards building a healthier relationship with food?"),
    ],
    5: [
        (1, "q1MeaningfulLearnings", "1. What are the three most meaningful learnings you are taking away from this workshop?"),
        (1, "q2PerspectiveChanged", "2. Has your perspective on food, nourishment or your daily lifestyle changed during these five days? If yes, how?"),
        (1, "q3ContinueExploring", "3. Which learning or practice from this workshop would you most like to continue exploring?"),
        (2, "q4BeyondFoodNourishment", "4. Apart from food, what are the three things that contribute most to your overall nourishment and well-being?"),
        (2, "q5DailyLifeAttention", "5. What is one aspect of your daily life that you feel needs more attention to support your overall well-being?"),
        (3, "q6PersonalPrinciples", "6. What are five food or lifestyle principles that you would like to follow in your personal Aahaar Vidhi?"),
        (3, "q7DailyRitual", "7. What small daily ritual would you like to introduce or continue? (Morning ritual, Meal-time ritual, Evening ritual)"),
        (3, "q8ThirtyDayHabits", "8. What three small, realistic habits would you like to commit to over the next 30 days? (Habit 1, Habit 2, Habit 3)"),
        (4, "q9HabitChallenges", "9. What might make it difficult for you to maintain these habits, and how can you make them easier to follow?"),
        (4, "q10ReturnToBalance", "10. When you feel overwhelmed or disconnected from your routine, what will help you return to balance?"),
        (4, "q11NourishSentence", '11. Complete this sentence: "Going forward, I choose to nourish myself by __________."'),
        (5, "q12GratitudeJourney", "12. What is one thing you are grateful for from this five-day journey?"),
        (5, "q13FutureSelfPromise", "13. Write a short message or promise to your future self about the kind of relationship you wish to maintain with food and yourself."),
    ],
}

SIX_TASTES_OPTIONS: List[str] = [
    "Sweet",
    "Sour",
    "Salty",
    "Pungent",
    "Bitter",
    "Astringent",
]

Q3_BODY_PATTERNS_ROWS: List[Tuple[str, str, List[str]]] = [
    (
        "appetite",
        "1. Appetite",
        [
            "Regular and consistent",
            "Varies during the day",
            "Usually low",
            "Usually high",
        ],
    ),
    (
        "digestion",
        "2. Digestion",
        [
            "Generally comfortable",
            "Sometimes uncomfortable",
            "Often uncomfortable",
        ],
    ),
    (
        "energy",
        "3. Energy levels",
        [
            "Consistent energy",
            "Energy fluctuates",
            "Often feel low",
            "Easily feel tired",
        ],
    ),
    (
        "sleep",
        "4. Sleep patterns",
        [
            "Regular and restful",
            "Regular but disturbed",
            "Irregular timings",
            "Difficulty sleeping",
        ],
    ),
    (
        "temperature",
        "5. Temperature preference",
        [
            "Prefer warmth",
            "Prefer coolness",
            "Comfortable with both",
            "Sensitive to temperature changes",
        ],
    ),
]

Q7_FOOD_QUALITIES_CATEGORIES: List[Tuple[str, List[str]]] = [
    ("Temperature", ["Warm foods", "Cool foods"]),
    ("Quantity & heaviness", ["Light foods", "Heavy foods"]),
    ("Texture", ["Soft textures", "Crunchy textures"]),
    ("Taste", ["Mild flavours", "Strong flavours"]),
    ("Consistency", ["Dry preparations", "Moist preparations"]),
    ("Meal style", ["Simple meals", "Elaborate meals"]),
]

QUESTION_OPTIONS: Dict[str, List[str]] = {
    # Day 1
    "q4Factors": [
        "Hunger or physical appetite",
        "Emotions (stress, sadness, happiness, etc.)",
        "Taste and cravings",
        "Social situations or company",
        "Work schedule or lack of time",
        "Habits or routine",
        "Availability and convenience of food",
        "Other",
    ],
    "q5State": [
        "Calm and relaxed",
        "Rushed or hurried",
        "Distracted (phone, TV, work, etc.)",
        "Stressed or anxious",
        "Tired or low in energy",
        "Grateful and content",
        "Eating while multitasking",
        "Other",
    ],
    "q7Digestive": [
        "Balanced and comfortable appetite",
        "Sharp or intense hunger",
        "Diminished or slow hunger cues",
        "Variable or unpredictable digestive capacity",
        "Sense of heaviness or lethargy after eating",
        "Post-meal bloating or abdominal discomfort",
        "Feeling energized, nourished and content after meals",
        "Appetite returning shortly after eating",
        "Daily variations in digestive tendency",
    ],
    "q8Factors": [
        "Nature, quality and quantity of nourishment",
        "Meal timing and routine consistency",
        "Pace of consumption and mastication",
        "Emotional state and mental stress",
        "Sleep patterns and daily regimen",
        "Physical movement and exercise level",
        "Other",
    ],
    # Day 2
    "q1FoodResponse": [
        "Yes, frequently",
        "Sometimes",
        "Rarely",
        "I haven't noticed this before",
    ],
    "q4EmotionEffects": [
        "I tend to eat more",
        "I tend to eat less",
        "I experience cravings",
        "My digestion feels different",
        "I don't notice much difference",
        "Other",
    ],
    "q5PostMealSignals": [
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
    ],
    "q7FoodQualities": [
        opt
        for _, opts in Q7_FOOD_QUALITIES_CATEGORIES
        for opt in opts
    ],
    "q11Confidence": [
        "1 – Not confident yet",
        "2 – Slightly confident",
        "3 – Moderately confident",
        "4 – Very confident",
        "5 – Highly confident",
    ],
    # Day 3
    "q1SixRasas": [
        "Madhura – Sweet",
        "Amla – Sour",
        "Lavana – Salty",
        "Katu – Pungent",
        "Tikta – Bitter",
        "Kashaya – Astringent",
    ],
    "q2EnjoyMost": SIX_TASTES_OPTIONS,
    "q3AvoidOrLess": SIX_TASTES_OPTIONS,
    "q5PostMealFeeling": [
        "Light and energetic",
        "Satisfied and nourished",
        "Calm and relaxed",
        "Heavy or sleepy",
        "Bloated or uncomfortable",
        "Refreshing and active",
        "No noticeable change",
        "Other",
    ],
    "q6InfluencingFactors": [
        "Time of the day",
        "Season or weather",
        "Hunger level",
        "Emotional state (stress, happiness, sadness, etc.)",
        "Physical activity or energy levels",
        "Previous meal",
        "Environment or company",
        "Other",
    ],
    "q7SpiceBlendActivity": [
        "Yes",
        "No",
    ],
    "q8SensoryExperiences": [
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
    ],
    "q12Confidence": [
        "1 – Not confident",
        "2",
        "3",
        "4",
        "5 – Very confident",
    ],
    # Day 4
    "q1BalancedMeal": [
        "Variety of food groups",
        "Appropriate portion sizes",
        "Combination of nutrients",
        "Different tastes and textures",
        "Freshly prepared foods",
        "A combination of all these",
    ],
    "q2IncludedElements": [
        "Staples / Grains",
        "Dal / Protein sources",
        "Cooked vegetables",
        "Raw vegetables / Salad",
        "Healthy fats / Condiments",
        "Curd / Buttermilk / Fermented foods",
    ],
    "q4EatingPattern": [
        "I eat at regular timings.",
        "I sometimes skip meals.",
        "I tend to eat late.",
        "I often eat in a hurry or while distracted.",
    ],
    "q5AfterMainMeals": [
        "Light and energetic",
        "Comfortable and satisfied",
        "Heavy or bloated",
        "Sleepy or sluggish",
        "Still hungry or unsatisfied",
        "It varies depending on the meal.",
    ],
    "q6BiggestInfluences": [
        "Hunger and appetite",
        "Work / Study schedule",
        "Family routines",
        "Cravings or emotions",
        "Food availability",
        "Social occasions",
    ],
    "q7FoodCombinations": [
        "Yes, I have noticed some patterns.",
        "Sometimes.",
        "Not really.",
        "I have never paid attention to this.",
    ],
    "q9MealToImprove": [
        "Breakfast",
        "Lunch",
        "Evening snack",
        "Dinner",
    ],
    "q10BalanceChanges": [
        "Add more vegetables or salad.",
        "Include a protein source.",
        "Improve portion balance.",
        "Choose fresh and seasonal ingredients.",
        "Reduce excess oil, sugar or salt.",
        "Improve variety and texture.",
        "Be more mindful of meal timing.",
    ],
    "q13ConsistentHabits": [
        "Listen to my hunger and fullness cues.",
        "Eat without distractions.",
        "Maintain consistent meal timings.",
        "Prioritise balanced meals over excess.",
        "Include fresh and seasonal foods.",
        "Keep my meals simple and nourishing.",
        "Practise mindful eating.",
    ],
}


# --- Schemas ---
class RegisterSchema(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=6)


class LoginSchema(BaseModel):
    username: Optional[str] = None
    email: Optional[str] = None
    password: str


class ForgotPasswordSchema(BaseModel):
    email: EmailStr
    new_password: str = Field(..., min_length=6)
    confirm_password: Optional[str] = None


class DayResponseSchema(BaseModel):
    day: int = Field(..., ge=1, le=5)
    section: str
    section_number: Optional[int] = Field(default=None, ge=1, le=6)
    answers: Dict[str, Any] = Field(default_factory=dict)


def _empty_day_sections(day_num: int) -> Dict[str, Dict[str, Any]]:
    sec_map = DAY_SECTIONS.get(day_num)
    if sec_map:
        return {
            str(num): {"title": title, "answers": {}}
            for num, title in sec_map.items()
        }
    return {}


def _resolve_section_key(payload: DayResponseSchema) -> str:
    if payload.section_number is not None:
        return str(payload.section_number)
    sec_map = DAY_SECTIONS.get(payload.day, {})
    for num, title in sec_map.items():
        if title.lower() == payload.section.strip().lower():
            return str(num)
    digits = "".join(ch for ch in payload.section.split("–")[0] if ch.isdigit())
    return digits if digits else "1"


def _format_answer_value(val: Any) -> str:
    if val is None:
        return ""
    if isinstance(val, list):
        return ", ".join(str(item) for item in val if str(item).strip())
    if isinstance(val, dict):
        return "; ".join(f"{k}: {v}" for k, v in val.items() if str(v).strip())
    return str(val).strip()


def _is_answered_value(val: Any) -> bool:
    if val is None:
        return False
    if isinstance(val, (list, tuple, set)):
        return any(_is_answered_value(item) for item in val)
    if isinstance(val, dict):
        return any(_is_answered_value(v) for v in val.values())
    text = str(val).strip()
    return text != "" and text not in {"—", "-", "nan", "None", "null"}


def _core_question_keys_for_day(day_num: int) -> List[str]:
    return [
        key
        for _, key, _ in DAY_QUESTIONS.get(day_num, [])
        if not key.endswith("Other")
    ]


def _count_answered_core_questions(day_num: int, doc: Optional[Dict[str, Any]]) -> Tuple[int, int]:
    """Return (answered_count, total_core_questions) for a day."""
    core_keys = _core_question_keys_for_day(day_num)
    total_q = len(core_keys)
    if not doc or total_q == 0:
        return 0, total_q

    merged: Dict[str, Any] = {}
    if isinstance(doc.get("answers"), dict):
        merged.update(doc["answers"])
    sections_map = doc.get("sections")
    if isinstance(sections_map, dict):
        for sec in sections_map.values():
            if isinstance(sec, dict) and isinstance(sec.get("answers"), dict):
                for k, v in sec["answers"].items():
                    merged.setdefault(k, v)

    answered = sum(1 for key in core_keys if _is_answered_value(merged.get(key)))
    return answered, total_q


def _extract_day_qa_rows(day_num: int, doc: Optional[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Return structured question-and-answer rows for a given day."""
    sections_map = (doc or {}).get("sections") or {}
    flat_answers = dict((doc or {}).get("answers") or {})

    for sec_info in sections_map.values():
        if isinstance(sec_info, dict) and isinstance(sec_info.get("answers"), dict):
            for k, v in sec_info["answers"].items():
                flat_answers.setdefault(k, v)

    rows: List[Dict[str, Any]] = []
    configured_questions = DAY_QUESTIONS.get(day_num)
    sec_titles = DAY_SECTIONS.get(day_num, {})

    if configured_questions:
        seen_keys = set()
        for sec_num, key, question in configured_questions:
            seen_keys.add(key)
            sec_ans = (sections_map.get(str(sec_num)) or {}).get("answers") or {}
            raw_val = sec_ans.get(key, flat_answers.get(key, ""))
            rows.append({
                "day": day_num,
                "day_title": DAY_TITLES.get(day_num, f"Day {day_num}"),
                "section_number": sec_num,
                "section_title": sec_titles.get(sec_num, f"Section {sec_num}"),
                "question_key": key,
                "question": question,
                "answer": _format_answer_value(raw_val),
            })

        for extra_key, extra_val in flat_answers.items():
            if extra_key not in seen_keys:
                rows.append({
                    "day": day_num,
                    "day_title": DAY_TITLES.get(day_num, f"Day {day_num}"),
                    "section_number": 0,
                    "section_title": "Additional Responses",
                    "question_key": extra_key,
                    "question": extra_key,
                    "answer": _format_answer_value(extra_val),
                })
    else:
        for key, val in flat_answers.items():
            rows.append({
                "day": day_num,
                "day_title": DAY_TITLES.get(day_num, f"Day {day_num}"),
                "section_number": 1,
                "section_title": f"Day {day_num} Reflections",
                "question_key": key,
                "question": key,
                "answer": _format_answer_value(val),
            })

    return rows


def _build_txt_export(header_title: str, user_records: List[Dict[str, Any]]) -> str:
    lines: List[str] = [
        "=" * 78,
        header_title,
        f"Generated At (UTC): {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')}",
        "=" * 78,
        "",
    ]

    for rec in user_records:
        lines.append("-" * 78)
        lines.append(f"User Name : {rec.get('full_name') or 'N/A'}")
        lines.append(f"User Email: {rec.get('user_email') or 'N/A'}")
        lines.append("-" * 78)

        for day_block in rec.get("days", []):
            lines.append(f"\n[Day {day_block['day']}: {day_block['day_title']}]")
            current_sec = None
            for item in day_block.get("qa_rows", []):
                q_key = item.get("question_key", "")
                ans_val = (item.get("answer") or "").strip()

                # Skip optional "Other" follow-up rows if blank
                if q_key.endswith("Other") and not ans_val:
                    continue

                if item["section_title"] != current_sec:
                    current_sec = item["section_title"]
                    lines.append(f"\n  -- {current_sec} --")

                lines.append(f"\n  Q: {item['question']}")

                selected_set = {opt.strip() for opt in ans_val.split(",") if opt.strip()}
                if q_key == "q3Patterns":
                    selected_map: Dict[str, str] = {}
                    for part in ans_val.split(";"):
                        if ":" in part:
                            k_part, v_part = part.split(":", 1)
                            selected_map[k_part.strip()] = v_part.strip()
                    lines.append("  Options:")
                    for row_key, row_label, opts in Q3_BODY_PATTERNS_ROWS:
                        lines.append(f"    {row_label}:")
                        chosen = selected_map.get(row_key, "")
                        for opt in opts:
                            mark = "[x]" if chosen == opt else "[ ]"
                            lines.append(f"      {mark} {opt}")
                elif q_key == "q7FoodQualities":
                    lines.append("  Options:")
                    for category, opts in Q7_FOOD_QUALITIES_CATEGORIES:
                        lines.append(f"    {category}:")
                        for opt in opts:
                            mark = "[x]" if opt in selected_set else "[ ]"
                            lines.append(f"      {mark} {opt}")
                else:
                    options = QUESTION_OPTIONS.get(q_key)
                    if options:
                        lines.append("  Options:")
                        for opt in options:
                            is_checked = (
                                opt in selected_set
                                or (
                                    q_key in {"q11Confidence", "q12Confidence"}
                                    and ans_val
                                    and opt.startswith(f"{ans_val} ")
                                )
                            )
                            mark = "[x]" if is_checked else "[ ]"
                            lines.append(f"    {mark} {opt}")

                if ans_val:
                    lines.append(f"  A: {ans_val}")
                else:
                    lines.append("  A:")
                    lines.append("")
                    lines.append("")
                    lines.append("")
                    lines.append("")
        lines.append("")

    return "\n".join(lines)


def _build_excel_export(sheet_title: str, user_records: List[Dict[str, Any]]) -> bytes:
    wb = Workbook()
    wb.remove(wb.active)

    day_numbers: List[int] = []
    day_titles_map: Dict[int, str] = {}
    for rec in user_records:
        for day_block in rec.get("days", []):
            d_num = int(day_block["day"])
            if (day_block.get("qa_rows") or day_block.get("has_responses")) and d_num not in day_titles_map:
                day_numbers.append(d_num)
                day_titles_map[d_num] = day_block.get("day_title") or DAY_TITLES.get(d_num, f"Day {d_num}")

    if not day_numbers:
        day_numbers = [1]
        day_titles_map[1] = DAY_TITLES.get(1, "Day 1")

    title_fill = PatternFill(start_color="232618", end_color="232618", fill_type="solid")
    title_font = Font(color="F6EFE2", bold=True, size=13)

    user_banner_fill = PatternFill(start_color="DFD1B7", end_color="DFD1B7", fill_type="solid")
    user_banner_font = Font(color="232618", bold=True, size=11)

    table_header_fill = PatternFill(start_color="2F482B", end_color="2F482B", fill_type="solid")
    table_header_font = Font(color="F7F6F1", bold=True, size=10)

    zebra_fill = PatternFill(start_color="FAF6EE", end_color="FAF6EE", fill_type="solid")
    white_fill = PatternFill(start_color="FFFFFF", end_color="FFFFFF", fill_type="solid")

    section_font = Font(color="2F482B", bold=True, size=10)
    question_font = Font(color="232618", bold=False, size=10)
    answer_font = Font(color="161810", bold=False, size=10)
    muted_font = Font(color="7A7467", italic=True, size=10)

    thin_side = Side(style="thin", color="D5C7B2")
    cell_border = Border(left=thin_side, right=thin_side, top=thin_side, bottom=thin_side)

    for d_num in day_numbers:
        tab_name = f"Day {d_num}"
        ws = wb.create_sheet(title=tab_name)
        ws.views.sheetView[0].showGridLines = True

        ws.merge_cells("A1:C1")
        ws["A1"] = f"AAHAAR VIDHI — DAY {d_num}: {day_titles_map[d_num].upper()}"
        ws["A1"].fill = title_fill
        ws["A1"].font = title_font
        ws["A1"].alignment = Alignment(horizontal="left", vertical="center", indent=1)
        ws.row_dimensions[1].height = 28

        current_row = 3

        for rec in user_records:
            full_name = rec.get("full_name") or "Learner"
            user_email = rec.get("user_email") or ""

            day_block = next(
                (db_item for db_item in rec.get("days", []) if int(db_item["day"]) == d_num),
                None,
            )
            qa_rows = (day_block or {}).get("qa_rows", [])

            visible_rows = [
                item
                for item in qa_rows
                if not (item["question_key"].endswith("Other") and not item["answer"])
            ]

            ws.merge_cells(start_row=current_row, start_column=1, end_row=current_row, end_column=3)
            banner_cell = ws.cell(
                row=current_row,
                column=1,
                value=f"Learner: {full_name}    |    Email: {user_email}",
            )
            banner_cell.fill = user_banner_fill
            banner_cell.font = user_banner_font
            banner_cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
            for c in range(1, 4):
                ws.cell(row=current_row, column=c).border = cell_border
            ws.row_dimensions[current_row].height = 24
            current_row += 1

            for col_idx, h_text in enumerate(["Section", "Question", "Answer"], start=1):
                h_cell = ws.cell(row=current_row, column=col_idx, value=h_text)
                h_cell.fill = table_header_fill
                h_cell.font = table_header_font
                h_cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
                h_cell.border = cell_border
            ws.row_dimensions[current_row].height = 22
            current_row += 1

            if not visible_rows:
                ws.merge_cells(start_row=current_row, start_column=1, end_row=current_row, end_column=3)
                empty_cell = ws.cell(
                    row=current_row,
                    column=1,
                    value=f"No questions or responses recorded for Day {d_num} yet.",
                )
                empty_cell.font = muted_font
                empty_cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
                for c in range(1, 4):
                    ws.cell(row=current_row, column=c).border = cell_border
                ws.row_dimensions[current_row].height = 20
                current_row += 2
                continue

            last_section = None
            for idx, item in enumerate(visible_rows):
                row_fill = zebra_fill if idx % 2 == 1 else white_fill
                sec_title = item["section_title"]

                display_section = sec_title if sec_title != last_section else ""
                last_section = sec_title

                ans_text = item["answer"] if item["answer"] else "—"

                c_sec = ws.cell(row=current_row, column=1, value=display_section)
                c_q = ws.cell(row=current_row, column=2, value=item["question"])
                c_a = ws.cell(row=current_row, column=3, value=ans_text)

                c_sec.font = section_font
                c_q.font = question_font
                c_a.font = answer_font if item["answer"] else muted_font

                for cell in (c_sec, c_q, c_a):
                    cell.fill = row_fill
                    cell.border = cell_border
                    cell.alignment = Alignment(vertical="top", wrap_text=True)

                max_lines = max(
                    1,
                    len(item["question"]) // 58 + 1,
                    len(ans_text) // 52 + 1,
                )
                ws.row_dimensions[current_row].height = max(22, max_lines * 16)
                current_row += 1

            current_row += 1

        ws.column_dimensions["A"].width = 36
        ws.column_dimensions["B"].width = 62
        ws.column_dimensions["C"].width = 56
        ws.freeze_panes = "A2"

    buf = BytesIO()
    wb.save(buf)
    buf.seek(0)
    return buf.getvalue()


# --- Auth Endpoints ---
@app.post("/api/auth/register", status_code=status.HTTP_201_CREATED)
async def register(user: RegisterSchema):
    normalized_email = user.email.lower().strip()
    existing = await db.users.find_one({"email": normalized_email})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

    clean_name = user.full_name.strip()
    now = datetime.now(timezone.utc)

    await db.users.insert_one({
        "full_name": clean_name,
        "email": normalized_email,
        "password_hash": hash_password(user.password),
        "created_at": now,
    })

    token = create_access_token({"sub": normalized_email, "role": "user"})
    return {
        "message": "Registration successful",
        "access_token": token,
        "token_type": "bearer",
        "role": "user",
        "user": {"full_name": clean_name, "email": normalized_email, "role": "user"},
    }


@app.post("/api/auth/login")
async def login(creds: LoginSchema):
    raw_identifier = (creds.username or creds.email or "").strip().lower()

    if raw_identifier == ADMIN_USERNAME:
        if creds.password != ADMIN_PASSWORD:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid admin credentials",
            )
        token = create_access_token({"sub": ADMIN_USERNAME, "role": "admin"})
        return {
            "access_token": token,
            "token_type": "bearer",
            "role": "admin",
            "user": {
                "full_name": "Administrator",
                "username": ADMIN_USERNAME,
                "email": ADMIN_USERNAME,
                "role": "admin",
            },
        }

    user = await db.users.find_one({"email": raw_identifier})
    if not user or not verify_password(creds.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    token = create_access_token({"sub": user["email"], "role": "user"})
    return {
        "access_token": token,
        "token_type": "bearer",
        "role": "user",
        "user": {
            "full_name": user["full_name"],
            "email": user["email"],
            "role": "user",
        },
    }


@app.post("/api/auth/forgot-password")
async def forgot_password(payload: ForgotPasswordSchema):
    normalized_email = payload.email.lower().strip()

    if normalized_email == ADMIN_USERNAME:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Admin password reset is managed through environment settings.",
        )

    if payload.confirm_password is not None and payload.new_password != payload.confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwords do not match.",
        )

    user = await db.users.find_one({"email": normalized_email})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No account found with that email address.",
        )

    await db.users.update_one(
        {"email": normalized_email},
        {
            "$set": {
                "password_hash": hash_password(payload.new_password),
                "updated_at": datetime.now(timezone.utc),
            }
        },
    )

    return {
        "message": "Password updated successfully. You can now sign in with your new password.",
    }


@app.get("/api/auth/me")
async def get_me(session: Dict[str, Any] = Depends(get_current_session)):
    if session.get("role") == "admin":
        return {
            "user": {
                "full_name": "Administrator",
                "username": session["sub"],
                "email": session["sub"],
                "role": "admin",
            }
        }

    user = await db.users.find_one(
        {"email": session["sub"]},
        {"_id": 0, "password_hash": 0},
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )
    user["role"] = "user"
    return {"user": user}


# --- Workbook Persistence Endpoints (Protected) ---
@app.post("/api/workbook/save")
async def save_workbook_response(
    payload: DayResponseSchema,
    user_email: str = Depends(get_current_user),
):
    sec_key = _resolve_section_key(payload)
    valid_secs = DAY_SECTIONS.get(payload.day, {})
    if valid_secs and sec_key not in {str(k) for k in valid_secs}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Day {payload.day} supports sections 1 through {len(valid_secs)}",
        )

    existing_doc = await db.responses.find_one(
        {"user_email": user_email, "day": payload.day},
        {"_id": 0},
    )

    sections_data = _empty_day_sections(payload.day)
    if existing_doc and isinstance(existing_doc.get("sections"), dict):
        for k, v in existing_doc["sections"].items():
            sections_data[str(k)] = v

    merged_answers = dict(existing_doc.get("answers", {})) if existing_doc else {}
    merged_answers.update(payload.answers)

    sections_data[sec_key] = {
        "title": payload.section,
        "answers": payload.answers,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }

    now = datetime.now(timezone.utc)
    await db.responses.update_one(
        {"user_email": user_email, "day": payload.day},
        {
            "$set": {
                "user_email": user_email,
                "day": payload.day,
                "section": payload.section,
                "active_section": int(sec_key) if sec_key.isdigit() else 1,
                "sections": sections_data,
                "answers": merged_answers,
                "updated_at": now,
            },
            "$setOnInsert": {
                "created_at": now,
            },
        },
        upsert=True,
    )

    return {
        "status": "saved",
        "day": payload.day,
        "section": payload.section,
        "section_number": int(sec_key) if sec_key.isdigit() else 1,
        "sections": sections_data,
        "answers": merged_answers,
    }


@app.get("/api/workbook/day/{day_num}")
async def get_day_responses(
    day_num: int,
    user_email: str = Depends(get_current_user),
):
    if day_num < 1 or day_num > 5:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Day must be between 1 and 5",
        )

    doc = await db.responses.find_one(
        {"user_email": user_email, "day": day_num},
        {"_id": 0},
    )

    sections_data = _empty_day_sections(day_num)
    if doc and isinstance(doc.get("sections"), dict):
        for k, v in doc["sections"].items():
            sections_data[str(k)] = v

    if doc and doc.get("answers") and not (doc.get("sections") or {}).get("1", {}).get("answers"):
        default_title = DAY_SECTIONS.get(day_num, {}).get(1, f"Day {day_num} – Section 1")
        sections_data["1"] = {
            "title": default_title,
            "answers": doc["answers"],
        }

    return {
        "day": day_num,
        "section": doc.get("section") if doc else None,
        "active_section": doc.get("active_section", 1) if doc else 1,
        "sections": sections_data,
        "answers": doc.get("answers", {}) if doc else {},
        "updated_at": doc.get("updated_at") if doc else None,
    }


@app.get("/api/workbook/day/{day_num}/sheet-download")
async def download_day_questions_sheet(
    day_num: int,
    format: str = Query(default="txt", pattern="^(txt|xlsx)$"),
    user_email: str = Depends(get_current_user),
):
    """Download all sections and questions for a day (with current user's saved answers if any)."""
    if day_num < 1 or day_num > 5:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Day must be between 1 and 5",
        )

    user_doc = await db.users.find_one({"email": user_email}, {"_id": 0, "password_hash": 0})
    resp_doc = await db.responses.find_one({"user_email": user_email, "day": day_num}, {"_id": 0})

    record = {
        "full_name": (user_doc or {}).get("full_name", user_email),
        "user_email": user_email,
        "days": [
            {
                "day": day_num,
                "day_title": DAY_TITLES.get(day_num, f"Day {day_num}"),
                "has_responses": resp_doc is not None,
                "qa_rows": _extract_day_qa_rows(day_num, resp_doc),
            }
        ],
    }

    if format == "xlsx":
        content = _build_excel_export(f"Day {day_num} Sheet", [record])
        return StreamingResponse(
            BytesIO(content),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={
                "Content-Disposition": f'attachment; filename="aahaar_vidhi_day_{day_num}.xlsx"'
            },
        )

    txt_content = _build_txt_export(
        f"AAHAAR VIDHI – DAY {day_num} ({DAY_TITLES.get(day_num, '')})",
        [record],
    )
    return StreamingResponse(
        BytesIO(txt_content.encode("utf-8")),
        media_type="text/plain; charset=utf-8",
        headers={
            "Content-Disposition": f'attachment; filename="aahaar_vidhi_day_{day_num}.txt"'
        },
    )


# --- Admin Endpoints ---
@app.get("/api/admin/users")
async def admin_list_users(_: str = Depends(get_current_admin)):
    users: List[Dict[str, Any]] = []
    user_emails: List[str] = []

    cursor = db.users.find({}, {"_id": 0, "password_hash": 0}).sort("created_at", 1)
    async for u in cursor:
        email = (u.get("email") or "").lower()
        if email:
            user_emails.append(email)

    responses_by_email: Dict[str, Dict[int, Dict[str, Any]]] = {}
    async for r in db.responses.find({}, {"_id": 0}):
        em = (r.get("user_email") or "").lower()
        day_val = r.get("day")
        if em and day_val is not None:
            responses_by_email.setdefault(em, {})[int(day_val)] = r

    day_counts: Dict[int, Dict[str, int]] = {
        d_num: {"completed": 0, "in_progress": 0, "not_started": 0}
        for d_num in range(1, 6)
    }

    for em in user_emails:
        user_days_map = responses_by_email.get(em, {})
        completed_days: List[int] = []

        for d_num in range(1, 6):
            answered_count, total_q = _count_answered_core_questions(d_num, user_days_map.get(d_num))
            if total_q > 0 and answered_count >= total_q:
                day_counts[d_num]["completed"] += 1
                completed_days.append(d_num)
            elif answered_count > 0:
                day_counts[d_num]["in_progress"] += 1
            else:
                day_counts[d_num]["not_started"] += 1

        # Fetch user record in order
        users.append({"email": em, "days_completed": completed_days})

    # Re-attach full_name and created_at cleanly in registration order
    user_meta_map: Dict[str, Dict[str, Any]] = {}
    cursor_meta = db.users.find({}, {"_id": 0, "password_hash": 0}).sort("created_at", 1)
    async for u in cursor_meta:
        em = (u.get("email") or "").lower()
        if em:
            user_meta_map[em] = u

    enriched_users: List[Dict[str, Any]] = []
    for item in users:
        em = item["email"]
        meta = user_meta_map.get(em, {})
        enriched_users.append({
            "full_name": meta.get("full_name", ""),
            "email": em,
            "created_at": meta.get("created_at"),
            "days_completed": item["days_completed"],
        })

    total_users = len(enriched_users)
    day_stats: List[Dict[str, Any]] = []
    for d_num in range(1, 6):
        _, total_q = _count_answered_core_questions(d_num, None)
        comp = day_counts[d_num]["completed"]
        in_prog = day_counts[d_num]["in_progress"]
        not_start = day_counts[d_num]["not_started"]
        rate = round((comp / total_users) * 100, 1) if total_users > 0 else 0.0
        day_stats.append({
            "day": d_num,
            "title": DAY_TITLES.get(d_num, f"Day {d_num}"),
            "total_questions": total_q,
            "completed_users": comp,
            "in_progress_users": in_prog,
            "not_started_users": not_start,
            "total_users": total_users,
            "completion_rate": rate,
        })

    return {
        "total_users": total_users,
        "users": enriched_users,
        "day_stats": day_stats,
    }


@app.get("/api/admin/responses")
async def admin_get_responses(
    day: Optional[int] = Query(default=None, ge=1, le=5),
    user_email: Optional[str] = Query(default=None),
    _: str = Depends(get_current_admin),
):
    user_filter: Dict[str, Any] = {}
    if user_email:
        user_filter["email"] = user_email.strip().lower()

    users_map: Dict[str, str] = {}
    async for u in db.users.find(user_filter, {"_id": 0, "password_hash": 0}):
        users_map[(u.get("email") or "").lower()] = u.get("full_name", "")

    resp_filter: Dict[str, Any] = {}
    if day is not None:
        resp_filter["day"] = day
    if user_email:
        resp_filter["user_email"] = user_email.strip().lower()

    docs_by_user: Dict[str, Dict[int, Dict[str, Any]]] = {}
    async for d in db.responses.find(resp_filter, {"_id": 0}):
        em = (d.get("user_email") or "").lower()
        docs_by_user.setdefault(em, {})[int(d["day"])] = d

    target_days = [day] if day is not None else [1, 2, 3, 4, 5]
    all_emails = sorted(set(users_map.keys()) | set(docs_by_user.keys()))

    records: List[Dict[str, Any]] = []
    for em in all_emails:
        day_blocks = []
        for d_num in target_days:
            r_doc = docs_by_user.get(em, {}).get(d_num)
            day_blocks.append({
                "day": d_num,
                "day_title": DAY_TITLES.get(d_num, f"Day {d_num}"),
                "has_responses": r_doc is not None,
                "updated_at": r_doc.get("updated_at") if r_doc else None,
                "qa_rows": _extract_day_qa_rows(d_num, r_doc),
            })
        records.append({
            "user_email": em,
            "full_name": users_map.get(em) or em,
            "days": day_blocks,
        })

    return {
        "total_users": len(records),
        "day_filter": day if day is not None else "all",
        "records": records,
    }


@app.get("/api/admin/export")
async def admin_export_responses(
    format: str = Query(default="txt", pattern="^(txt|xlsx)$"),
    day: str = Query(default="all"),
    user_email: Optional[str] = Query(default=None),
    _: str = Depends(get_current_admin),
):
    parsed_day: Optional[int] = None
    if day.lower() != "all":
        try:
            parsed_day = int(day)
        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="day must be 'all' or a number between 1 and 5",
            )
        if parsed_day < 1 or parsed_day > 5:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="day must be between 1 and 5",
            )

    payload = await admin_get_responses(day=parsed_day, user_email=user_email, _=ADMIN_USERNAME)
    records = payload["records"]
    day_label = f"day_{parsed_day}" if parsed_day is not None else "all_days"
    user_slug = f"_{user_email.strip().lower().replace('@', '_at_').replace('.', '_')}" if user_email else ""
    filename_base = f"aahaar_vidhi_admin_{day_label}{user_slug}"

    if format == "xlsx":
        xlsx_bytes = _build_excel_export(
            f"Day {parsed_day} Answers" if parsed_day is not None else "All Days Answers",
            records,
        )
        return StreamingResponse(
            BytesIO(xlsx_bytes),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={
                "Content-Disposition": f'attachment; filename="{filename_base}.xlsx"'
            },
        )

    header = (
        f"AAHAAR VIDHI ADMIN EXPORT – DAY {parsed_day}"
        if parsed_day is not None
        else "AAHAAR VIDHI ADMIN EXPORT – ALL DAYS (1–5)"
    )
    txt_str = _build_txt_export(header, records)
    return StreamingResponse(
        BytesIO(txt_str.encode("utf-8")),
        media_type="text/plain; charset=utf-8",
        headers={
            "Content-Disposition": f'attachment; filename="{filename_base}.txt"'
        },
    )