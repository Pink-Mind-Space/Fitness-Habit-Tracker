import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Papa from "papaparse";

const JOURNAL_SCORE = 1;
const HABIT_SCORE = 3;
const CLASS_SCORE = 5;
const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HABIT_CATEGORIES = [
  { id: "mind-breath", label: "Mind & Breath" },
  { id: "sleep-better", label: "Sleep Better" },
  { id: "movement", label: "Movement" },
  { id: "nutrition", label: "Nutrition" },
  { id: "detox-wellbeing", label: "Detox and Wellbeing" },
];
const HABIT_LIBRARY = [
  {
    id: "morning-pranayama",
    title: "Morning Pranayama",
    category: "mind-breath",
    unitType: "duration",
    unit: "Mins",
    question: "How long would you like to practice?",
    whyPick:
      "Ten minutes of pranayama in the morning activates your calm parasympathetic state.",
    protocol:
      "Sit comfortably, observe natural breath for 2 minutes, then practice Anulom Vilom.",
  },
  {
    id: "evening-meditation",
    title: "Evening Meditation",
    category: "mind-breath",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days a week can you commit?",
    whyPick:
      "Brief daily meditation reduces rumination and improves emotional regulation.",
    protocol:
      "Practice 10 minutes before bed: notice breath, return attention gently when distracted.",
  },
  {
    id: "breathwork-session",
    title: "Breathwork Session",
    category: "mind-breath",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days per week?",
    whyPick: "Breathwork quickly shifts your body from stress to calm and focus.",
    protocol:
      "Choose a goal and technique: 4-7-8 for calm, Kapalabhati for energy, Bhramari for sleep.",
  },
  {
    id: "post-exercise-stillness",
    title: "Post-Exercise Stillness",
    category: "mind-breath",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days per week?",
    whyPick:
      "The post-class window is ideal for nervous system regulation and emotional integration.",
    protocol:
      "Stay still for 5 minutes after class, eyes closed, with slow extended exhales.",
  },
  {
    id: "morning-intention-setting",
    title: "Morning Intention Setting",
    category: "mind-breath",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days per week?",
    whyPick:
      "Daily intention-setting improves aligned decision making and lowers reactivity.",
    protocol:
      "Before phone use, ask: What do I want today to feel like? Write one intention line.",
  },
  {
    id: "daily-journaling",
    title: "Daily Journaling",
    category: "mind-breath",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How often would you like to write?",
    whyPick:
      "Expressive writing lowers anxiety and supports emotional processing over time.",
    protocol:
      "Write at a fixed time; even a short entry counts as successful completion.",
  },
  {
    id: "no-screens-before-bed",
    title: "No Screens 1 Hour Before Bed",
    category: "sleep-better",
    unitType: "duration",
    unit: "Hrs",
    question: "How long before bedtime?",
    whyPick: "Reducing blue light at night helps melatonin and faster sleep onset.",
    protocol:
      "Set a nightly screens-off alarm and switch to offline wind-down activities.",
  },
  {
    id: "seven-hours-sleep",
    title: "7 Hours of Sleep",
    category: "sleep-better",
    unitType: "time",
    unit: "Clock Time",
    question: "When do you want to go to sleep?",
    whyPick: "Consistent sleep quantity supports cognition, immunity, and recovery.",
    protocol:
      "Use bedtime and wake alarms; optimize room darkness, temperature, and phone distance.",
  },
  {
    id: "fixed-bedtime",
    title: "Sleep at a fixed time every night",
    category: "sleep-better",
    unitType: "time",
    unit: "Clock Time",
    question: "What's your target bedtime?",
    whyPick: "Circadian stability improves energy, hormone rhythm, and sleep depth.",
    protocol:
      "Pick one realistic bedtime and begin wind-down 30 minutes earlier every night.",
  },
  {
    id: "no-caffeine-after-2pm",
    title: "No Caffeine After 2pm",
    category: "sleep-better",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days per week?",
    whyPick: "Late caffeine delays sleep pressure and reduces sleep quality.",
    protocol:
      "Gradually move your last caffeine earlier until 2pm; replace with herbal drinks.",
  },
  {
    id: "last-meal-before-bed",
    title: "Last Meal 3 Hours Before Bedtime",
    category: "sleep-better",
    unitType: "time",
    unit: "Clock Time",
    question: "Target dinner cutoff time?",
    whyPick: "Earlier dinners improve digestion and nighttime recovery.",
    protocol:
      "Set dinner cutoff as bedtime minus 3 hours; shift earlier gradually if needed.",
  },
  {
    id: "wind-down-stretch",
    title: "Wind-Down Stretch",
    category: "sleep-better",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days per week?",
    whyPick: "Gentle night stretching lowers tension, heart rate, and sleep latency.",
    protocol:
      "Do a 10-minute dim-light sequence: Child's Pose, Twist, Forward Fold, Savasana.",
  },
  {
    id: "evening-yoga-nidra",
    title: "Evening Yoga Nidra Class",
    category: "sleep-better",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days per week?",
    whyPick: "Yoga Nidra deeply restores the nervous system and supports sleep quality.",
    protocol:
      "Book evening class, lie in Savasana, and follow guided body scan and breath cues.",
  },
  {
    id: "one-shvasa-class-daily",
    title: "Attend One Shvasa Class Daily",
    category: "movement",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Daily class attendance strengthens movement memory and long-term consistency.",
    protocol:
      "Book today's class early and prioritize the most realistic session length.",
  },
  {
    id: "morning-stretch",
    title: "Morning Stretch",
    category: "movement",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick: "Morning mobility resets joints and reduces stiffness from overnight stillness.",
    protocol:
      "Do a 10-minute sequence: knee hugs, twists, cat-cow, forward fold, full-body reach.",
  },
  {
    id: "daily-step-count",
    title: "Daily Step Count",
    category: "movement",
    unitType: "duration",
    unit: "Steps",
    question: "What is your step count?",
    whyPick: "Consistent walking improves cardiovascular, metabolic, and mental health.",
    protocol:
      "Set a realistic step goal and increase gradually while embedding walking into daily routines.",
  },
  {
    id: "morning-surya-namaskar",
    title: "Morning Surya Namaskar",
    category: "movement",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Surya Namaskar improves mobility, strength, and cardiovascular readiness.",
    protocol:
      "Begin with 3 rounds, then build over time; use guided classes while learning form.",
  },
  {
    id: "strength-training",
    title: "Strength Training Session",
    category: "movement",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Resistance training protects muscle mass, metabolism, and glucose regulation.",
    protocol:
      "Start with 2 sessions per week and keep rest days between same muscle groups.",
  },
  {
    id: "advanced-asana-attempt",
    title: "One Advanced Asana Attempt",
    category: "movement",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Deliberate practice outside comfort zone accelerates pose progression.",
    protocol:
      "Spend 5 focused minutes daily on one challenging pose after warm-up.",
  },
  {
    id: "drink-more-water",
    title: "Drink More Water",
    category: "nutrition",
    unitType: "duration",
    unit: "Liters",
    question: "How many liters?",
    whyPick:
      "Hydration supports energy, digestion, cognition, and cellular recovery.",
    protocol:
      "Front-load hydration in the morning and spread remaining intake across structured intervals.",
  },
  {
    id: "no-refined-sugar",
    title: "No Refined Sugar",
    category: "nutrition",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days will you avoid sugar?",
    whyPick:
      "Reducing refined sugar lowers inflammation, cravings, and blood sugar instability.",
    protocol:
      "Audit hidden sugars, remove home triggers, and use whole-food sweet alternatives.",
  },
  {
    id: "no-processed-food",
    title: "No Packaged or Processed Food",
    category: "nutrition",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Lowering ultra-processed foods supports heart, gut, and cognitive health.",
    protocol:
      "Use a simple ingredient rule and prep staple whole-food meals weekly.",
  },
  {
    id: "homemade-meals",
    title: "Eat Only Homemade Meals",
    category: "nutrition",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Home-cooked meals reduce sugar/fat intake and improve nutritional control.",
    protocol:
      "Start with one high-risk meal and expand with a simple weekly meal rotation.",
  },
  {
    id: "protein-every-meal",
    title: "Protein in Every Meal",
    category: "nutrition",
    unitType: "duration",
    unit: "Gram",
    question: "How many grams per meal?",
    whyPick:
      "Protein improves satiety, recovery, and daily energy stability.",
    protocol:
      "Include one clear protein source in each meal and track baseline intake first.",
  },
  {
    id: "no-food-after-8pm",
    title: "No Food After 8pm",
    category: "nutrition",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Earlier meal timing improves digestion, sleep quality, and metabolic alignment.",
    protocol:
      "Move dinner earlier in small steps and define approved late-night fallback options.",
  },
  {
    id: "one-probiotic-daily",
    title: "One Probiotic Daily",
    category: "nutrition",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Daily probiotics support gut health, immunity, and mood-related neurotransmitters.",
    protocol:
      "Use curd/chaas/kefir with meals consistently; avoid heating probiotic foods.",
  },
  {
    id: "warm-lemon-jeera-water",
    title: "Warm Lemon or Jeera Water First Thing",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Morning warm hydration supports digestion and steady metabolic activation.",
    protocol:
      "Drink warm lemon or jeera water within minutes of waking before other beverages.",
  },
  {
    id: "oil-pulling",
    title: "Oil Pulling",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Oil pulling supports oral bacteria balance, plaque reduction, and gum health.",
    protocol:
      "Swish 1 tbsp sesame/coconut oil for 10 minutes, then spit and rinse.",
  },
  {
    id: "abhyanga",
    title: "Abhyanga - Self Oil Massage",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Self oil massage deeply nourishes skin, joints, and nervous system calm.",
    protocol:
      "Warm suitable oil, massage with upward strokes, rest 10-15 minutes, then shower.",
  },
  {
    id: "morning-sunlight",
    title: "10 Minutes of Morning Sunlight",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "How many days in a week?",
    whyPick:
      "Morning natural light anchors circadian rhythm, energy, and sleep timing.",
    protocol:
      "Get outdoor light within 30 minutes of waking for at least 10 minutes.",
  },
  {
    id: "no-smoking",
    title: "No Smoking",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "Smoke-free days per week?",
    whyPick:
      "Quitting smoking quickly improves respiratory, vascular, and recovery outcomes.",
    protocol:
      "Prepare trigger replacements, set accountability, and use breathwork during cravings.",
  },
  {
    id: "no-alcohol",
    title: "No Alcohol",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "Alcohol-free days per week?",
    whyPick:
      "Reducing alcohol improves sleep architecture, heart rate recovery, and mood stability.",
    protocol:
      "Track alcohol-free days and replace evening/social rituals with structured alternatives.",
  },
  {
    id: "no-caffeine",
    title: "No Caffeine",
    category: "detox-wellbeing",
    unitType: "frequency",
    unit: "Days per Week",
    question: "Caffeine-free days per week?",
    whyPick:
      "Lowering caffeine dependence stabilizes energy and restores natural sleep pressure.",
    protocol:
      "Taper gradually and swap each removed cup with non-caffeinated alternatives.",
  },
];

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getEmptyDayProgress = () => ({
  habits: 0,
  classes: 0,
  journals: 0,
});

const hashSeed = (value) =>
  [...value].reduce((accumulator, character) => accumulator + character.charCodeAt(0), 0);

const getTaskDueCount = ({ count, period }, date, seed) => {
  const safeCount = Math.max(0, Number(count) || 0);
  if (safeCount === 0) return 0;

  if (period === "day") {
    return safeCount;
  }

  if (period === "week") {
    const slots = 7;
    const base = Math.floor(safeCount / slots);
    const remainder = safeCount % slots;
    if (remainder === 0) return base;

    const start = hashSeed(seed) % slots;
    const dayPosition = (date.getDay() - start + slots) % slots;
    return base + (dayPosition < remainder ? 1 : 0);
  }

  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const base = Math.floor(safeCount / daysInMonth);
  const remainder = safeCount % daysInMonth;
  if (remainder === 0) return base;

  const monthSeed = `${seed}-${date.getFullYear()}-${date.getMonth()}`;
  const start = hashSeed(monthSeed) % daysInMonth;
  const dayPosition = (date.getDate() - 1 - start + daysInMonth) % daysInMonth;
  return base + (dayPosition < remainder ? 1 : 0);
};

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const inferUnitType = (unit) => {
  const normalized = (unit || "").toLowerCase();
  if (normalized.includes("clock time")) return "time";
  if (normalized.includes("days per week")) return "frequency";
  return "duration";
};

/* ── Sidebar constants (outside component for stability) ─── */
// #64a002 on #FDA4BA = ~1.8:1 contrast (unreadable).
// Using #1a3300 (very dark forest green) = ~7.7:1 — passes WCAG AAA.
const SIDEBAR_TEXT = "#0d2a1a";
const SIDEBAR_BG   = "rgba(255,255,255,0.94)";

const NAV_ICONS = {
  calendar:  "M8 2v3m8-3v3M3 9h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  layers:    "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  check:     "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11",
  book:      "M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z",
  bookmark:  "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
  tree:      "M12 22V12M12 12C12 7 8 4 4 5c0 4 2.5 7 8 7zM12 12C12 7 16 4 20 5c0 4-2.5 7-8 7z",
  chart:     "M18 20V10M12 20V4M6 20v-6",
  users:     "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  user:      "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 7a4 4 0 100 8 4 4 0 000-8z",
  star:      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  sliders:   "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  logout:    "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  home:      "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10",
};

/* Navigation sections — My Forest + My Herd intentionally excluded */
const SIDEBAR_SECTIONS = [
  /* ── Primary nav ── */
  [
    { id: "dashboard",   label: "Dashboard",   path: "/dashboard",  icon: "home"     },
    { id: "book-class",  label: "Book a class", path: "/book",      icon: "calendar" },
    { id: "my-classes",  label: "My classes",  path: "/my-classes", icon: "layers"   },
    { id: "habits",      label: "Habits",      path: "/habits",     icon: "check"    },
    { id: "journal",     label: "Journal",     path: "/diary",      icon: "book"     },
  ],
  /* ── Progress / plan ── */
  [
    { id: "leaderboard", label: "Leaderboard", path: "/progress",   icon: "chart"    },
    { id: "itinerary",   label: "My plan",     path: "/itinerary",  icon: "layers"   },
    { id: "journey",     label: "Journey",     path: "/journey",    icon: "calendar" },
  ],
  /* ── Account ── */
  [
    { id: "account",     label: "Profile",     path: "#",           icon: "user"     },
    { id: "rewards",     label: "Rewards",     path: "#",           icon: "star"     },
    { id: "settings",    label: "Settings",    path: "#",           icon: "sliders"  },
  ],
  /* ── Bottom / logout ── */
  [
    { id: "logout",      label: "Log out",     path: "#",           icon: "logout"   },
  ],
];

function NavIcon({ icon }) {
  return (
    <svg
      width="17" height="17" viewBox="0 0 24 24"
      fill="none" stroke="#164840"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={NAV_ICONS[icon] ?? "M12 4a8 8 0 100 16A8 8 0 0012 4z"} />
    </svg>
  );
}

/* ── Week helper ────────────────────────────────────────── */
const getMonday = (d) => {
  const date = new Date(d);
  const day = date.getDay();
  date.setDate(date.getDate() + (day === 0 ? -6 : 1 - day));
  date.setHours(0, 0, 0, 0);
  return date;
};

/* ── Dashboard dummy data ───────────────────────────────── */
const TEACHERS = [
  { id: "t1", name: "Ananya Sharma", avatar: "🧘‍♀️", specialty: "Pranayama & Meditation",
    classes: [
      { time: "06:30 AM", name: "Morning Pranayama", duration: "45 min", spots: 8 },
      { time: "07:30 PM", name: "Evening Meditation", duration: "30 min", spots: 12 },
    ] },
  { id: "t2", name: "Raj Patel", avatar: "🧘‍♂️", specialty: "Vinyasa & Hatha",
    classes: [
      { time: "08:00 AM", name: "Vinyasa Flow", duration: "60 min", spots: 5 },
      { time: "05:30 PM", name: "Hatha Yoga", duration: "45 min", spots: 10 },
    ] },
  { id: "t3", name: "Meera Singh", avatar: "🌸", specialty: "Yin & Restorative",
    classes: [
      { time: "09:00 AM", name: "Yin Yoga", duration: "75 min", spots: 15 },
      { time: "08:00 PM", name: "Restorative Flow", duration: "60 min", spots: 8 },
    ] },
  { id: "t4", name: "Kavita Das", avatar: "🎵", specialty: "Sound Healing",
    classes: [
      { time: "10:30 AM", name: "Sound Bath Healing", duration: "60 min", spots: 20 },
    ] },
];

const CHALLENGES = [
  { id: "c1", emoji: "🌅", title: "7-Day Morning Ritual", duration: "7 days", reward: 100, participants: 234,
    rules: ["Practice at least 20 min every morning", "Log your session in Journal", "Complete before 9 AM"] },
  { id: "c2", emoji: "🔥", title: "21-Day Consistency", duration: "21 days", reward: 500, participants: 89,
    rules: ["Complete all planned habits daily", "Attend at least 1 class per day", "Max 1 missed day allowed"] },
  { id: "c3", emoji: "🌬️", title: "Breath & Balance", duration: "14 days", reward: 200, participants: 156,
    rules: ["2× daily pranayama sessions", "Minimum 10 minutes each", "Log both morning and evening"] },
  { id: "c4", emoji: "🤫", title: "Silent Sunday", duration: "4 Sundays", reward: 150, participants: 312,
    rules: ["No screens for 2 hrs after waking", "30 min silent meditation", "Complete a journal entry"] },
];

const LIBRARY = [
  { type: "Pranayama", emoji: "🌬️", videos: [
    { title: "Anulom Vilom for Beginners", duration: "12 min", level: "Beginner" },
    { title: "Kapalbhati Morning Routine", duration: "15 min", level: "Intermediate" },
    { title: "Bhramari for Deep Sleep", duration: "10 min", level: "Beginner" },
    { title: "Nadi Shodhana Mastery", duration: "20 min", level: "Advanced" },
  ]},
  { type: "Vinyasa", emoji: "🌊", videos: [
    { title: "Sun Salutation Flow", duration: "25 min", level: "All levels" },
    { title: "Core Power Vinyasa", duration: "40 min", level: "Intermediate" },
    { title: "Gentle Morning Vinyasa", duration: "30 min", level: "Beginner" },
    { title: "Advanced Arm Balance Flow", duration: "50 min", level: "Advanced" },
  ]},
  { type: "Hatha", emoji: "🧘", videos: [
    { title: "Classical Hatha Basics", duration: "35 min", level: "Beginner" },
    { title: "Standing Poses Sequence", duration: "45 min", level: "Intermediate" },
    { title: "Hip Opening Hatha", duration: "40 min", level: "All levels" },
    { title: "Hatha for Flexibility", duration: "50 min", level: "Intermediate" },
  ]},
  { type: "Yin Yoga", emoji: "🌙", videos: [
    { title: "Deep Yin for Hips", duration: "60 min", level: "All levels" },
    { title: "Spine & Back Yin", duration: "45 min", level: "Beginner" },
    { title: "Evening Wind-Down Yin", duration: "50 min", level: "All levels" },
    { title: "Yin for Athletes", duration: "55 min", level: "Intermediate" },
  ]},
  { type: "Guided Meditation", emoji: "🪷", videos: [
    { title: "Yoga Nidra for Sleep", duration: "30 min", level: "All levels" },
    { title: "Body Scan Meditation", duration: "20 min", level: "Beginner" },
    { title: "Loving Kindness Practice", duration: "15 min", level: "All levels" },
    { title: "Chakra Meditation Journey", duration: "25 min", level: "Intermediate" },
  ]},
  { type: "Sound Healing", emoji: "🎵", videos: [
    { title: "Crystal Bowl Sound Bath", duration: "45 min", level: "All levels" },
    { title: "Tibetan Singing Bowls", duration: "30 min", level: "All levels" },
    { title: "Mantra & Chanting Session", duration: "25 min", level: "Beginner" },
    { title: "Deep Healing Frequencies", duration: "60 min", level: "All levels" },
  ]},
];

/* ════════════════════════════════════════════════════════════
   SHARED BOOK-A-CLASS DATA  (used by both /book and /my-classes)
════════════════════════════════════════════════════════════ */
const BOOK_TYPE_STYLE = {
  "Hatha":        { accent:"#164840", bg:"rgba(22,72,64,0.08)",   border:"rgba(22,72,64,0.22)"    },
  "Vinyasa":      { accent:"#4a7c20", bg:"rgba(74,124,32,0.08)",  border:"rgba(74,124,32,0.22)"   },
  "Pranayama":    { accent:"#2a8a6e", bg:"rgba(42,138,110,0.08)", border:"rgba(42,138,110,0.22)"  },
  "Yin":          { accent:"#C46080", bg:"rgba(196,96,128,0.08)", border:"rgba(196,96,128,0.22)"  },
  "Restorative":  { accent:"#C46080", bg:"rgba(253,164,186,0.10)",border:"rgba(253,164,186,0.30)" },
  "Meditation":   { accent:"#5a6ea8", bg:"rgba(90,110,168,0.08)", border:"rgba(90,110,168,0.20)"  },
  "Ashtanga":     { accent:"#0d2a1a", bg:"rgba(13,42,26,0.08)",   border:"rgba(13,42,26,0.20)"    },
  "Sound Healing":{ accent:"#b8860b", bg:"rgba(184,134,11,0.08)", border:"rgba(184,134,11,0.22)"  },
};
const BOOK_TEACHER_COLOR = {
  "Ananya Sharma":"#FDA4BA","Raj Patel":"#87AC52","Meera Singh":"#164840",
  "Kavita Das":"#b8860b","Vikramjeet Kumar":"#2a8a6e","Arjun Nair":"#C46080",
};
const BOOK_LEVEL_STYLE = {
  "Beginner":    { bg:"rgba(135,172,82,0.15)", color:"#4a7c20" },
  "Intermediate":{ bg:"rgba(22,72,64,0.10)",   color:"#164840" },
  "Advanced":    { bg:"rgba(13,42,26,0.12)",   color:"#0d2a1a" },
  "All levels":  { bg:"rgba(22,72,64,0.06)",   color:"#6b8f5a" },
};
const bookInitials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2);

const BOOK_SCHEDULE = [
  { id:"cls-01", hour:0,  min:0,  time:"12:00 AM", name:"Yoga Nidra",               type:"Meditation",   teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:18 },
  { id:"cls-02", hour:1,  min:0,  time:"1:00 AM",  name:"Guided Deep Relaxation",   type:"Meditation",   teacher:"Meera Singh",      dur:20, level:"All levels",   spots:20 },
  { id:"cls-03", hour:2,  min:0,  time:"2:00 AM",  name:"Sleep Yoga",               type:"Yin",          teacher:"Meera Singh",      dur:20, level:"All levels",   spots:15 },
  { id:"cls-04", hour:3,  min:0,  time:"3:00 AM",  name:"Deep Restoration",         type:"Restorative",  teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:12 },
  { id:"cls-05", hour:4,  min:0,  time:"4:00 AM",  name:"Early Pranayama",          type:"Pranayama",    teacher:"Vikramjeet Kumar", dur:30, level:"All levels",   spots:10 },
  { id:"cls-06", hour:5,  min:0,  time:"5:00 AM",  name:"Sun Salutation Series",    type:"Hatha",        teacher:"Vikramjeet Kumar", dur:20, level:"Beginner",     spots:14 },
  { id:"cls-07", hour:5,  min:30, time:"5:30 AM",  name:"Morning Hatha",            type:"Hatha",        teacher:"Raj Patel",        dur:60, level:"All levels",   spots:8  },
  { id:"cls-08", hour:6,  min:0,  time:"6:00 AM",  name:"Sunrise Vinyasa",          type:"Vinyasa",      teacher:"Raj Patel",        dur:60, level:"Intermediate", spots:6  },
  { id:"cls-09", hour:6,  min:30, time:"6:30 AM",  name:"Pranayama & Breathwork",   type:"Pranayama",    teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:12 },
  { id:"cls-10", hour:7,  min:0,  time:"7:00 AM",  name:"Hatha Flow",               type:"Hatha",        teacher:"Vikramjeet Kumar", dur:60, level:"Intermediate", spots:2  },
  { id:"cls-11", hour:7,  min:30, time:"7:30 AM",  name:"Power Vinyasa",            type:"Vinyasa",      teacher:"Arjun Nair",       dur:60, level:"Advanced",     spots:5  },
  { id:"cls-12", hour:8,  min:0,  time:"8:00 AM",  name:"Morning Yin",              type:"Yin",          teacher:"Meera Singh",      dur:60, level:"All levels",   spots:15 },
  { id:"cls-13", hour:9,  min:0,  time:"9:00 AM",  name:"Beginner Yoga Foundations",type:"Hatha",        teacher:"Ananya Sharma",    dur:60, level:"Beginner",     spots:10 },
  { id:"cls-14", hour:9,  min:30, time:"9:30 AM",  name:"Ashtanga Primary Series",  type:"Ashtanga",     teacher:"Arjun Nair",       dur:60, level:"Advanced",     spots:4  },
  { id:"cls-15", hour:10, min:0,  time:"10:00 AM", name:"Gentle Hatha",             type:"Hatha",        teacher:"Meera Singh",      dur:60, level:"Beginner",     spots:16 },
  { id:"cls-16", hour:11, min:0,  time:"11:00 AM", name:"Yin & Restore",            type:"Yin",          teacher:"Meera Singh",      dur:60, level:"All levels",   spots:11 },
  { id:"cls-17", hour:11, min:30, time:"11:30 AM", name:"Nadi Shodhana Pranayama",  type:"Pranayama",    teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:18 },
  { id:"cls-18", hour:12, min:0,  time:"12:00 PM", name:"Lunchtime Flow",           type:"Vinyasa",      teacher:"Raj Patel",        dur:30, level:"All levels",   spots:9  },
  { id:"cls-19", hour:12, min:30, time:"12:30 PM", name:"Desk Yoga & Stretch",      type:"Hatha",        teacher:"Vikramjeet Kumar", dur:20, level:"Beginner",     spots:20 },
  { id:"cls-20", hour:13, min:0,  time:"1:00 PM",  name:"Body & Mind Balance",      type:"Hatha",        teacher:"Ananya Sharma",    dur:60, level:"Intermediate", spots:7  },
  { id:"cls-21", hour:14, min:0,  time:"2:00 PM",  name:"Slow Flow",                type:"Vinyasa",      teacher:"Raj Patel",        dur:60, level:"All levels",   spots:13 },
  { id:"cls-22", hour:15, min:0,  time:"3:00 PM",  name:"Breathwork & Meditation",  type:"Pranayama",    teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:14 },
  { id:"cls-23", hour:15, min:30, time:"3:30 PM",  name:"Intermediate Hatha",       type:"Hatha",        teacher:"Vikramjeet Kumar", dur:60, level:"Intermediate", spots:8  },
  { id:"cls-24", hour:16, min:0,  time:"4:00 PM",  name:"Crystal Bowl Sound Bath",  type:"Sound Healing",teacher:"Kavita Das",       dur:30, level:"All levels",   spots:20 },
  { id:"cls-25", hour:16, min:30, time:"4:30 PM",  name:"Hip Opening Yin",          type:"Yin",          teacher:"Meera Singh",      dur:60, level:"All levels",   spots:6  },
  { id:"cls-26", hour:17, min:0,  time:"5:00 PM",  name:"Evening Vinyasa",          type:"Vinyasa",      teacher:"Raj Patel",        dur:60, level:"Intermediate", spots:3  },
  { id:"cls-27", hour:17, min:30, time:"5:30 PM",  name:"Hatha Yoga",               type:"Hatha",        teacher:"Vikramjeet Kumar", dur:60, level:"All levels",   spots:7  },
  { id:"cls-28", hour:18, min:0,  time:"6:00 PM",  name:"Gentle Evening Flow",      type:"Hatha",        teacher:"Ananya Sharma",    dur:30, level:"Beginner",     spots:12 },
  { id:"cls-29", hour:18, min:30, time:"6:30 PM",  name:"Power Yoga",               type:"Vinyasa",      teacher:"Arjun Nair",       dur:60, level:"Advanced",     spots:5  },
  { id:"cls-30", hour:19, min:0,  time:"7:00 PM",  name:"Restorative Yoga",         type:"Restorative",  teacher:"Meera Singh",      dur:60, level:"All levels",   spots:15 },
  { id:"cls-31", hour:19, min:30, time:"7:30 PM",  name:"Evening Pranayama",        type:"Pranayama",    teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:18 },
  { id:"cls-32", hour:20, min:0,  time:"8:00 PM",  name:"Yin Yoga",                 type:"Yin",          teacher:"Meera Singh",      dur:60, level:"All levels",   spots:14 },
  { id:"cls-33", hour:20, min:30, time:"8:30 PM",  name:"Tibetan Sound Healing",    type:"Sound Healing",teacher:"Kavita Das",       dur:30, level:"All levels",   spots:20 },
  { id:"cls-34", hour:21, min:0,  time:"9:00 PM",  name:"Yoga Nidra for Sleep",     type:"Meditation",   teacher:"Ananya Sharma",    dur:30, level:"All levels",   spots:20 },
  { id:"cls-35", hour:21, min:30, time:"9:30 PM",  name:"Evening Meditation",       type:"Meditation",   teacher:"Ananya Sharma",    dur:20, level:"All levels",   spots:18 },
  { id:"cls-36", hour:22, min:0,  time:"10:00 PM", name:"Wind Down Yin",            type:"Yin",          teacher:"Meera Singh",      dur:30, level:"All levels",   spots:16 },
  { id:"cls-37", hour:23, min:0,  time:"11:00 PM", name:"Sleep Pranayama",          type:"Pranayama",    teacher:"Ananya Sharma",    dur:20, level:"All levels",   spots:20 },
  { id:"cls-38", hour:23, min:30, time:"11:30 PM", name:"Midnight Restoration",     type:"Restorative",  teacher:"Meera Singh",      dur:30, level:"All levels",   spots:15 },
];

/* helper: make a stable booking id from class + date */
const makeBookingId = (cls, dateKey) => `${dateKey}__${cls.id}`;




/* ─── ReferralPage ──────────────────────────────────────────────────────── */
function ReferralPage() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const REF_CODE = "SHVASA-YOU25";
  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(REF_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};
  const REWARDS = [
    {icon:"🎁", title:"1 free class",       desc:"For every friend who signs up"},
    {icon:"💎", title:"50 gem bonus",       desc:"When your friend completes week 1"},
    {icon:"👑", title:"House points",        desc:"+200 pts for House Agni"},
    {icon:"🫀", title:"Exclusive workshop",  desc:"Unlock after 3 successful referrals"},
  ];
  return (
    <div className="w-full min-h-screen">
      <div className="px-6 pt-8 pb-0 lg:px-10">
        <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>Refer a Friend</h1>
        <p className="mb-6 text-sm font-medium" style={{color:"#6b8f5a"}}>Share the gift of yoga. Earn rewards on every successful referral.</p>
        <div className="rounded-3xl p-6 mb-6" style={{...CARD,background:"linear-gradient(135deg,#d4edcb,#a8d89b)"}}>
          <div className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{color:"#164840"}}>Your referral code</div>
          <div className="flex items-center gap-3">
            <div className="flex-1 rounded-xl px-5 py-3 text-xl font-bold tracking-widest" style={{background:"rgba(255,255,255,0.60)",color:"#0d2a1a",letterSpacing:"0.15em"}}>{REF_CODE}</div>
            <button onClick={copy}
              className="rounded-xl px-5 py-3 text-sm font-bold transition hover:opacity-90"
              style={{background:"#164840",color:"#FBF7EF"}}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
          <p className="mt-3 text-xs font-medium" style={{color:"#164840"}}>Share this code with friends. They get ₹500 off their first month.</p>
        </div>
      </div>
      <div className="px-6 pb-16 lg:px-10">
        <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>Your rewards</div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {REWARDS.map(r => (
            <div key={r.title} className="rounded-2xl p-4" style={CARD}>
              <div className="text-2xl mb-2">{r.icon}</div>
              <div className="text-sm font-bold" style={{color:"#0d2a1a"}}>{r.title}</div>
              <div className="text-[10px] font-medium mt-0.5" style={{color:"#6b8f5a"}}>{r.desc}</div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl p-5" style={CARD}>
          <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>Share via</div>
          <div className="flex gap-3">
            {[
              {label:"WhatsApp", bg:"#25D366", url:`https://wa.me/?text=Join%20Shvasa%20with%20my%20code%20${REF_CODE}`},
              {label:"Email",    bg:"#164840", url:`mailto:?subject=Join%20Shvasa&body=Use%20my%20code%20${REF_CODE}`},
            ].map(s => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                className="flex-1 text-center rounded-xl py-3 text-sm font-bold transition hover:opacity-90"
                style={{background:s.bg,color:"#fff"}}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-5 rounded-2xl p-5" style={CARD}>
          <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>Referral history</div>
          <div className="text-center py-8">
            <div className="text-3xl mb-2">👨‍🤝‍👨</div>
            <p className="text-sm font-medium" style={{color:"#6b8f5a"}}>No referrals yet. Share your code to get started.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── HousePage ─────────────────────────────────────────────────────────────── */
function HousePage() {
  const navigate = useNavigate();
  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};
  const TILE = {background:"#F2EEE4",border:"1px solid rgba(22,72,64,0.10)"};
  const MEMBERS = [
    {name:"Priya K.",   pts:1840, rank:1, streak:14, badge:"👑"},
    {name:"Aryan S.",   pts:1720, rank:2, streak:11, badge:"🥇"},
    {name:"Meera R.",   pts:1590, rank:3, streak:9,  badge:"🥈"},
    {name:"You",        pts:1340, rank:4, streak:7,  badge:"🥉"},
    {name:"Deepak V.",  pts:1180, rank:5, streak:5,  badge:null},
    {name:"Sunita P.",  pts: 990, rank:6, streak:3,  badge:null},
  ];
  return (
    <div className="w-full min-h-screen">
      <div className="px-6 pt-8 pb-0 lg:px-10">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-3xl font-bold" style={{color:"#0d2a1a"}}>House Agni</h1>
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{background:"rgba(22,72,64,0.08)",color:"#164840",border:"1px solid rgba(22,72,64,0.18)"}}>🔥 Fire House</span>
        </div>
        <p className="mb-5 text-sm font-medium" style={{color:"#6b8f5a"}}>Your community house — compete, connect, and grow together.</p>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            {label:"House rank",  value:"#4",   sub:"of 12 houses"},
            {label:"Total pts",   value:"8,660", sub:"this month"},
            {label:"Members",     value:"48",    sub:"active"},
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-4" style={CARD}>
              <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{color:"#6b8f5a"}}>{s.label}</div>
              <div className="text-2xl font-bold" style={{color:"#0d2a1a"}}>{s.value}</div>
              <div className="text-[10px] font-medium mt-0.5" style={{color:"#6b8f5a"}}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="px-6 pb-16 lg:px-10">
        <div className="rounded-2xl p-5 mb-5" style={CARD}>
          <div className="text-[10px] font-bold uppercase tracking-widest mb-4" style={{color:"#6b8f5a"}}>Leaderboard</div>
          <div className="space-y-2">
            {MEMBERS.map(m => (
              <div key={m.name} className="flex items-center gap-3 rounded-xl px-4 py-3"
                style={{background:m.name==="You"?"rgba(22,72,64,0.08)":"transparent",border:m.name==="You"?"1.5px solid rgba(22,72,64,0.20)":"1px solid transparent"}}>
                <span className="w-6 text-center text-xs font-bold" style={{color:"#6b8f5a"}}>{m.rank}</span>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={{background:"rgba(22,72,64,0.10)",color:"#164840"}}>{m.name.split(" ").map(w=>w[0]).join("")}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold" style={{color:m.name==="You"?"#164840":"#0d2a1a"}}>{m.name} {m.badge}</div>
                  <div className="text-[10px] font-medium" style={{color:"#6b8f5a"}}>{m.streak} day streak</div>
                </div>
                <span className="text-sm font-bold" style={{color:"#0d2a1a"}}>{m.pts.toLocaleString()} pts</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl p-5" style={CARD}>
            <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>This week's challenge</div>
            <div className="text-base font-bold mb-1" style={{color:"#0d2a1a"}}>Attend 4 live classes</div>
            <div className="text-xs font-medium mb-3" style={{color:"#6b8f5a"}}>Ends Sunday · 3 of 4 done</div>
            <div className="h-2 rounded-full overflow-hidden" style={{background:"rgba(22,72,64,0.10)"}}>
              <div className="h-full rounded-full" style={{width:"75%",background:"#164840"}} />
            </div>
          </div>
          <div className="rounded-2xl p-5" style={CARD}>
            <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>House feed</div>
            {["Priya finished Yin Yoga 🧘", "Aryan earned Consistency Badge 🏆"].map(t => (
              <div key={t} className="text-xs font-medium py-1.5" style={{color:"#2a5a35",borderBottom:"1px solid rgba(22,72,64,0.08)"}}>{t}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── WellnessPage ────────────────────────────────────────────────────────── */
function WellnessPage() {
  const SCORE = 62;
  const MAX   = 100;
  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};
  const TILE = {background:"#F2EEE4",border:"1px solid rgba(22,72,64,0.10)"};

  /* SVG circle arc maths */
  const R   = 80;
  const CX  = 110; const CY = 110;
  const CIRCUM = 2 * Math.PI * R;
  const offset = CIRCUM - (SCORE / MAX) * CIRCUM;

  const CONTRIBUTORS = [
    {label:"Sleep quality",    value:78, icon:"🌙"},
    {label:"Class attendance", value:85, icon:"🫀"},
    {label:"Habit streak",     value:67, icon:"💪"},
    {label:"Mindfulness",      value:55, icon:"🧘"},
    {label:"Steps & movement", value:48, icon:"🚶"},
    {label:"Hydration",        value:70, icon:"💧"},
  ];

  return (
    <div className="w-full min-h-screen">
      <div className="px-6 pt-8 pb-0 lg:px-10">
        <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>Wellness Score</h1>
        <p className="mb-6 text-sm font-medium" style={{color:"#6b8f5a"}}>A holistic view of your mind-body wellbeing.</p>

        {/* Score circle */
}
        <div className="rounded-3xl p-8 mb-6 flex flex-col items-center" style={CARD}>
          <div style={{position:"relative",width:220,height:220}}>
            <svg width="220" height="220" viewBox="0 0 220 220" style={{position:"absolute",top:0,left:0}}>
              {/* Track */
}
              <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(22,72,64,0.10)" strokeWidth="14" />
              {/* Progress arc */
}
              <circle
                cx={CX} cy={CY} r={R}
                fill="none"
                stroke="#164840"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${CIRCUM}`}
                strokeDashoffset={`${offset}`}
                transform={`rotate(-90 ${CX} ${CY})`}
                style={{transition:"stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)"}}
              />
            </svg>
            <div style={{position:"absolute",top:0,left:0,width:220,height:220,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
              <div className="text-5xl font-bold" style={{color:"#0d2a1a"}}>{SCORE}</div>
              <div className="text-xs font-bold uppercase tracking-widest mt-1" style={{color:"#6b8f5a"}}>/ 100</div>
              <div className="text-xs font-bold mt-1" style={{color:"#87AC52"}}>Good</div>
            </div>
          </div>
          <div className="mt-3 text-sm font-medium text-center" style={{color:"#6b8f5a"}}>
            +5 pts this week · You're on a positive trend 📈
          </div>
        </div>
      </div>

      <div className="px-6 pb-16 lg:px-10">
        <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>Score contributors</div>
        <div className="space-y-3">
          {CONTRIBUTORS.map(c => (
            <div key={c.label} className="rounded-2xl px-4 py-3 flex items-center gap-4" style={CARD}>
              <span className="text-xl w-8 text-center">{c.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold" style={{color:"#0d2a1a"}}>{c.label}</span>
                  <span className="text-xs font-bold" style={{color:"#164840"}}>{c.value}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{background:"rgba(22,72,64,0.10)"}}>
                  <div className="h-full rounded-full transition-all duration-700" style={{width:`${c.value}%`,background:"#164840"}} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl p-5" style={CARD}>
          <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{color:"#6b8f5a"}}>Score history</div>
          <div className="flex items-end gap-2 h-16">
            {[48,52,50,55,58,60,62].map((v,i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-sm" style={{height:`${(v/100)*64}px`,background:i===6?"#164840":"rgba(22,72,64,0.20)"}} />
                <span className="text-[8px] font-medium" style={{color:"#6b8f5a"}}>{["M","T","W","T","F","S","S"][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── CommunityPage ────────────────────────────────────────────────────────── */
const COMMUNITY_FRIENDS = [
  {name:"Priya K.",   handle:"@priyak",   pts:1840, streak:14, online:true,  status:"In class · Yin Yoga"},
  {name:"Rahul M.",   handle:"@rahulm",   pts:1240, streak:8,  online:true,  status:"Active · just checked in"},
  {name:"Asha T.",    handle:"@ashat",    pts:980,  streak:5,  online:false, status:"Last seen 2h ago"},
  {name:"Dev P.",     handle:"@devp",     pts:760,  streak:3,  online:false, status:"Last seen yesterday"},
];

function CommunityPage() {
  const [tab, setTab] = useState("friends");
  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};
  const TILE = {background:"#F2EEE4",border:"1px solid rgba(22,72,64,0.10)"};
  return (
    <div className="w-full min-h-screen">
      <div className="px-6 pt-8 pb-0 lg:px-10">
        <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>Community</h1>
        <p className="mb-5 text-sm font-medium" style={{color:"#6b8f5a"}}>Connect with fellow practitioners in your house and beyond.</p>
        <div className="flex gap-1 mb-6 rounded-xl p-1" style={{background:"rgba(22,72,64,0.07)"}}>
          {["friends","discover","house"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="flex-1 rounded-lg px-3 py-2 text-xs font-bold capitalize transition"
              style={{background:tab===t?"#164840":"transparent",color:tab===t?"#FBF7EF":"#6b8f5a"}}>
              {t === "house" ? "House Agni" : t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="px-6 pb-16 lg:px-10">
        {tab === "friends" && (
          <>
            {/* Add friend */}
            <div className="flex gap-2 mb-5">
              <input className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none"
                style={{background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.18)",color:"#0d2a1a"}}
                placeholder="Search by name or @handle..." />
              <button className="rounded-xl px-4 py-2.5 text-sm font-bold"
                style={{background:"#164840",color:"#FBF7EF"}}>Add</button>
            </div>
            <div className="space-y-3">
              {COMMUNITY_FRIENDS.map(f => (
                <div key={f.name} className="flex items-center gap-4 rounded-2xl px-4 py-4" style={CARD}>
                  <div className="relative shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
                      style={{background:"rgba(22,72,64,0.10)",color:"#164840"}}>
                      {f.name.split(" ").map(w=>w[0]).join("")}
                    </div>
                    {f.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold" style={{color:"#0d2a1a"}}>{f.name}</div>
                    <div className="text-[10px] font-medium" style={{color:"#6b8f5a"}}>{f.handle} · {f.status}</div>
                    <div className="text-[10px] font-semibold mt-0.5" style={{color:"#164840"}}>{f.pts.toLocaleString()} pts · {f.streak}d streak</div>
                  </div>
                  <button className="shrink-0 rounded-lg px-3 py-1.5 text-[10px] font-bold"
                    style={{background:"rgba(22,72,64,0.07)",color:"#164840",border:"1px solid rgba(22,72,64,0.15)"}}>
                    Message
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
        {tab === "discover" && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-sm font-medium max-w-xs" style={{color:"#6b8f5a"}}>Friend discovery and suggestions will appear here. Coming soon.</p>
          </div>
        )}
        {tab === "house" && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-4xl mb-3">🔥</div>
            <p className="text-sm font-medium max-w-xs" style={{color:"#6b8f5a"}}>House Agni feed and challenges. Full view available on the House dashboard.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── HabitsPage ─────────────────────────────────────────────────────── */
const HABITS_DATA = [
  { id:"h1", name:"Morning Pranayama",   color:"#f59e0b", bg:"#fef3c7", icon:"🧘", streak:14, goal:21, time:"6:30 AM" },
  { id:"h2", name:"Evening Meditation",  color:"#8b5cf6", bg:"#ede9fe", icon:"🌙", streak:7,  goal:21, time:"8:00 PM" },
  { id:"h3", name:"Yoga Class",          color:"#06b6d4", bg:"#cffafe", icon:"🫀", streak:3,  goal:4,  time:"Scheduled" },
  { id:"h4", name:"Hydration",           color:"#f97316", bg:"#ffedd5", icon:"💧", streak:9,  goal:21, time:"Throughout" },
  { id:"h5", name:"Journal Entry",       color:"#3b82f6", bg:"#dbeafe", icon:"📓", streak:2,  goal:7,  time:"Evening" },
  { id:"h6", name:"Digital Detox (1hr)", color:"#22c55e", bg:"#dcfce7", icon:"📴", streak:5,  goal:14, time:"Before bed" },
];

/* Simulated weekly completion: Mon=0 … Sun=6 */
const HABIT_WEEK_SEEDS = {
  h1: [true,  true,  false, true,  true,  true,  false],
  h2: [true,  false, true,  false, true,  false, true ],
  h3: [true,  true,  false, false, true,  false, false],
  h4: [true,  true,  true,  false, true,  true,  false],
  h5: [false, true,  false, false, false, true,  false],
  h6: [false, false, true,  false, true,  true,  false],
};

function HabitsPage() {
  const [habitChecks, setHabitChecks] = useState(() => {
    const m = {};
    HABITS_DATA.forEach(h => { m[h.id] = HABIT_WEEK_SEEDS[h.id][0]; });
    return m;
  });
  const [viewTab, setViewTab] = useState("week");
  const [weekOffset, setWeekOffset] = useState(0);
  const [rightDate, setRightDate] = useState(0); // offset from today

  const today = new Date();
  const monday = getMonday(today);
  monday.setDate(monday.getDate() + weekOffset * 7);
  const sunday = new Date(monday); sunday.setDate(monday.getDate() + 6);

  const fmt = (d) => d.toLocaleDateString("en-US", { month:"short", day:"numeric" });
  const weekLabel = `Mon, ${fmt(monday)} – Sun, ${fmt(sunday)}`;

  const DAY_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  const doneCount = HABITS_DATA.filter(h => habitChecks[h.id]).length;
  const totalCount = HABITS_DATA.length;
  const pct = Math.round(doneCount / totalCount * 100);
  const pctWeek = Math.round(
    Object.values(HABIT_WEEK_SEEDS).reduce((s, arr) => s + arr.filter(Boolean).length, 0) /
    (HABITS_DATA.length * 7) * 100
  );

  const rightDay = new Date(today); rightDay.setDate(today.getDate() + rightDate);
  const rightLabel = rightDay.toLocaleDateString("en-US", { weekday:"short", month:"short", day:"numeric" });

  const CARD = { background:"rgba(255,255,255,0.92)", border:"1px solid rgba(22,72,64,0.12)" };

  return (
    <div className="flex w-full min-h-screen overflow-hidden" style={{background:"#f8fafc"}}>

      {/* ── LEFT PANEL ────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-y-auto">

        {/* Header */}
        <div className="px-8 pt-8 pb-2">
          <h1 className="text-3xl font-bold" style={{color:"#0d2a1a"}}>Hey there, Priyanka</h1>
          <p className="text-sm mt-1" style={{color:"#9ca3af"}}>Track your daily habits</p>
        </div>

        {/* Tabs + Add Habit */}
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex gap-0.5 rounded-full p-1" style={{background:"#f1f5f9"}}>
            {["Week","Month","Year","All Time"].map(t => {
              const key = t.toLowerCase().replace(" ","_");
              const active = viewTab === key;
              return (
                <button key={t} onClick={() => setViewTab(key)}
                  className="rounded-full px-4 py-1.5 text-sm transition"
                  style={{background:active?"#fff":"transparent", fontWeight:active?600:400,
                    color:active?"#0d2a1a":"#9ca3af",
                    boxShadow:active?"0 1px 4px rgba(0,0,0,0.08)":"none"}}>
                  {t}
                </button>
              );
            })}
          </div>
          <button className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90"
            style={{background:"#164840",color:"#fff"}}>
            <span style={{fontSize:16}}>+</span> Add Habit
          </button>
        </div>

        {/* Week nav + toggle */}
        <div className="px-8 mb-3 flex items-center gap-3">
          <button onClick={() => setWeekOffset(v => v-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/5"
            style={{border:"1px solid #e2e8f0",fontSize:18,color:"#64748b"}}>‹</button>
          <button onClick={() => setWeekOffset(v => v+1)}
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/5"
            style={{border:"1px solid #e2e8f0",fontSize:18,color:"#64748b"}}>›</button>
          <span className="font-semibold text-sm" style={{color:"#0d2a1a"}}>{weekLabel}</span>
        </div>

        {/* Progress bar */}
        <div className="px-8 mb-5">
          <div className="h-1.5 w-full rounded-full overflow-hidden" style={{background:"#bfdbfe"}}>
            <div className="h-full rounded-full transition-all duration-500" style={{width:`${pctWeek}%`,background:"#3b82f6"}} />
          </div>
          <div className="mt-1.5 flex justify-between text-xs">
            <span style={{color:"#22c55e"}}>↑ Up 23% from week before</span>
            <span style={{color:"#94a3b8"}}>{pctWeek}% achieved</span>
          </div>
        </div>

        {/* Habit grid */}
        <div className="px-8 pb-10 overflow-x-auto">
          {/* Day header row */}
          <div className="flex items-center mb-2" style={{minWidth:"640px"}}>
            <div style={{width:"200px"}} />
            {DAY_LABELS.map(d => (
              <div key={d} className="flex-1 text-center text-xs font-semibold" style={{color:"#94a3b8"}}>{d}</div>
            ))}
            <div style={{width:"44px"}} />
          </div>

          {/* Habit rows */}
          <div className="space-y-2" style={{minWidth:"640px"}}>
            {HABITS_DATA.map(h => {
              const seeds = HABIT_WEEK_SEEDS[h.id];
              const weekDone = seeds.filter(Boolean).length;
              const weekTotal = seeds.length;
              return (
                <div key={h.id} className="flex items-center">
                  {/* Name */}
                  <div className="flex items-center gap-2.5" style={{width:"200px"}}>
                    <span className="inline-block h-3 w-3 rounded-full flex-shrink-0"
                      style={{background:h.color}} />
                    <span className="text-sm font-medium truncate" style={{color:"#374151"}}>{h.name}</span>
                  </div>
                  {/* Day squares */}
                  {seeds.map((done, di) => (
                    <div key={di} className="flex-1 flex justify-center">
                      <div className="h-9 w-9 rounded-lg transition"
                        style={{background: done ? h.color : "#e5e7eb"}} />
                    </div>
                  ))}
                  {/* Count */}
                  <div className="text-right text-xs font-semibold" style={{width:"44px",color:"#94a3b8"}}>
                    {weekDone}/{weekTotal}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ───────────────────────────── */}
      <div className="flex flex-col overflow-y-auto" style={{width:"320px",borderLeft:"1px solid #e2e8f0",background:"#fff",flexShrink:0}}>

        {/* Date nav */}
        <div className="px-6 pt-6 pb-4" style={{borderBottom:"1px solid #f1f5f9"}}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-bold" style={{color:"#0d2a1a"}}>{rightLabel}</span>
            <div className="flex gap-1.5">
              <button onClick={() => setRightDate(v => v-1)}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gray-50"
                style={{border:"1px solid #e2e8f0",fontSize:18,color:"#64748b"}}>‹</button>
              <button onClick={() => setRightDate(v => v+1)}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gray-50"
                style={{border:"1px solid #e2e8f0",fontSize:18,color:"#64748b"}}>›</button>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full overflow-hidden" style={{background:"#bfdbfe"}}>
            <div className="h-full rounded-full transition-all duration-500" style={{width:`${pct}%`,background:"#3b82f6"}} />
          </div>
          <p className="mt-1 text-xs" style={{color:"#94a3b8"}}>{pct}% of daily goal achieved</p>
        </div>

        {/* Today's habit list */}
        <div className="px-4 py-4 space-y-3 flex-1 overflow-y-auto">
          {HABITS_DATA.map(h => {
            const done = habitChecks[h.id];
            if (done) {
              return (
                <div key={h.id} className="rounded-xl px-4 py-3 flex items-center justify-between"
                  style={{background:h.color}}>
                  <div>
                    <div className="font-bold text-sm text-white">{h.name}</div>
                    <div className="flex items-center gap-1 mt-0.5 text-xs" style={{color:"rgba(255,255,255,0.85)"}}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                      Completed
                    </div>
                  </div>
                  <button
                    onClick={() => setHabitChecks(p => ({...p,[h.id]:false}))}
                    className="text-xs font-bold transition hover:underline" style={{color:"rgba(255,255,255,0.90)"}}>
                    Undo
                  </button>
                </div>
              );
            }
            return (
              <div key={h.id} className="rounded-xl px-4 py-3" style={{border:"1px solid #e5e7eb",background:"#fff"}}>
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-3.5 w-1.5 rounded-full flex-shrink-0" style={{background:h.color}} />
                    <span className="font-semibold text-sm" style={{color:"#1f2937"}}>{h.name}</span>
                  </div>
                  <span style={{color:"#d1d5db",fontSize:18,lineHeight:1}}>⋮</span>
                </div>
                <button
                  onClick={() => setHabitChecks(p => ({...p,[h.id]:true}))}
                  className="w-full rounded-lg py-2 text-sm font-bold transition hover:bg-blue-50"
                  style={{border:"1px solid #e5e7eb",color:"#3b82f6"}}>
                  Mark Complete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── QuizPage ───────────────────────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  { q:"How many days this week did you practice yoga?",  opts:["0","1–2","3–4","5+"] },
  { q:"How would you rate your energy levels today?",    opts:["Low","Moderate","Good","Excellent"] },
  { q:"Did you complete your morning habit today?",      opts:["Yes","No","Partially","—"] },
  { q:"How is your sleep quality this week?",            opts:["Poor","Fair","Good","Great"] },
  { q:"What best describes your mood right now?",        opts:["Stressed","Neutral","Calm","Energised"] },
];

function QuizPage() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const done = Object.keys(answers).length === QUIZ_QUESTIONS.length;
  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};
  if (submitted) return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="text-5xl mb-4">🧘</div>
      <h2 className="text-2xl font-bold mb-2" style={{color:"#0d2a1a"}}>All done!</h2>
      <p className="text-sm font-medium mb-6" style={{color:"#6b8f5a"}}>Your responses help us personalise your journey. Check back tomorrow.</p>
      <button onClick={() => navigate("/dashboard")}
        className="rounded-xl px-6 py-3 text-sm font-bold transition hover:opacity-90"
        style={{background:"#164840",color:"#FBF7EF"}}>Back to Dashboard</button>
    </div>
  );
  return (
    <div className="w-full min-h-screen">
      <div className="px-6 pt-8 pb-0 lg:px-10">
        <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>Daily Check-in</h1>
        <p className="mb-6 text-sm font-medium" style={{color:"#6b8f5a"}}>5 quick questions to track your wellbeing. Takes about 2 minutes.</p>
        <div className="mb-6 h-1.5 rounded-full overflow-hidden" style={{background:"rgba(22,72,64,0.10)"}}>
          <div className="h-full rounded-full transition-all duration-500" style={{width:`${Math.round(Object.keys(answers).length/QUIZ_QUESTIONS.length*100)}%`,background:"#164840"}} />
        </div>
      </div>
      <div className="px-6 pb-16 lg:px-10 space-y-5">
        {QUIZ_QUESTIONS.map((q,qi) => (
          <div key={qi} className="rounded-2xl p-5" style={CARD}>
            <div className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{color:"#6b8f5a"}}>Question {qi+1} of {QUIZ_QUESTIONS.length}</div>
            <div className="text-base font-bold mb-4" style={{color:"#0d2a1a"}}>{q.q}</div>
            <div className="grid grid-cols-2 gap-2">
              {q.opts.map(opt => {
                const sel = answers[qi] === opt;
                return (<button key={opt} onClick={() => setAnswers(prev => ({...prev,[qi]:opt}))}
                  className="rounded-xl px-4 py-3 text-sm font-bold transition hover:opacity-90"
                  style={{background:sel?"#164840":"rgba(22,72,64,0.06)",color:sel?"#FBF7EF":"#0d2a1a",border:sel?"none":"1.5px solid rgba(22,72,64,0.15)"}}>
                  {opt}
                </button>);
              })}
            </div>
          </div>
        ))}
        <button disabled={!done} onClick={() => setSubmitted(true)}
          className="w-full rounded-xl py-4 text-sm font-bold transition"
          style={{background:done?"#164840":"rgba(22,72,64,0.10)",color:done?"#FBF7EF":"#9bb89b",cursor:done?"pointer":"not-allowed"}}>
          Submit ({Object.keys(answers).length} / {QUIZ_QUESTIONS.length} answered)
        </button>
      </div>
    </div>
  );
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const toastTimeoutRef = useRef(null);
  const todayDateRef = useRef(new Date());
  const todayKey = useMemo(() => getDateKey(todayDateRef.current), []);
  const todayDisplayLabel = useMemo(
    () =>
      todayDateRef.current.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    [],
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("teachers");
  const [joinedChallenges, setJoinedChallenges] = useState(["c2"]);
  const [selectedDashboardDate, setSelectedDashboardDate] = useState(todayKey);
  const [dashboardWeekStart, setDashboardWeekStart] = useState(() => getMonday(new Date()));
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [loadingExiting, setLoadingExiting] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [selectedCohort, setSelectedCohort] = useState("sporadic");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [signupStep, setSignupStep] = useState(1);
  const [signupData, setSignupData] = useState({});
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [selectedHabitIds, setSelectedHabitIds] = useState([]);
  const [onboardingHabitConfigs, setOnboardingHabitConfigs] = useState({});
  const [showOnboardingSuccess, setShowOnboardingSuccess] = useState(false);
  const [habitLibraryData, setHabitLibraryData] = useState([]);
  const [habitCategoriesData, setHabitCategoriesData] = useState([]);
  const [journalEnabled, setJournalEnabled] = useState(true);
  const [dailyHabits, setDailyHabits] = useState([
    {
      id: "morning-pranayama",
      title: "Morning Pranayama",
      completions: 0,
      frequencyCount: 1,
      frequencyPeriod: "day",
    },
    {
      id: "evening-meditation",
      title: "Evening Meditation",
      completions: 0,
      frequencyCount: 4,
      frequencyPeriod: "week",
    },
    {
      id: "daily-step-count",
      title: "Daily Step Count",
      completions: 0,
      frequencyCount: 1,
      frequencyPeriod: "week",
    },
  ]);
  const [dailyHabitCompletionsByDate, setDailyHabitCompletionsByDate] = useState({});
  const [journalText, setJournalText] = useState("");
  const [journalEntries, setJournalEntries] = useState([]);
  const [gemWallet, setGemWallet] = useState(0);
  const [gemToast, setGemToast] = useState("");
  const [classPlan, setClassPlan] = useState({ count: 4, period: "week" });
  const [journalPlan, setJournalPlan] = useState({ count: 1, period: "day" });
  const [dailyProgressByDate, setDailyProgressByDate] = useState({});
  const [selectedDateKey, setSelectedDateKey] = useState(todayKey);
  const [calendarMonth, setCalendarMonth] = useState(
    () =>
      new Date(
        todayDateRef.current.getFullYear(),
        todayDateRef.current.getMonth(),
        1,
      ),
  );
  const [classes, setClasses] = useState([
    { id: "c1", title: "Beginner Flow", frequency: "3x/week", completions: 0 },
    { id: "c2", title: "Breath & Calm", frequency: "2x/week", completions: 0 },
    { id: "c3", title: "Evening Reset", frequency: "2x/week", completions: 0 },
  ]);

  /* ── Booking state ─────────────────────────────────────── */
  const [bookedClasses, setBookedClasses] = useState(() => {
    // Seed with realistic past + upcoming bookings for the demo
    const mkd = (offset) => {
      const d = new Date();
      d.setDate(d.getDate() + offset);
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    };
    const bk = (id, offset) => {
      const cls = BOOK_SCHEDULE.find(c => c.id === id);
      const date = mkd(offset);
      return { id: makeBookingId(cls, date), cls, date };
    };
    return [
      bk("cls-10", -2), bk("cls-12", -2), // past: Hatha Flow, Morning Yin
      bk("cls-09", -1), bk("cls-26", -1), // past: Pranayama, Evening Vinyasa
      bk("cls-10",  1), bk("cls-30",  1), // upcoming tomorrow
      bk("cls-08",  2), bk("cls-24",  3), // upcoming +2/+3 days
    ];
  });
  const [bookmarkedIds, setBookmarkedIds] = useState(() => new Set([""]));
  const [bookWeekStart, setBookWeekStart] = useState(() => getMonday(new Date()));
  const [bookSelectedDate, setBookSelectedDate] = useState(() => getDateKey(new Date()));
  const [myClassesTab, setMyClassesTab] = useState("upcoming");
  const [bookTeacherFilter, setBookTeacherFilter] = useState(null); // null = all teachers

  const completedHabitCount = useMemo(
    () => dailyHabits.reduce((total, habit) => total + habit.completions, 0),
    [dailyHabits],
  );

  const completedClassCount = useMemo(
    () => classes.reduce((total, item) => total + item.completions, 0),
    [classes],
  );

  const getTargetsForDate = (date) => ({
    habits: dailyHabits.reduce(
      (total, habit) =>
        total +
        getTaskDueCount(
          { count: habit.frequencyCount, period: habit.frequencyPeriod },
          date,
          `habit-${habit.id}`,
        ),
      0,
    ),
    classes: getTaskDueCount(classPlan, date, "classes-plan"),
    journals: journalEnabled ? getTaskDueCount(journalPlan, date, "journal-plan") : 0,
  });

  const isCompleteDayForDate = (date, dayProgress) => {
    const targets = getTargetsForDate(date);
    return (
      dayProgress.habits >= targets.habits &&
      dayProgress.classes >= targets.classes &&
      dayProgress.journals >= targets.journals
    );
  };

  const todaysTargets = useMemo(
    () => getTargetsForDate(todayDateRef.current),
    [dailyHabits, classPlan, journalPlan],
  );

  const dueHabitsToday = useMemo(
    () =>
      dailyHabits
        .map((habit) => ({
          ...habit,
          dueToday: getTaskDueCount(
            { count: habit.frequencyCount, period: habit.frequencyPeriod },
            todayDateRef.current,
            `habit-${habit.id}`,
          ),
        }))
        .filter((habit) => habit.dueToday > 0),
    [dailyHabits],
  );

  const dueClassesToday = useMemo(
    () => getTaskDueCount(classPlan, todayDateRef.current, "classes-plan"),
    [classPlan],
  );

  const dueJournalsToday = useMemo(
    () =>
      journalEnabled
        ? getTaskDueCount(journalPlan, todayDateRef.current, "journal-plan")
        : 0,
    [journalEnabled, journalPlan],
  );

  const classTasksToday = useMemo(() => {
    if (dueClassesToday === 0) return [];
    return Array.from({ length: dueClassesToday }).map((_, index) => ({
      slotId: `class-slot-${index}`,
      classItem: classes[index % classes.length],
    }));
  }, [classes, dueClassesToday]);

  const todaysProgress = useMemo(
    () => dailyProgressByDate[todayKey] ?? getEmptyDayProgress(),
    [dailyProgressByDate, todayKey],
  );

  const todaysHabitCompletions = useMemo(
    () => dailyHabitCompletionsByDate[todayKey] ?? {},
    [dailyHabitCompletionsByDate, todayKey],
  );

  const selectedDayProgress = useMemo(
    () => dailyProgressByDate[selectedDateKey] ?? getEmptyDayProgress(),
    [dailyProgressByDate, selectedDateKey],
  );

  const selectedDateTargets = useMemo(
    () => getTargetsForDate(new Date(`${selectedDateKey}T00:00:00`)),
    [selectedDateKey, dailyHabits, classPlan, journalPlan],
  );

  const selectedDayConsistency = useMemo(() => {
    const metCount = [
      selectedDayProgress.habits >= selectedDateTargets.habits,
      selectedDayProgress.classes >= selectedDateTargets.classes,
      selectedDayProgress.journals >= selectedDateTargets.journals,
    ].filter(Boolean).length;
    return Math.round((metCount / 3) * 100);
  }, [selectedDayProgress, selectedDateTargets]);

  const onboardingHabitsByCategory = useMemo(
    () => habitLibraryData.filter((habit) => selectedCategoryIds.includes(habit.category)),
    [habitLibraryData, selectedCategoryIds],
  );

  const selectedOnboardingHabits = useMemo(
    () => habitLibraryData.filter((habit) => selectedHabitIds.includes(habit.id)),
    [habitLibraryData, selectedHabitIds],
  );

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const monthIndex = calendarMonth.getMonth();
    const firstDayOffset = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const items = [];

    for (let i = 0; i < firstDayOffset; i += 1) {
      items.push(null);
    }

    for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber += 1) {
      const dayDate = new Date(year, monthIndex, dayNumber);
      const dateKey = getDateKey(dayDate);
      const dayProgress = dailyProgressByDate[dateKey] ?? getEmptyDayProgress();

      items.push({
        dayNumber,
        dateKey,
        dayProgress,
        isFuture: dayDate > todayDateRef.current,
      });
    }

    return items;
  }, [calendarMonth, dailyProgressByDate]);

  const growthPoints = useMemo(
    () =>
      journalEntries.length * JOURNAL_SCORE +
      completedHabitCount * HABIT_SCORE +
      completedClassCount * CLASS_SCORE,
    [completedHabitCount, completedClassCount, journalEntries.length],
  );

  const completedTaskCount = useMemo(
    () => journalEntries.length + completedHabitCount + completedClassCount,
    [completedHabitCount, completedClassCount, journalEntries.length],
  );

  const growthLevel = useMemo(() => Math.min(growthPoints, 24), [growthPoints]);
  const leafCount = useMemo(() => Math.min(completedTaskCount, 28), [completedTaskCount]);
  const growthPhase = useMemo(() => {
    if (growthLevel >= 15) return 3;
    if (growthLevel >= 9) return 2;
    if (growthLevel >= 4) return 1;
    return 0;
  }, [growthLevel]);

  const gardenStage = useMemo(() => {
    if (growthPhase === 3) return "Full Petals";
    if (growthPhase === 2) return "Petal Budding";
    if (growthPhase === 1) return "Stem Rising";
    return "Leaves First";
  }, [growthPhase]);

  useEffect(
    () => () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (onboardingStep !== 0) return undefined;
    let count = 0;
    const totalSteps = 65;
    const intervalMs = Math.floor(2500 / totalSteps);
    const timer = setInterval(() => {
      count += 1;
      const raw = count / totalSteps;
      const eased =
        raw < 0.5
          ? 2 * raw * raw
          : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      setLoadingPercent(Math.min(Math.round(eased * 100), 100));
      if (count >= totalSteps) {
        clearInterval(timer);
        setLoadingPercent(100);
        setTimeout(() => {
          setLoadingExiting(true);
          setOnboardingStep(1);
          setTimeout(() => navigate("/dashboard"), 750);
        }, 400);
      }
    }, intervalMs);
    return () => clearInterval(timer);
  }, [onboardingStep, navigate]);

  useEffect(() => {
    if (!showOnboardingSuccess) return undefined;

    const successTimer = setTimeout(() => {
      setShowOnboardingSuccess(false);
      navigate("/dashboard");
    }, 1800);

    return () => clearTimeout(successTimer);
  }, [showOnboardingSuccess, navigate]);

  useEffect(() => {
    const loadHabitsFromCsv = async () => {
      try {
        const response = await fetch("/Shvasa Habit Tracker - Sheet1.csv");
        const csvText = await response.text();
        const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: false });

        let currentCategory = "";
        const parsedHabits = [];
        const categoryOrder = [];

        for (const row of parsed.data) {
          const rawCategory = row.Category?.trim();
          if (rawCategory) {
            currentCategory = rawCategory;
          }
          if (!currentCategory) continue;

          const title = row.Habit?.trim();
          if (!title) continue;

          const categoryId = slugify(currentCategory);
          if (!categoryOrder.find((item) => item.id === categoryId)) {
            categoryOrder.push({ id: categoryId, label: currentCategory });
          }

          parsedHabits.push({
            id: slugify(title),
            title,
            category: categoryId,
            unitType: inferUnitType(row.Unit),
            unit: row.Unit?.trim() || "",
            question: row.Question || "",
            whyPick: row["Why pick?"] || "",
            protocol: row.Protocol || "",
          });
        }

        if (parsedHabits.length > 0) {
          setHabitLibraryData(parsedHabits);
          setHabitCategoriesData(categoryOrder);
        }
      } catch (_error) {
        // If CSV isn't available, keep fallback in-code habits.
      }
    };

    loadHabitsFromCsv();
  }, []);

  const ensureHabitConfig = (habit) => {
    if (habit.unitType === "duration") {
      return { mode: "duration", durationMinutes: 15, period: "day" };
    }
    if (habit.unitType === "time") {
      return { mode: "time", time: "07:00", period: "day" };
    }
    return { mode: "frequency", count: 1, period: "day" };
  };

  const toggleCategorySelection = (categoryId) => {
    setSelectedCategoryIds((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId],
    );
  };

  const toggleOnboardingHabit = (habitId) => {
    const habit = habitLibraryData.find((item) => item.id === habitId);
    if (!habit) return;

    setSelectedHabitIds((previous) => {
      if (previous.includes(habitId)) {
        return previous.filter((id) => id !== habitId);
      }
      if (previous.length >= 3) {
        return previous;
      }
      return [...previous, habitId];
    });

    setOnboardingHabitConfigs((previous) => ({
      ...previous,
      [habitId]: previous[habitId] ?? ensureHabitConfig(habit),
    }));
  };

  const updateOnboardingHabitConfig = (habitId, field, value) => {
    setOnboardingHabitConfigs((previous) => ({
      ...previous,
      [habitId]: {
        ...previous[habitId],
        [field]:
          field === "count" || field === "durationMinutes"
            ? Math.max(0, Number(value) || 0)
            : value,
      },
    }));
  };

  const confirmOnboardingHabits = () => {
    const nextHabits = selectedOnboardingHabits.map((habit) => {
      const config = onboardingHabitConfigs[habit.id] ?? ensureHabitConfig(habit);

      if (config.mode === "frequency") {
        return {
          id: habit.id,
          title: habit.title,
          completions: 0,
          frequencyCount: Math.max(1, Number(config.count) || 1),
          frequencyPeriod: config.period || "day",
          unitType: habit.unitType,
          unit: habit.unit,
          question: habit.question,
          whyPick: habit.whyPick,
          protocol: habit.protocol,
        };
      }

      return {
        id: habit.id,
        title: habit.title,
        completions: 0,
        frequencyCount: 1,
        frequencyPeriod: config.period || "day",
        unitType: habit.unitType,
        unit: habit.unit,
        unitValue:
          config.mode === "duration"
            ? Math.max(1, Number(config.durationMinutes) || 1)
            : config.time || "07:00",
        question: habit.question,
        whyPick: habit.whyPick,
        protocol: habit.protocol,
      };
    });

    if (nextHabits.length > 0) {
      setDailyHabits(nextHabits);
    }
    setShowOnboardingSuccess(true);
  };

  const awardGems = (amount) => {
    setGemWallet((previous) => previous + amount);
    setGemToast(`+${amount} gems earned`);

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    toastTimeoutRef.current = setTimeout(() => {
      setGemToast("");
    }, 2000);
  };

  const recordTaskCompletionForToday = (taskType) => {
    const dateKey = getDateKey(new Date());

    setDailyProgressByDate((previous) => {
      const currentDay = previous[dateKey] ?? getEmptyDayProgress();

      return {
        ...previous,
        [dateKey]: {
          ...currentDay,
          [taskType]: currentDay[taskType] + 1,
        },
      };
    });
  };

  const updateHabitFrequency = (habitId, field, value) => {
    setDailyHabits((previous) =>
      previous.map((habit) => {
        if (habit.id !== habitId) return habit;
        if (field === "frequencyCount") {
          return {
            ...habit,
            frequencyCount: Math.max(0, Number(value) || 0),
          };
        }
        return { ...habit, frequencyPeriod: value };
      }),
    );
  };

  const logHabitCompletion = (habitId) => {
    setDailyHabits((previous) =>
      previous.map((habit) => {
        if (habit.id !== habitId) return habit;
        return { ...habit, completions: habit.completions + 1 };
      }),
    );
    awardGems(HABIT_SCORE);
    recordTaskCompletionForToday("habits");
    setDailyHabitCompletionsByDate((previous) => {
      const currentDay = previous[todayKey] ?? {};
      return {
        ...previous,
        [todayKey]: {
          ...currentDay,
          [habitId]: (currentDay[habitId] ?? 0) + 1,
        },
      };
    });
  };

  const saveJournalEntry = () => {
    const trimmed = journalText.trim();
    if (!trimmed) return;
    setJournalEntries((previous) => [trimmed, ...previous]);
    setJournalText("");
    awardGems(JOURNAL_SCORE);
    recordTaskCompletionForToday("journals");
  };

  // ── Contextual SVG icon helper ──
  const Ico = ({ name, size = 20, stroke = "currentColor", sw = 1.8 }) => {
    const paths = {
      calendar:   <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
      book:       <><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>,
      heart:      <><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></>,
      trophy:     <><polyline points="8 3 5 3 5 7"/><polyline points="16 3 19 3 19 7"/><path d="M8 10a7 7 0 0014 0V3H8v7z"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></>,
      star:       <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
      users:      <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
      gift:       <><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></>,
      watch:      <><circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="M8.55 4.62l-.16-1.03A2 2 0 0110.36 2h3.27a2 2 0 011.97 1.59l-.16 1.03"/><path d="M15.45 19.38l.16 1.03A2 2 0 0113.64 22h-3.27a2 2 0 01-1.97-1.59l.16-1.03"/></>,
      person:     <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
      checklist:  <><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><polyline points="3 6 4 7 6 5"/><polyline points="3 12 4 13 6 11"/><polyline points="3 18 4 19 6 17"/></>,
      bulb:       <><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14H15.09z"/></>,
      tree:       <><path d="M17 21H7"/><path d="M12 21V10"/><path d="M12 10C12 5 8 2 4 2c0 5 4 8 8 8z"/><path d="M12 10c0-5 4-8 8-8 0 5-4 8-8 8z"/></>,
      flame:      <><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></>,
      chart:      <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></>,
      lock:       <><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></>,
      bell:       <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
      layers:     <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
      gem:        <><polyline points="6 3 18 3 22 9 12 22 2 9 6 3"/><line x1="11" y1="3" x2="8" y2="9"/><line x1="13" y1="3" x2="16" y2="9"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="12" y1="22" x2="8" y2="9"/><line x1="12" y1="22" x2="16" y2="9"/></>,
      leaf:       <><path d="M2 22l10-10"/><path d="M16 8C16 5 13 2 2 2c0 11 3 14 14 14a10 10 0 007.17-2.97A10 10 0 0022 8z"/></>,
      share:      <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></>,
      arrow_r:    <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
      arrow_l:    <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
      check:      <><polyline points="20 6 9 17 4 12"/></>,
      circle_dot: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></>,
      reload:     <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></>,
      plus:       <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
      yoga:       <><circle cx="12" cy="4" r="2"/><path d="M9 8h6M9 8l-2 7M15 8l2 7M7 15h10M9 22h6"/></>,
      map:        <><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></>,
      info:       <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
      search:     <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
      home:       <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
      quiz:       <><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></>,
    };
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", flexShrink: 0 }}>
        {paths[name] ?? <circle cx="12" cy="12" r="8"/>}
      </svg>
    );
  };

  const renderSidebar = () => (
    <aside
      className="flex-shrink-0 flex flex-col transition-[width] duration-300"
      style={{
        width: sidebarCollapsed ? 64 : 224,
        background: SIDEBAR_BG,
        borderRight: "1px solid rgba(22,72,64,0.12)",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto",
        overflowX: "hidden",
        zIndex: 10,
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Brand header + collapse toggle */}
      <div
        className="flex items-center px-4 py-5"
        style={{ justifyContent: sidebarCollapsed ? "center" : "space-between" }}
      >
        {!sidebarCollapsed && (
          <span
            className="text-base font-bold tracking-tight select-none"
            style={{ color: SIDEBAR_TEXT }}
          >
            shvasa
          </span>
        )}
        <button
          type="button"
          onClick={() => setSidebarCollapsed((p) => !p)}
          className="flex items-center justify-center rounded-lg p-1.5 transition hover:bg-black/10"
          style={{ color: SIDEBAR_TEXT }}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="#164840" strokeWidth="2.2" strokeLinecap="round">
            {sidebarCollapsed
              ? <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
              : <path d="M11 17l-5-5 5-5M18 17l-5-5 5-5" />}
          </svg>
        </button>
      </div>

      {/* Gem wallet pill */}
      {!sidebarCollapsed && (
        <div
          className="mx-3 mb-3 rounded-2xl px-3 py-2"
          style={{ background: "rgba(22,72,64,0.08)", border: "1px solid rgba(22,72,64,0.12)" }}
        >
          <p className="text-xs font-semibold flex items-center gap-1.5" style={{ color: "#164840" }}>
            <Ico name="gem" size={13} stroke="#164840" sw={2} /> {gemWallet} gems
          </p>
        </div>
      )}

      {/* Nav sections */}
      <nav className="flex flex-1 flex-col px-2 pb-6 mt-1 overflow-y-auto">
        {SIDEBAR_SECTIONS.map((sectionItems, si) => (
          <div
            key={si}
            className={
              si === SIDEBAR_SECTIONS.length - 1
                ? "mt-auto pt-4"
                : si === 0
                ? ""
                : "mt-7"
            }
          >
            {sectionItems.map((item) => {
              const active =
                item.path !== "#" && location.pathname === item.path;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => item.path !== "#" && navigate(item.path)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={[
                    "flex w-full items-center rounded-xl py-2.5 my-0.5 text-sm font-medium transition-all",
                    sidebarCollapsed ? "justify-center px-0" : "gap-3 px-3",
                    active ? "bg-[rgba(22,72,64,0.12)]" : "hover:bg-[rgba(22,72,64,0.06)]",
                  ].join(" ")}
                  style={{ color: SIDEBAR_TEXT }}
                >
                  <span className="flex-shrink-0">
                    <NavIcon icon={item.icon} />
                  </span>
                  {!sidebarCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );

  const renderTopNav = () => (
    <section className="sg-glass-nav rounded-3xl border border-white/20 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-violet-200">{todayDisplayLabel}</p>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">My Shed</h1>
        </div>
      </div>
    </section>
  );

  const logClassCompletion = (classId) => {
    setClasses((previous) =>
      previous.map((item) => {
        if (item.id !== classId) return item;
        return { ...item, completions: item.completions + 1 };
      }),
    );
    awardGems(CLASS_SCORE);
    recordTaskCompletionForToday("classes");
  };

  const renderOnboarding = () => (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        backgroundImage: "url('/forest-bg.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: "#0A3C28",
      }}
    >
      {/* Pink loading panel — slides up from bottom, exits back down */}
      <div
        className="absolute inset-0 flex flex-col"
        style={{
          backgroundColor: "#FDA4BA",
          transform: loadingExiting
            ? "translateY(105%)"
            : `translateY(${Math.max(0, 100 - loadingPercent)}%)`,
          transition: loadingExiting
            ? "transform 0.75s cubic-bezier(0.76, 0, 0.24, 1)"
            : "none",
          willChange: "transform",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 pt-8 sm:px-12 sm:pt-10">
          <span
            className="font-black uppercase tracking-[0.35em]"
            style={{ color: "#164840", fontSize: "clamp(11px, 1.2vw, 15px)" }}
          >
            shvasa
          </span>
          <span
            className="font-medium tracking-widest"
            style={{
              color: "#164840",
              opacity: 0.5,
              fontSize: "clamp(10px, 1vw, 13px)",
            }}
          >
            spiritual garden
          </span>
        </div>

        {/* Giant counter */}
        <div className="flex flex-1 flex-col items-center justify-center select-none">
          <div
            className="font-black leading-none tabular-nums"
            style={{
              fontSize: "clamp(100px, 24vw, 280px)",
              color: "#164840",
              letterSpacing: "-0.04em",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {String(loadingPercent).padStart(2, "0")}
          </div>
          <div
            className="mt-2 font-black uppercase"
            style={{
              fontSize: "clamp(20px, 4vw, 50px)",
              color: "#164840",
              opacity: 0.6,
              letterSpacing: "0.45em",
            }}
          >
            %
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="flex items-end justify-between px-8 pb-8 sm:px-12 sm:pb-10">
          <p
            className="font-semibold uppercase"
            style={{
              color: "#164840",
              opacity: 0.55,
              letterSpacing: "0.22em",
              fontSize: "clamp(9px, 0.9vw, 12px)",
            }}
          >
            growing your garden
          </p>
          <span style={{ fontSize: "clamp(20px, 2.5vw, 30px)", opacity: 0.65 }}>
            🌿
          </span>
        </div>
      </div>

      {/* Forest reveal label — shows behind pink panel as it lifts */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center select-none pointer-events-none"
        style={{ opacity: Math.max(0, (loadingPercent - 80) / 20) }}
      >
        <p
          className="font-semibold uppercase tracking-[0.3em]"
          style={{ color: "#C8F570", fontSize: "clamp(10px, 1.1vw, 14px)" }}
        >
          your sacred space awaits
        </p>
      </div>
    </div>
  );

  // ─── legacy onboarding sections kept for reference but unreachable ───
  const _renderOnboardingLegacy = () => (
    <>
      <section className="sg-card sg-card-primary rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-violet-200">
            Onboarding
          </p>
          <p className="text-xs text-slate-300">
            Step {Math.min(onboardingStep + 1, 4)} of 4
          </p>
        </div>

        {onboardingStep === 0 && (
          <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
            <div className="relative h-36 w-36">
              <div className="absolute inset-0 flex items-center justify-center rounded-full border border-white/10 bg-slate-900/60">
                <span className="text-6xl">🌸</span>
              </div>
              <div className="absolute inset-3 animate-pulse rounded-full bg-gradient-to-br from-fuchsia-400/30 via-violet-400/25 to-emerald-300/30 blur-md" />
            </div>
            <h1 className="mt-8 text-3xl font-semibold text-white sm:text-4xl">
              Coloring Your Garden Spirit...
            </h1>
            <p className="mt-3 max-w-md text-sm text-slate-300 sm:text-base">
              Preparing your sacred space and personal rhythm.
            </p>
            <div className="mt-6 h-2 w-56 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-full animate-pulse bg-gradient-to-r from-violet-400 via-fuchsia-400 to-emerald-300" />
            </div>
          </div>
        )}

        {onboardingStep === 1 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-semibold text-white sm:text-3xl">
              Pick Your Habit Categories
            </h1>
            <p className="text-sm text-slate-300">
              Choose one or more categories. You will see habits from these categories next.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {habitCategoriesData.map((category) => {
                const selected = selectedCategoryIds.includes(category.id);
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => toggleCategorySelection(category.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-violet-300/60 bg-violet-400/20 text-violet-100"
                        : "border-white/10 bg-slate-900/50 text-slate-200 hover:border-violet-300/30"
                    }`}
                  >
                    <p className="text-base font-semibold">{category.label}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setOnboardingStep(0)}
                className="rounded-xl border border-white/20 bg-slate-900/60 px-4 py-2 text-sm text-slate-100 transition hover:border-violet-300/40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setOnboardingStep(2)}
                disabled={selectedCategoryIds.length === 0}
                className="rounded-xl bg-gradient-to-r from-violet-400 to-fuchsia-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {onboardingStep === 2 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-semibold text-white sm:text-3xl">
              Select Up To 3 Habits
            </h1>
            <p className="text-sm text-slate-300">
              Choose up to three habits to start. You can unlock additional habits after maintaining consistency for 3 months.
            </p>

            <div className="flex flex-col gap-3">
              {onboardingHabitsByCategory.length === 0 && (
                <p className="rounded-xl border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-slate-300">
                  No habits available. Select at least one category first.
                </p>
              )}
              {onboardingHabitsByCategory.map((habit) => {
                const isSelected = selectedHabitIds.includes(habit.id);
                return (
                  <div
                    key={habit.id}
                    className={`group rounded-2xl border px-5 py-5 transition-all duration-300 hover:-translate-y-0.5 ${
                      isSelected
                        ? "border-violet-300/60 bg-violet-400/15"
                        : "border-white/10 bg-slate-900/50 hover:border-violet-300/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-slate-100">{habit.title}</span>
                      <button
                        type="button"
                        onClick={() => toggleOnboardingHabit(habit.id)}
                        className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                          isSelected ? "sg-gem-btn-complete" : "sg-gem-btn"
                        }`}
                      >
                        {isSelected ? "✓ Selected" : "Select"}
                      </button>
                    </div>
                    <div className="max-h-0 overflow-hidden transition-all duration-300 ease-in-out group-hover:max-h-32">
                      <p className="mt-3 text-xs font-semibold text-slate-300">Why pick?</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{habit.whyPick}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-slate-300">
              Selected: {selectedHabitIds.length}/3
            </p>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setOnboardingStep(1)}
                className="rounded-xl border border-white/20 bg-slate-900/60 px-4 py-2 text-sm text-slate-100 transition hover:border-violet-300/40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setOnboardingStep(3)}
                disabled={selectedHabitIds.length === 0}
                className="rounded-xl bg-gradient-to-r from-violet-400 to-fuchsia-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {onboardingStep === 3 && (
          <div className="space-y-5">
            <h1 className="text-2xl font-semibold text-white sm:text-3xl">
              Set Units + Protocol
            </h1>
            <p className="text-sm text-slate-300">
              Configure frequency, duration, or specific time for your selected habits.
            </p>

            <div className="space-y-3">
              {selectedOnboardingHabits.map((habit) => {
                const config =
                  onboardingHabitConfigs[habit.id] ?? ensureHabitConfig(habit);
                return (
                  <div
                    key={`config-${habit.id}`}
                    className="rounded-2xl border border-white/10 bg-slate-900/50 p-4"
                  >
                    <p className="text-sm font-semibold text-slate-100">{habit.title}</p>
                    <p className="mt-1 text-xs text-slate-300">{habit.question}</p>
                    <p className="mt-2 text-xs text-slate-300">{habit.protocol}</p>

                    {config.mode === "frequency" && (
                      <div className="mt-3 flex items-center gap-2">
                        <input
                          type="number"
                          min="1"
                          value={config.count ?? 1}
                          onChange={(event) =>
                            updateOnboardingHabitConfig(
                              habit.id,
                              "count",
                              event.target.value,
                            )
                          }
                          className="w-20 rounded-lg border border-white/10 bg-slate-900/70 px-2 py-1.5 text-sm text-slate-100 focus:border-violet-300/40 focus:outline-none"
                        />
                        <select
                          value={config.period ?? "day"}
                          onChange={(event) =>
                            updateOnboardingHabitConfig(
                              habit.id,
                              "period",
                              event.target.value,
                            )
                          }
                          className="rounded-lg border border-white/10 bg-slate-900/70 px-2 py-1.5 text-sm text-slate-100 focus:border-violet-300/40 focus:outline-none"
                        >
                          <option value="day">per day</option>
                          <option value="week">per week</option>
                          <option value="month">per month</option>
                        </select>
                      </div>
                    )}

                    {config.mode === "duration" && (
                      <div className="mt-3 flex items-center gap-2">
                        <input
                          type="number"
                          min="5"
                          value={config.durationMinutes ?? 15}
                          onChange={(event) =>
                            updateOnboardingHabitConfig(
                              habit.id,
                              "durationMinutes",
                              event.target.value,
                            )
                          }
                          className="w-24 rounded-lg border border-white/10 bg-slate-900/70 px-2 py-1.5 text-sm text-slate-100 focus:border-violet-300/40 focus:outline-none"
                        />
                        <span className="text-xs text-slate-300">
                          {habit.unit?.toLowerCase() || "units"}
                        </span>
                        <select
                          value={config.period ?? "day"}
                          onChange={(event) =>
                            updateOnboardingHabitConfig(
                              habit.id,
                              "period",
                              event.target.value,
                            )
                          }
                          className="rounded-lg border border-white/10 bg-slate-900/70 px-2 py-1.5 text-sm text-slate-100 focus:border-violet-300/40 focus:outline-none"
                        >
                          <option value="day">per day</option>
                          <option value="week">per week</option>
                        </select>
                      </div>
                    )}

                    {config.mode === "time" && (
                      <div className="mt-3 flex items-center gap-2">
                        <input
                          type="time"
                          value={config.time ?? "07:00"}
                          onChange={(event) =>
                            updateOnboardingHabitConfig(
                              habit.id,
                              "time",
                              event.target.value,
                            )
                          }
                          className="rounded-lg border border-white/10 bg-slate-900/70 px-2 py-1.5 text-sm text-slate-100 focus:border-violet-300/40 focus:outline-none"
                        />
                        <select
                          value={config.period ?? "day"}
                          onChange={(event) =>
                            updateOnboardingHabitConfig(
                              habit.id,
                              "period",
                              event.target.value,
                            )
                          }
                          className="rounded-lg border border-white/10 bg-slate-900/70 px-2 py-1.5 text-sm text-slate-100 focus:border-violet-300/40 focus:outline-none"
                        >
                          <option value="day">daily</option>
                          <option value="week">weekly</option>
                        </select>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setOnboardingStep(2)}
                className="rounded-xl border border-white/20 bg-slate-900/60 px-4 py-2 text-sm text-slate-100 transition hover:border-violet-300/40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={confirmOnboardingHabits}
                className="rounded-xl bg-gradient-to-r from-violet-400 to-fuchsia-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                Confirm Habits
              </button>
            </div>
          </div>
        )}
      </section>

      {showOnboardingSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="rounded-3xl border border-white/20 bg-white/70 px-8 py-7 text-center backdrop-blur-xl">
            <div className="mx-auto h-20 w-20 animate-pulse rounded-full bg-emerald-200/60 p-3">
              <div className="flex h-full w-full items-center justify-center text-5xl">
                🌸
              </div>
            </div>
            <p className="mt-4 text-lg font-semibold text-slate-900">
              Garden Setup Complete
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Your habit garden is ready to bloom.
            </p>
          </div>
        </div>
      )}
    </>
  );


  const renderDashboard = () => {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

    const cohortCfg = {
      ideal: {
        heroBg: "linear-gradient(135deg, #d4edcb 0%, #a8d89b 100%)",
        accentColor: "#164840",
        quote: "The pose you avoid is often the one you need most. Keep showing up.",
        heroTitle: "Week 2 of 4 — Building rhythm",
        heroSub: "You attended 3 classes last week. Keep the pattern going.",
        progress: 38, progressDone: 5, progressTotal: 13,
        nextClass: "Hatha Flow", nextTime: "7:00 AM with Vikramjeet",
        taskType: "class", taskCTA: "Book now", taskPath: "/book",
        streakWeeks: 3,
      },
      sporadic: {
        heroBg: "linear-gradient(135deg, #fef9c3 0%, #fde047 100%)",
        accentColor: "#ca8a04",
        quote: "Progress, not perfection. Every class you show up to counts.",
        heroTitle: "Week 2 of 4 — Rebuild (lighter)",
        heroSub: "You attended 1 class last week. One class this week keeps momentum.",
        progress: 22, progressDone: 3, progressTotal: 12,
        nextClass: "Gentle Flow (30 min)", nextTime: "6:00 PM with Ananya",
        taskType: "class", taskCTA: "Book now", taskPath: "/book",
        streakWeeks: 1,
      },
      inactive: {
        heroBg: "linear-gradient(135deg, #fde8ee 0%, #f9c8d4 100%)",
        accentColor: "#C46080",
        quote: "The hardest part is beginning. Everything else follows from that first step.",
        heroTitle: "Week 2 — One small win",
        heroSub: "Start small. One class changes everything.",
        progress: 8, progressDone: 1, progressTotal: 2,
        nextClass: "Daily check-in quiz", nextTime: "5 questions · 2 min",
        taskType: "quiz", taskCTA: "Take quiz", taskPath: "/quiz",
        streakWeeks: 0,
      },
      ttc: {
        heroBg: "linear-gradient(135deg, #dbeafe 0%, #93c5fd 100%)",
        accentColor: "#1d4ed8",
        quote: "Teaching yoga is the highest form of practice. You grow as you guide.",
        heroTitle: "TTC Month 1 — Foundation",
        heroSub: "You are 3 modules into your teacher training journey.",
        progress: 25, progressDone: 3, progressTotal: 12,
        nextClass: "Asana Methodology", nextTime: "9:00 AM with Vikramjeet",
        taskType: "class", taskCTA: "Join session", taskPath: "/book",
        streakWeeks: 2,
      },
    };
    const cfg = cohortCfg[selectedCohort];

    const CARD = { background: "rgba(255,255,255,0.92)", border: "1px solid rgba(22,72,64,0.12)" };
    const TILE = { background: "#F2EEE4", border: "1px solid rgba(22,72,64,0.10)" };

    /* ── Calendar helpers ──────────────────────────────── */
    const calYear  = calendarMonth.getFullYear();
    const calMonth = calendarMonth.getMonth();
    const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const DAY_LABELS  = ["Su","Mo","Tu","We","Th","Fr","Sa"];
    const firstDow    = new Date(calYear, calMonth, 1).getDay();   // 0=Sun
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const todayD      = todayDateRef.current;
    const selDate     = selectedDashboardDate
      ? new Date(selectedDashboardDate + "T00:00:00")
      : todayD;

    const calDayCells = [];
    for (let i = 0; i < firstDow; i++) calDayCells.push(null);
    for (let d = 1; d <= daysInMonth; d++) calDayCells.push(d);

    const isToday = (d) =>
      d === todayD.getDate() && calMonth === todayD.getMonth() && calYear === todayD.getFullYear();
    const isSelected = (d) =>
      d === selDate.getDate() && calMonth === selDate.getMonth() && calYear === selDate.getFullYear();
    const isPast = (d) => {
      const cell = new Date(calYear, calMonth, d);
      cell.setHours(0,0,0,0);
      const t = new Date(todayD); t.setHours(0,0,0,0);
      return cell < t;
    };
    const handleDayClick = (d) => {
      const key = getDateKey(new Date(calYear, calMonth, d));
      setSelectedDashboardDate(key);
    };

    /* ── Upcoming task mock data ───────────────────────── */
    const makeKey = (offsetDays) => {
      const d = new Date(todayD);
      d.setDate(d.getDate() + offsetDays);
      return getDateKey(d);
    };
    const taskData = {
      [makeKey(0)]: [
        { type: "class",   title: "Hatha Flow",              time: "7:00 AM",  with: "Vikramjeet", done: false },
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",                     done: true  },
        { type: "habit",   title: "Evening Meditation",      time: "8:00 PM",                     done: false },
        { type: "journal", title: "Reflect on today's class",time: "Post-class",                  done: false },
      ],
      [makeKey(1)]: [
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",  done: false },
        { type: "class",   title: "Pranayama & Breathwork",  time: "6:00 PM",  with: "Ananya", done: false },
      ],
      [makeKey(2)]: [
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",  done: false },
        { type: "habit",   title: "Evening Meditation",      time: "8:00 PM",  done: false },
        { type: "journal", title: "Weekly journal entry",    time: "Evening",   done: false },
      ],
      [makeKey(3)]: [
        { type: "class",   title: "Restorative Yoga",        time: "7:30 AM",  with: "Meera",  done: false },
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",  done: false },
      ],
      [makeKey(4)]: [
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",  done: false },
        { type: "class",   title: "Vinyasa Flow",            time: "5:30 PM",  with: "Raj",    done: false },
        { type: "habit",   title: "Evening Meditation",      time: "8:00 PM",  done: false },
      ],
      [makeKey(-1)]: [
        { type: "class",   title: "Gentle Flow",             time: "6:00 PM",  with: "Ananya", done: true },
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",                  done: true },
        { type: "journal", title: "Journal entry",           time: "Evening",                  done: true },
      ],
      [makeKey(-2)]: [
        { type: "habit",   title: "Morning Pranayama",       time: "6:30 AM",  done: true },
        { type: "habit",   title: "Evening Meditation",      time: "8:00 PM",  done: true },
      ],
    };
    const selectedKey     = getDateKey(selDate);
    const upcomingTasks   = taskData[selectedKey] ?? [];
    const taskTypeStyle = {
      class:   { bg: "rgba(253,164,186,0.15)", color: "#C46080", border: "rgba(253,164,186,0.30)" },
      habit:   { bg: "rgba(22,72,64,0.08)",    color: "#164840", border: "rgba(22,72,64,0.20)"   },
      journal: { bg: "rgba(135,172,82,0.12)",  color: "#4a7c20", border: "rgba(135,172,82,0.25)" },
    };
    const taskIconMap = { class: "yoga", habit: "leaf", journal: "book" };

    /* ── Display label for selected date ──────────────── */
    const selLabel = selDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

    /* ── Next booked class (for Today's task card) ─────── */
    const _dashNow     = new Date();
    const _dashNowMins = _dashNow.getHours() * 60 + _dashNow.getMinutes();
    const _dashTodayK  = getDateKey(_dashNow);
    const nextBooked   = [...bookedClasses]
      .filter(b =>
        b.date > _dashTodayK ||
        (b.date === _dashTodayK && (b.cls.hour * 60 + b.cls.min + b.cls.dur) > _dashNowMins)
      )
      .sort((a, bk) =>
        a.date.localeCompare(bk.date) ||
        (a.cls.hour * 60 + a.cls.min) - (bk.cls.hour * 60 + bk.cls.min)
      )[0] ?? null;
    const _nextStartMins = nextBooked ? nextBooked.cls.hour * 60 + nextBooked.cls.min : 0;
    const _minsUntil     = nextBooked && nextBooked.date === _dashTodayK
      ? _nextStartMins - _dashNowMins : 9999;
    const joinEnabled  = _minsUntil <= 5 && _minsUntil >= -(nextBooked?.cls.dur ?? 0);
    const nextBookedDateLabel = nextBooked
      ? nextBooked.date === _dashTodayK
        ? "Today"
        : new Date(nextBooked.date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
      : null;

    return (
      <div className="w-full min-h-screen">
        {/* Top Nav */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-3"
          style={{ borderBottom: "1px solid rgba(22,72,64,0.12)", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(16px)" }}>
          <div className="flex shrink-0 items-center gap-2">
            {searchExpanded ? (
              <input autoFocus value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => { setSearchExpanded(false); setSearchQuery(""); }}
                placeholder="Search..."
                className="w-44 rounded-xl border px-3 py-1.5 text-sm outline-none transition"
                style={{ borderColor: "rgba(22,72,64,0.20)", color: "#0d2a1a" }} />
            ) : (
              <button onClick={() => setSearchExpanded(true)}
                className="flex h-9 w-9 items-center justify-center rounded-xl transition hover:bg-black/5">
                <Ico name="search" size={16} stroke="#164840" />
              </button>
            )}
          </div>

                    <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => navigate("/itinerary")}
              className="hidden rounded-xl px-4 py-2 text-sm font-semibold transition hover:opacity-90 sm:flex"
              style={{ background: "#164840", color: "#FBF7EF" }}>
              My Plan
            </button>
            <button onClick={() => navigate("/journey")}
              className="hidden rounded-xl px-4 py-2 text-sm font-semibold transition hover:bg-black/5 sm:flex"
              style={{ border: "1px solid rgba(22,72,64,0.20)", color: "#0d2a1a" }}>
              Journey
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-xl transition hover:bg-black/5">
              <Ico name="bell" size={16} stroke="#164840" />
            </button>
            {isLoggedIn ? (
              <div className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" style={{ background: "#FDA4BA", color: "#0d2a1a" }}>P</div>
            ) : (
              <button onClick={() => navigate("/signup")}
                className="rounded-xl px-4 py-1.5 text-sm font-semibold transition hover:bg-black/5"
                style={{ border: "1px solid rgba(22,72,64,0.20)", color: "#0d2a1a" }}>
                Log in / Sign up
              </button>
            )}
          </div>
        </div>

        <div className="px-6 py-8 lg:px-10">
          {/* Demo cohort toggle */}
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Demo cohort:</span>
            {[["ideal", "Ideal"], ["sporadic", "Sporadic"], ["inactive", "Inactive"], ["ttc", "TTC"]].map(([c, lbl]) => (
              <button key={c} onClick={() => setSelectedCohort(c)}
                className="rounded-xl px-4 py-1.5 text-sm font-semibold transition"
                style={{
                  background: selectedCohort === c ? "#FDA4BA" : "#F2EEE4",
                  color: "#0d2a1a",
                  border: selectedCohort === c ? "none" : "1px solid rgba(22,72,64,0.18)",
                }}>
                {lbl}
              </button>
            ))}
          </div>

          {/* Greeting */}
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl" style={{ color: "#0d2a1a" }}>{greeting}, Priyanka</h1>
              <p className="mt-1 text-sm font-medium" style={{ color: "#6b8f5a" }}>Week 2 — House Agni</p>
            </div>
            <div className="shrink-0 rounded-2xl px-4 py-2 text-sm font-semibold" style={{ background: "rgba(255,255,255,0.92)", border: "1px solid rgba(253,164,186,0.35)", color: "#FDA4BA" }}>
              {cfg.streakWeeks > 0 ? `${cfg.streakWeeks}-week streak` : "Start your streak"}
            </div>
          </div>

          {/* ── TIER 1: 2 × 2 grid ─────────────────────────── */}
          <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-5">

            {/* TOP LEFT — Plan / Journey card (entire card navigates to itinerary) */}
            <div
              className="lg:col-span-3 rounded-3xl p-6 cursor-pointer transition hover:shadow-lg"
              onClick={() => navigate("/itinerary")}
              style={{ background: cfg.heroBg, border: "1px solid rgba(22,72,64,0.15)" }}
            >
              {/* Motivational quote — standalone, no pill */}
              <p className="mb-5 text-sm font-medium italic leading-relaxed" style={{ color: "#2a5a35" }}>
                "{cfg.quote}"
              </p>

              {/* Month Journey label */}
              <div className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: "#6b8f5a" }}>June Journey</div>

              {/* Week title */}
              <div className="mb-1 text-xl font-bold" style={{ color: "#0d2a1a" }}>{cfg.heroTitle}</div>
              <div className="mb-4 text-sm font-medium" style={{ color: "#2a5a35" }}>{cfg.heroSub}</div>

              {/* Progress tracker */}
              <div className="mb-1 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(22,72,64,0.18)" }}>
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${cfg.progress}%`, background: cfg.accentColor }} />
              </div>
              <div className="mb-5 text-xs font-medium" style={{ color: "#6b8f5a" }}>
                {cfg.progressDone} of {cfg.progressTotal} tasks completed
              </div>

              {/* Today's task — driven by bookedClasses */}
              <div className="flex items-center justify-between rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.50)" }}
                onClick={e => e.stopPropagation()}>
                {nextBooked ? (
                  <>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#6b8f5a" }}>Next class</div>
                        <span className="rounded-full px-2 py-0.5 text-[9px] font-bold" style={{ background: "rgba(22,72,64,0.10)", color: "#164840" }}>
                          {nextBookedDateLabel}
                        </span>
                      </div>
                      <div className="text-base font-bold truncate" style={{ color: "#0d2a1a" }}>{nextBooked.cls.name}</div>
                      <div className="text-xs font-medium" style={{ color: "#2a5a35" }}>
                        {nextBooked.cls.time} · {nextBooked.cls.teacher}
                        {_minsUntil > 0 && _minsUntil < 60 && (
                          <span style={{ color: "#C46080" }}> · in {_minsUntil} min</span>
                        )}
                      </div>
                    </div>
                    <button
                      disabled={!joinEnabled}
                      className="ml-4 shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition"
                      style={{
                        background: joinEnabled ? "#164840" : "rgba(22,72,64,0.08)",
                        color: joinEnabled ? "#FBF7EF" : "#9bb89b",
                        border: joinEnabled ? "none" : "1px solid rgba(22,72,64,0.15)",
                        cursor: joinEnabled ? "pointer" : "not-allowed",
                      }}
                      onClick={e => { e.stopPropagation(); if (joinEnabled) navigate("/my-classes"); }}>
                      {joinEnabled ? "Join now" : "Join now"}
                    </button>
                  </>
                ) : (
                  <>
                    <div>
                      <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: "#6b8f5a" }}>Today's task</div>
                      <div className="text-base font-bold" style={{ color: "#0d2a1a" }}>Book a class</div>
                      <div className="text-xs font-medium" style={{ color: "#2a5a35" }}>No upcoming classes · browse the schedule</div>
                    </div>
                    <button
                      className="ml-4 shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition hover:opacity-90"
                      style={{ background: "#164840", color: "#FBF7EF" }}
                      onClick={e => { e.stopPropagation(); navigate("/book"); }}>
                      Book now
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* TOP RIGHT — Monthly calendar */}
            <div className="lg:col-span-2 rounded-3xl p-5" style={CARD}>
              {/* Month navigation */}
              <div className="mb-4 flex items-center justify-between">
                <button
                  className="flex h-7 w-7 items-center justify-center rounded-lg transition hover:bg-black/5"
                  onClick={() => setCalendarMonth(new Date(calYear, calMonth - 1, 1))}>
                  <Ico name="arrow_l" size={14} stroke="#164840" />
                </button>
                <span className="text-sm font-bold" style={{ color: "#0d2a1a" }}>
                  {MONTH_NAMES[calMonth]} {calYear}
                </span>
                <button
                  className="flex h-7 w-7 items-center justify-center rounded-lg transition hover:bg-black/5"
                  onClick={() => setCalendarMonth(new Date(calYear, calMonth + 1, 1))}>
                  <Ico name="arrow_r" size={14} stroke="#164840" />
                </button>
              </div>

              {/* Day-of-week headers */}
              <div className="mb-1 grid grid-cols-7 gap-0.5">
                {DAY_LABELS.map(d => (
                  <div key={d} className="text-center text-[9px] font-bold uppercase" style={{ color: "#6b8f5a" }}>{d}</div>
                ))}
              </div>

              {/* Date grid */}
              <div className="grid grid-cols-7 gap-0.5">
                {calDayCells.map((d, i) => {
                  if (!d) return <div key={`e${i}`} />;
                  const today   = isToday(d);
                  const sel     = isSelected(d);
                  const past    = isPast(d);
                  return (
                    <button
                      key={d}
                      onClick={() => handleDayClick(d)}
                      className="flex h-8 w-full items-center justify-center rounded-lg text-xs font-semibold transition"
                      style={{
                        background: sel ? "#164840" : today ? "rgba(22,72,64,0.12)" : "transparent",
                        color: sel ? "#FBF7EF" : today ? "#164840" : past ? "#9bb89b" : "#0d2a1a",
                        fontWeight: today || sel ? 700 : 500,
                        border: today && !sel ? "1.5px solid rgba(22,72,64,0.30)" : "none",
                      }}>
                      {d}
                    </button>
                  );
                })}
              </div>

              {/* Today jump */}
              <div className="mt-3 flex justify-center">
                <button
                  className="rounded-lg px-3 py-1 text-[10px] font-bold uppercase tracking-wide transition hover:bg-black/5"
                  style={{ color: "#6b8f5a" }}
                  onClick={() => { setCalendarMonth(new Date(todayD.getFullYear(), todayD.getMonth(), 1)); setSelectedDashboardDate(todayKey); }}>
                  Today
                </button>
              </div>
            </div>

            {/* BOTTOM LEFT — My Progress */}
            <div className="lg:col-span-3 rounded-3xl p-5" style={CARD}>
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>My progress</div>
                <button className="text-[10px] font-bold uppercase tracking-wider transition hover:opacity-70"
                  style={{ color: "#164840" }} onClick={() => navigate("/progress")}>
                  View all →
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "trophy",    num: "#4",  label: "House rank",        sub: "House Agni",       to: "/house"     },
                  { icon: "calendar",  num: "3",   label: "Classes this week", sub: "Goal: 4",          to: "/my-classes"},
                  { icon: "heart",     num: "62",  label: "Wellness score",    sub: "+5 this week",     to: "/wellness"  },
                  { icon: "checklist", num: "3",   label: "Habits tracked",    sub: "Today",            to: "/habits"    },
                ].map(s => (
                  <button
                    key={s.label}
                    className="rounded-2xl p-4 text-left transition hover:brightness-105 active:scale-95"
                    style={TILE}
                    onClick={() => navigate(s.to)}>
                    <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "rgba(22,72,64,0.08)" }}>
                      <Ico name={s.icon} size={16} stroke="#2a5a35" />
                    </div>
                    <div className="text-2xl font-bold" style={{ color: "#0d2a1a" }}>{s.num}</div>
                    <div className="text-xs font-semibold mt-0.5" style={{ color: "#2a5a35" }}>{s.label}</div>
                    <div className="text-xs font-medium" style={{ color: "#6b8f5a" }}>{s.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* BOTTOM RIGHT — Upcoming tasks */}
            <div className="lg:col-span-2 rounded-3xl p-5 flex flex-col" style={CARD}>
              <div className="mb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Upcoming tasks</div>
              <div className="mb-4 text-sm font-semibold" style={{ color: "#0d2a1a" }}>{selLabel}</div>

              {upcomingTasks.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(22,72,64,0.06)" }}>
                    <Ico name="leaf" size={22} stroke="#6b8f5a" />
                  </div>
                  <p className="text-center text-sm font-medium" style={{ color: "#6b8f5a" }}>Rest day — nothing scheduled</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {upcomingTasks.map((t, i) => {
                    const ts = taskTypeStyle[t.type];
                    return (
                      <div key={i} className="flex items-start gap-3 rounded-2xl p-3"
                        style={{ background: ts.bg, border: `1px solid ${ts.border}` }}>
                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                          style={{ background: "rgba(255,255,255,0.55)" }}>
                          {t.done
                            ? <Ico name="check" size={13} stroke={ts.color} sw={2.5} />
                            : <Ico name={taskIconMap[t.type]} size={13} stroke={ts.color} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold leading-snug" style={{ color: "#0d2a1a", textDecoration: t.done ? "line-through" : "none", opacity: t.done ? 0.55 : 1 }}>
                            {t.title}
                          </div>
                          <div className="mt-0.5 text-[10px] font-medium" style={{ color: ts.color }}>
                            {t.time}{t.with ? ` · ${t.with}` : ""}
                          </div>
                        </div>
                        <span className="shrink-0 self-start rounded-full px-2 py-0.5 text-[9px] font-bold uppercase"
                          style={{ background: "rgba(255,255,255,0.55)", color: ts.color }}>
                          {t.type}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* ── TIER 2: Feature cards ─────────────────────── */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {/* Card 1 — Sync Wearables */}
            <div className="rounded-3xl p-5 flex flex-col" style={CARD}>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "rgba(22,72,64,0.08)" }}>
                  <Ico name="watch" size={20} stroke="#164840" />
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: "#0d2a1a" }}>Sync Wearables</div>
                  <div className="text-[10px] font-medium" style={{ color: "#6b8f5a" }}>Apple Watch · Fitbit · Garmin</div>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-3">
                <div className="rounded-2xl p-3" style={TILE}>
                  <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "#6b8f5a" }}>Sleep</div>
                  <div className="text-xl font-bold" style={{ color: "#0d2a1a" }}>7h 24m</div>
                  <div className="text-[10px] font-medium mt-0.5" style={{ color: "#6b8f5a" }}>Last night · Good</div>
                </div>
                <div className="rounded-2xl p-3" style={TILE}>
                  <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "#6b8f5a" }}>Steps</div>
                  <div className="text-xl font-bold" style={{ color: "#0d2a1a" }}>6,842</div>
                  <div className="text-[10px] font-medium mt-0.5" style={{ color: "#6b8f5a" }}>Today · 68% of goal</div>
                </div>
              </div>
              <button className="mt-4 w-full rounded-xl py-2.5 text-xs font-bold transition hover:opacity-90"
                style={{ background: "rgba(22,72,64,0.07)", color: "#164840", border: "1px solid rgba(22,72,64,0.15)" }}>
                Connect device
              </button>
            </div>

            {/* Card 2 — Community */}
            <div className="rounded-3xl p-5 flex flex-col cursor-pointer transition hover:shadow-md"
              style={CARD} onClick={() => navigate("/community")}>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "rgba(22,72,64,0.08)" }}>
                  <Ico name="users" size={20} stroke="#164840" />
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: "#0d2a1a" }}>Community</div>
                  <div className="text-[10px] font-medium" style={{ color: "#6b8f5a" }}>House Agni · 48 members</div>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                {[
                  { name: "Priya K.",   status: "In class · Yin Yoga",      online: true  },
                  { name: "Rahul M.",   status: "Active · just checked in",  online: true  },
                ].map(f => (
                  <div key={f.name} className="flex items-center gap-3 rounded-2xl p-3" style={TILE}>
                    <div className="relative shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold"
                        style={{ background: "rgba(22,72,64,0.12)", color: "#164840" }}>
                        {f.name.split(" ").map(w=>w[0]).join("")}
                      </div>
                      {f.online && (
                        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate" style={{ color: "#0d2a1a" }}>{f.name}</div>
                      <div className="text-[10px] font-medium truncate" style={{ color: "#6b8f5a" }}>{f.status}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-wide text-center" style={{ color: "#164840" }}>
                View community →
              </div>
            </div>

            {/* Card 3 — Your Avatar */}
            <div className="rounded-3xl p-5 flex flex-col" style={CARD}>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "rgba(22,72,64,0.08)" }}>
                  <Ico name="person" size={20} stroke="#164840" />
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: "#0d2a1a" }}>Your Avatar</div>
                  <div className="text-[10px] font-medium" style={{ color: "#6b8f5a" }}>Level 4 · Forest Wanderer</div>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                {[
                  { icon: "🏆", title: "Milestone unlocked",  desc: "7-day streak · Consistency Badge"  },
                  { icon: "🌱", title: "New reward earned",    desc: "Silver Oak Sapling · plant it now" },
                ].map(n => (
                  <div key={n.title} className="flex items-start gap-3 rounded-2xl p-3" style={TILE}>
                    <span className="text-xl leading-none mt-0.5">{n.icon}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold" style={{ color: "#0d2a1a" }}>{n.title}</div>
                      <div className="text-[10px] font-medium mt-0.5" style={{ color: "#6b8f5a" }}>{n.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full rounded-xl py-2.5 text-xs font-bold transition hover:opacity-90"
                style={{ background: "rgba(22,72,64,0.07)", color: "#164840", border: "1px solid rgba(22,72,64,0.15)" }}>
                View avatar
              </button>
            </div>

          </div>

          {/* ── TIER 3: Favourite teachers + Rate experience ── */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

            {/* 2/3 — Favourite teachers */}
            <div className="lg:col-span-2 rounded-3xl p-6" style={CARD}>
              <div className="mb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Favourite teachers</div>
              <div className="mb-4 text-xs font-medium" style={{ color: "#6b8f5a" }}>Tap a teacher to see their full schedule</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Ananya Sharma",    classes: 12, specialty: "Pranayama · Meditation" },
                  { name: "Raj Patel",         classes: 8,  specialty: "Hatha · Vinyasa"        },
                  { name: "Meera Singh",       classes: 10, specialty: "Yin · Restorative"      },
                  { name: "Vikramjeet Kumar",  classes: 6,  specialty: "Hatha · Pranayama"      },
                ].map(t => (
                  <button
                    key={t.name}
                    onClick={() => { setBookTeacherFilter(t.name); navigate("/book"); }}
                    className="rounded-2xl p-4 text-left transition hover:shadow-sm active:scale-95"
                    style={{
                      background: "transparent",
                      border: "1.5px solid rgba(22,72,64,0.15)",
                    }}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                        style={{ background: "rgba(22,72,64,0.08)", color: "#164840" }}>
                        {t.name.split(" ").map(w => w[0]).join("")}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate" style={{ color: "#0d2a1a" }}>{t.name}</div>
                        <div className="text-[10px] font-medium" style={{ color: "#6b8f5a" }}>{t.specialty}</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-semibold" style={{ color: "#164840" }}>{t.classes} classes / week</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 1/3 — Rate your experience */}
            <div className="rounded-3xl p-6 flex flex-col" style={CARD}>
              <div className="mb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Rate your experience</div>
              <p className="mb-6 text-sm font-medium leading-relaxed flex-1" style={{ color: "#2a5a35" }}>
                Loving Shvasa? Share your story and help others find their practice.
              </p>
              <div className="space-y-3">
                <a
                  href="https://g.page/r/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl py-3 text-sm font-bold transition hover:opacity-90"
                  style={{ background: "#164840", color: "#FBF7EF" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Review on Google
                </a>
                <a
                  href="https://www.trustpilot.com/review/shvasa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-xl py-3 text-sm font-bold transition hover:opacity-90"
                  style={{ background: "#00B67A", color: "#fff" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  Review on Trustpilot
                </a>
              </div>
            </div>
          </div>

          {/* ── TIER 4: Quick tools + Refer a friend ──────────── */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

            {/* 1/3 — Refer a friend */}
            <div className="rounded-3xl p-6 flex flex-col cursor-pointer transition hover:shadow-md"
              style={{ ...CARD, background: "linear-gradient(135deg, rgba(22,72,64,0.06) 0%, rgba(135,172,82,0.08) 100%)" }}
              onClick={() => navigate("/referral")}>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "rgba(22,72,64,0.10)" }}>
                <Ico name="share" size={20} stroke="#164840" />
              </div>
              <div className="mb-1 text-sm font-bold" style={{ color: "#0d2a1a" }}>Refer a Friend</div>
              <div className="text-xs font-semibold mb-4" style={{ color: "#164840" }}>Rewards on every referral</div>
              <p className="text-xs font-medium flex-1" style={{ color: "#6b8f5a" }}>
                Invite friends to Shvasa and earn exclusive rewards — for you and them.
              </p>
              <div className="mt-4 text-xs font-bold" style={{ color: "#164840" }}>Invite now →</div>
            </div>

            {/* 2/3 — Quick tools */}
            <div className="lg:col-span-2 rounded-3xl p-6" style={CARD}>
              <div className="mb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Quick tools</div>
              <div className="mb-4 text-xs font-medium" style={{ color: "#6b8f5a" }}>Explore more of what Shvasa has to offer</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "🧘", name: "Dosha Test",  desc: "Discover your Ayurvedic type",  action: () => {} },
                  { icon: "📝", name: "Daily Quiz",  desc: "Check in with yourself",         action: () => navigate("/quiz") },
                  { icon: "🥗", name: "Nutrition",   desc: "Personalised eating guide",      action: () => {} },
                  { icon: "💬", name: "Support",     desc: "Chat with our wellness team",    action: () => {} },
                ].map(t => (
                  <button
                    key={t.name}
                    onClick={t.action}
                    className="flex items-center gap-4 rounded-2xl p-4 text-left transition hover:shadow-sm active:scale-95"
                    style={{ background: "#F2EEE4", border: "1px solid rgba(22,72,64,0.10)" }}>
                    <span className="text-2xl leading-none">{t.icon}</span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold" style={{ color: "#0d2a1a" }}>{t.name}</div>
                      <div className="text-[10px] font-medium mt-0.5" style={{ color: "#6b8f5a" }}>{t.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  };

  const renderSignup = () => {
    const totalSteps = 8;
    const goals = ["Stress relief","Better sleep","Flexibility","Weight management","Strength building","Mental clarity","Spiritual growth","Energy boost","Better posture","Anxiety management","Back pain relief","Athletic performance"];
    const conditions = ["None","Lower back pain","Knee issues","Shoulder injury","High blood pressure","Pregnancy","Type 2 diabetes","Anxiety / Depression","Arthritis","Neck pain","Heart condition","Osteoporosis","Sciatica"];
    const habits = [
      { id:"morning-pranayama", icon:"leaf",      title:"Morning Pranayama",     desc:"Breathwork to start your day" },
      { id:"evening-meditation",icon:"circle_dot",title:"Evening Meditation",    desc:"Wind down with mindfulness" },
      { id:"yoga-nidra",        icon:"layers",    title:"Yoga Nidra",            desc:"Yogic sleep for deep rest" },
      { id:"sun-salutations",   icon:"reload",    title:"Sun Salutations",       desc:"12 poses to energise the body" },
      { id:"daily-journaling",  icon:"book",      title:"Daily Journaling",      desc:"Reflect and set intentions" },
      { id:"breathwork",        icon:"bulb",      title:"Conscious Breathwork",  desc:"Shift your nervous system" },
      { id:"gratitude",         icon:"heart",     title:"Gratitude Practice",    desc:"Cultivate a positive mindset" },
      { id:"digital-detox",     icon:"info",      title:"Morning Digital Detox", desc:"Screen-free first 30 min" },
      { id:"cold-shower",       icon:"plus",      title:"Cold Shower",           desc:"Boost circulation and mood" },
      { id:"walking-meditation",icon:"map",       title:"Walking Meditation",    desc:"Mindfulness in movement" },
      { id:"evening-stretching",icon:"yoga",      title:"Evening Stretching",    desc:"Prepare your body for sleep" },
      { id:"savasana",          icon:"star",      title:"Daily Savasana",        desc:"5 min of conscious rest" },
    ];
    const stepTitles = ["Create your account","Tell us about yourself","Any health considerations?","Choose your first habit","Choose your second habit","Choose your third habit","Your schedule","You are all set"];
    const stepSubs   = ["Join the Shvasa community","Help us personalise your experience","We will make sure every class is safe for you","Pick a habit to build first","Add a second practice to your routine","Complete your habit trio","When do you want to practice?","Your journey begins now"];
    const alreadySelected = [signupData.habit1, signupData.habit2, signupData.habit3].filter(Boolean);

    const renderStepContent = () => {
      switch (signupStep) {
        case 1:
          return (
            <div className="space-y-3">
              {[["G", "Continue with Google"], ["A", "Continue with Apple"]].map(([ic, lbl]) => (
                <button key={lbl} className="flex w-full items-center justify-center gap-3 rounded-xl border py-3 text-sm font-semibold transition hover:bg-gray-50" style={{ borderColor: "#d1d5db", color: "#1a1a1a" }}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold" style={{ background: "#f3f4f6" }}>{ic}</span>{lbl}
                </button>
              ))}
              <div className="flex items-center gap-3 py-1"><div className="h-px flex-1 bg-gray-200" /><span className="text-xs text-gray-400">or</span><div className="h-px flex-1 bg-gray-200" /></div>
              <input type="email"     placeholder="Email address"           className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#164840] transition text-gray-800" />
              <input type="tel"       placeholder="Phone number (optional)" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#164840] transition text-gray-800" />
              <input type="password"  placeholder="Create a password"       className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#164840] transition text-gray-800" />
            </div>
          );
        case 2:
          return (
            <div className="space-y-4">
              <input type="text"   placeholder="Your name" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#164840] transition text-gray-800" />
              <input type="number" placeholder="Your age"  min="10" max="100" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#164840] transition text-gray-800" />
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">Goals - pick all that apply</p>
                <div className="flex flex-wrap gap-2">
                  {goals.map(g => (
                    <button key={g} onClick={() => { const cur = signupData.goals ?? []; setSignupData(d => ({ ...d, goals: cur.includes(g) ? cur.filter(x => x !== g) : [...cur, g] })); }}
                      className="rounded-full px-3 py-1.5 text-xs font-semibold transition" style={{ background: (signupData.goals ?? []).includes(g) ? "#164840" : "#f3f4f6", color: (signupData.goals ?? []).includes(g) ? "white" : "#374151" }}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        case 3:
          return (
            <div>
              <p className="mb-3 text-xs text-gray-500 font-medium">Select any that apply. We will adapt class recommendations accordingly.</p>
              <div className="flex flex-wrap gap-2">
                {conditions.map(c => (
                  <button key={c} onClick={() => { const cur = signupData.conditions ?? []; setSignupData(d => ({ ...d, conditions: cur.includes(c) ? cur.filter(x => x !== c) : [...cur, c] })); }}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold transition" style={{ background: (signupData.conditions ?? []).includes(c) ? "#164840" : "#f3f4f6", color: (signupData.conditions ?? []).includes(c) ? "white" : "#374151" }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          );
        case 4: case 5: case 6: {
          const habitKey = signupStep === 4 ? "habit1" : signupStep === 5 ? "habit2" : "habit3";
          const available = habits.filter(h => !alreadySelected.includes(h.id) || signupData[habitKey] === h.id);
          return (
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {available.map(h => (
                <button key={h.id} onClick={() => setSignupData(d => ({ ...d, [habitKey]: d[habitKey] === h.id ? undefined : h.id }))}
                  className="flex w-full items-center gap-3 rounded-xl border p-3 text-left transition" style={{ borderColor: signupData[habitKey] === h.id ? "#164840" : "#e5e7eb", background: signupData[habitKey] === h.id ? "#EAF5EE" : "white" }}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: signupData[habitKey] === h.id ? "#164840" : "#f3f4f6" }}>
                    <Ico name={h.icon} size={18} stroke={signupData[habitKey] === h.id ? "white" : "#374151"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold" style={{ color: "#1a1a1a" }}>{h.title}</div>
                    <div className="text-xs font-medium text-gray-400">{h.desc}</div>
                  </div>
                  {signupData[habitKey] === h.id && <div className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full" style={{ background: "#164840" }}><Ico name="check" size={12} stroke="white" sw={2.5} /></div>}
                </button>
              ))}
            </div>
          );
        }
        case 7:
          return (
            <div className="space-y-5">
              {[["primaryPeriod","primaryTime","07:00","Primary time slot"],["altPeriod","altTime","18:00","Alternative time slot"]].map(([pk,tk,dt,label]) => (
                <div key={label}>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">{label}</p>
                  <div className="mb-2.5 grid grid-cols-3 gap-2">
                    {["Morning","Afternoon","Evening"].map(t => (
                      <button key={`${pk}-${t}`} onClick={() => setSignupData(d => ({ ...d, [pk]: t }))}
                        className="rounded-xl py-2.5 text-sm font-semibold transition" style={{ background: signupData[pk] === t ? "#164840" : "#f3f4f6", color: signupData[pk] === t ? "white" : "#374151" }}>
                        {t}
                      </button>
                    ))}
                  </div>
                  <input type="time" defaultValue={dt} className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#164840] transition text-gray-800"
                    onChange={e => setSignupData(d => ({ ...d, [tk]: e.target.value }))} />
                </div>
              ))}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">Weekly class goal</p>
                <div className="grid grid-cols-4 gap-2">
                  {[1,2,3,"4+"].map(n => (
                    <button key={n} onClick={() => setSignupData(d => ({ ...d, weeklyGoal: n }))}
                      className="rounded-xl py-3 text-sm font-bold transition" style={{ background: signupData.weeklyGoal === n ? "#164840" : "#f3f4f6", color: signupData.weeklyGoal === n ? "white" : "#374151" }}>
                      {n}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs font-medium text-gray-400">classes per week - your streak tracks against this</p>
              </div>
            </div>
          );
        case 8: {
          const selectedHabits = [signupData.habit1, signupData.habit2, signupData.habit3].map(id => habits.find(h => h.id === id));
          return (
            <div className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: "#EAF5EE" }}>
                <Ico name="leaf" size={40} stroke="#164840" sw={1.5} />
              </div>
              <h3 className="mb-2 text-xl font-bold" style={{ color: "#164840" }}>Your garden is ready</h3>
              <p className="mb-6 text-sm font-medium text-gray-500">Your first class, {signupData.weeklyGoal ?? 2} classes/week goal, and 3 habits are set. Let's grow.</p>
              <div className="mb-6 space-y-2">
                {selectedHabits.map((h, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: "#f3f4f6" }}>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: "#164840" }}>
                      <Ico name={h?.icon ?? "leaf"} size={16} stroke="white" />
                    </div>
                    <span className="text-sm font-semibold" style={{ color: "#164840" }}>{h?.title ?? `Habit ${i + 1} not selected`}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        default: return null;
      }
    };

    return (
      <div className="w-full min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <button onClick={() => signupStep > 1 ? setSignupStep(s => s - 1) : navigate("/dashboard")}
            className="mb-5 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70" style={{ color: "#6b8f5a" }}>
            <Ico name="arrow_l" size={16} stroke="#164840" /> {signupStep > 1 ? "Back" : "Back to site"}
          </button>
          <div className="rounded-3xl p-8" style={{ background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)" }}>
            <div className="mb-5 flex gap-1">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div key={i} className="h-1.5 flex-1 rounded-full transition-all" style={{ background: i < signupStep ? "#164840" : "#e5e7eb" }} />
              ))}
            </div>
            <div className="mb-1 text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(22,72,64,0.50)" }}>Step {signupStep} of {totalSteps}</div>
            <h2 className="mb-1 text-xl font-bold" style={{ color: "#164840" }}>{stepTitles[signupStep - 1]}</h2>
            <p className="mb-6 text-sm font-medium text-gray-400">{stepSubs[signupStep - 1]}</p>
            {renderStepContent()}
            <button onClick={() => { if (signupStep < totalSteps) setSignupStep(s => s + 1); else { setIsLoggedIn(true); navigate("/dashboard"); } }}
              className="mt-6 w-full rounded-xl py-3 text-sm font-bold text-white transition hover:opacity-90 flex items-center justify-center gap-2"
              style={{ background: "#164840" }}>
              {signupStep === totalSteps ? "Start my journey" : signupStep === 7 ? "Set my schedule" : "Continue"}
              {signupStep < totalSteps && <Ico name="arrow_r" size={15} stroke="white" />}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderItinerary = () => {
    const itCfg = {
      ideal: {
        banner: "On track. You are hitting your goal and future weeks scale with you.",
        bannerBg: "#e0f5e6", bannerColor: "#164840",
        arcColor: "#164840", steps: 9,
        weekTheme: ["Foundation","Building rhythm","Deepening","Your first month"],
        weekStatus: ["done","current","locked","locked"],
        currentWeekSteps: [
          { day: "Mon", title: "Morning Hatha Flow",             tag: "class",   done: true  },
          { day: "Wed", title: "Sync your wearable",             tag: "product", done: true  },
          { day: "Fri", title: "Vinyasa with Vikramjeet",        tag: "class",   today: true },
          { day: "Sun", title: "Restorative + journal entry",    tag: "product", done: false },
        ],
        lockedPreviews: {
          2: "3 classes + daily quiz streak + create your avatar.",
          3: "Month-end review, first-month certificate, and your Month 2 plan.",
        },
      },
      sporadic: {
        banner: "We noticed last week was busy. Week 2 is lighter - let's rebuild the rhythm.",
        bannerBg: "#edf4e0", bannerColor: "#164840",
        arcColor: "#87AC52", steps: 5,
        weekTheme: ["Foundation","Rebuild (lighter)","Adapts to Week 2","Week 4"],
        weekStatus: ["done","current","locked","locked"],
        currentWeekSteps: [
          { day: "Tue",     title: "Gentle Flow (30 min)",        tag: "class",   done: true  },
          { day: "Thu",     title: "Take the daily quiz",         tag: "product", today: true },
          { day: "Weekend", title: "One class - your pick of 3",  tag: "class",   done: false },
        ],
        lockedPreviews: {
          2: "Not fixed yet - rebuilds based on how Week 2 goes. Hit your goal and the next week is fuller.",
          3: "Week 4 unlocks when Week 3 is complete.",
        },
      },
      inactive: {
        banner: "No pressure. This week has just one goal: show up once. That is the whole plan.",
        bannerBg: "#fde8ee", bannerColor: "#C46080",
        arcColor: "#C46080", steps: 1,
        weekTheme: ["Just start","One small win","Grows with you","Week 4"],
        weekStatus: ["done","current","locked","locked"],
        currentWeekSteps: [
          { day: "Today",   title: "A 15-min beginner class",    tag: "class",   today: true },
          { day: "Any day", title: "Rate how you felt after",    tag: "product", done: false },
        ],
        lockedPreviews: {
          2: "Attend one class this week and Week 3 unlocks two - plus your wellness score.",
          3: "We build up only as fast as you do.",
        },
      },
    };
    const cfg = itCfg[selectedCohort];
    const CARD = { background: "rgba(255,255,255,0.92)", border: "1px solid rgba(22,72,64,0.12)" };
    const currentGoal = selectedCohort === "inactive" ? 1 : selectedCohort === "sporadic" ? 2 : 3;
    const bonusDoneWeeks = selectedCohort === "ideal" ? 2 : 0;
    const showNudge = selectedCohort === "ideal" && bonusDoneWeeks >= 2;

    return (
      <div className="w-full px-6 py-8 lg:px-10">
        <div className="mb-6">
          <button onClick={() => navigate("/dashboard")} className="mb-4 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70" style={{ color: "#6b8f5a" }}>
            <Ico name="arrow_l" size={16} stroke="#164840" /> Dashboard
          </button>
          <h1 className="text-3xl font-bold" style={{ color: "#0d2a1a" }}>Your 30-day journey</h1>
          <p className="mt-1 text-sm font-medium" style={{ color: "#6b8f5a" }}>Week-by-week reveal - products woven in - adapts to your cohort</p>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Demo cohort:</span>
          {[["ideal","Ideal"],["sporadic","Sporadic"],["inactive","Inactive"]].map(([c,lbl]) => (
            <button key={c} onClick={() => setSelectedCohort(c)}
              className="rounded-xl px-4 py-1.5 text-sm font-semibold transition"
              style={{ background: selectedCohort === c ? "#FDA4BA" : "#F2EEE4", color: selectedCohort === c ? "#0d2a1a" : "#0d2a1a", border: selectedCohort === c ? "none" : "1px solid rgba(22,72,64,0.18)" }}>
              {lbl}
            </button>
          ))}
        </div>

        <div className="max-w-3xl space-y-4">
          {/* Cohort banner */}
          <div className="rounded-2xl px-4 py-3 text-sm font-semibold" style={{ background: cfg.bannerBg, color: cfg.bannerColor, border: `1px solid ${cfg.arcColor}30` }}>
            {cfg.banner}
          </div>

          {/* Progress summary */}
          <div className="flex items-center gap-4 rounded-2xl p-4" style={CARD}>
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full" style={{ border: `4px solid ${cfg.arcColor}` }}>
              <div className="text-lg font-bold leading-none" style={{ color: "#0d2a1a" }}>{cfg.steps}</div>
              <div className="text-[9px] font-semibold" style={{ color: "#6b8f5a" }}>of 30</div>
            </div>
            <div className="text-sm font-medium" style={{ color: "#2a5a35" }}>
              <strong style={{ color: "#0d2a1a", fontWeight: 700 }}>Week 2 in progress.</strong> Complete this week's steps to unlock Week 3.
            </div>
          </div>

          {/* Week cards */}
          {cfg.weekTheme.map((theme, wi) => {
            const status = cfg.weekStatus[wi];
            return (
              <div key={wi} className="overflow-hidden rounded-2xl" style={{ border: status === "current" ? `2px solid ${cfg.arcColor}` : "1px solid rgba(22,72,64,0.14)" }}>
                <div className="flex items-center justify-between px-4 py-3" style={{ background: status === "done" ? "#E8F0E0" : status === "current" ? cfg.bannerBg : "#F5F1E8" }}>
                  <span className="text-sm font-bold" style={{ color: "#0d2a1a" }}>Week {wi + 1} — {theme}</span>
                  <span className="text-sm font-semibold" style={{ color: status === "done" ? "#164840" : status === "current" ? cfg.bannerColor : "#6b8f5a" }}>
                    {status === "done" ? "Done ✓" : status === "current" ? "In progress" : "Locked"}
                  </span>
                </div>
                {status === "current" && (
                  <div className="divide-y" style={{ background: "rgba(22,72,64,0.06)", borderColor: "rgba(22,72,64,0.08)" }}>
                    {cfg.currentWeekSteps.map((step, si) => (
                      <div key={si} className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid rgba(22,72,64,0.08)" }}>
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{
                          background: step.done ? cfg.arcColor : step.today ? "rgba(22,72,64,0.10)" : "transparent",
                          border: step.done ? "none" : step.today ? `2px solid ${cfg.arcColor}` : "1.5px solid rgba(22,72,64,0.25)",
                        }}>
                          {step.done && <Ico name="check" size={12} stroke="#FBF7EF" sw={2.5} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#6b8f5a" }}>{step.day}</div>
                          <div className="text-sm font-semibold" style={{ color: step.today ? "#0d2a1a" : "#2a5a35" }}>{step.title}</div>
                        </div>
                        <span className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide" style={{
                          background: step.tag === "class" ? "rgba(253,164,186,0.20)" : "rgba(135,172,82,0.15)",
                          color:      step.tag === "class" ? "#C46080"                : "#4a7c20",
                          border:     step.tag === "class" ? "1px solid rgba(253,164,186,0.40)" : "1px solid rgba(135,172,82,0.30)",
                        }}>{step.tag}</span>
                      </div>
                    ))}
                  </div>
                )}
                {status === "locked" && cfg.lockedPreviews[wi] && (
                  <div className="flex items-start gap-3 px-4 py-4" style={{ background: "rgba(22,72,64,0.06)" }}>
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ background: "rgba(22,72,64,0.08)" }}>
                      <Ico name="lock" size={14} stroke="#6b8f5a" />
                    </div>
                    <p className="text-sm font-medium" style={{ color: "#6b8f5a" }}>{cfg.lockedPreviews[wi]}</p>
                  </div>
                )}
              </div>
            );
          })}

          {/* SKILL AXIS */}
          <div className="mt-10">
            <h2 className="mb-4 text-xl font-bold" style={{ color: "#0d2a1a" }}>Skill level</h2>
            <div className="rounded-2xl p-5" style={CARD}>
              <div className="mb-5 flex items-start justify-between">
                {["Beginner","Intermediate","Advanced","200-hr TTC"].map((level, li) => (
                  <div key={level} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{
                      background: li === 0 ? "#164840" : "#F2EEE4",
                      border: li === 0 ? "3px solid #FDA4BA" : "1px solid rgba(22,72,64,0.15)",
                    }}>
                      {li === 0
                        ? <Ico name="circle_dot" size={18} stroke="#FBF7EF" />
                        : <span className="text-xs font-bold" style={{ color: "#6b8f5a" }}>{li + 1}</span>
                      }
                    </div>
                    <div className="text-center text-[10px] font-bold" style={{ color: li === 0 ? "#0d2a1a" : "#6b8f5a" }}>{level}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-4" style={{ background: "rgba(22,72,64,0.06)" }}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-bold" style={{ color: "#0d2a1a" }}>Beginner</span>
                  <span className="font-medium" style={{ color: "#6b8f5a" }}>4.5 / 20 hrs to Intermediate</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full" style={{ background: "rgba(22,72,64,0.12)" }}>
                  <div className="h-full rounded-full" style={{ width: "22%", background: "#FDA4BA" }} />
                </div>
                <p className="mt-2 text-xs font-medium" style={{ color: "#6b8f5a" }}>Hours counted from class duration - 20, 30, or 55 minute sessions.</p>
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { icon: "leaf",   from: "Beginner to Intermediate", desc: "Full-screen celebration. Intermediate classes unlock. Earn 1 streak freeze." },
                  { icon: "flame",  from: "Intermediate to Advanced",  desc: "Advanced catalogue opens. Profile badge updates. Teacher acknowledges in live class." },
                  { icon: "layers", from: "Advanced and Ideal - Teacher Training", desc: "Personal message from a senior teacher. 200-hour teacher training invitation." },
                ].map(m => (
                  <div key={m.from} className="flex items-start gap-3 rounded-xl p-3" style={{ background: "#F2EEE4", border: "1px solid rgba(22,72,64,0.10)" }}>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: "rgba(22,72,64,0.10)" }}>
                      <Ico name={m.icon} size={16} stroke="#164840" />
                    </div>
                    <div>
                      <div className="text-xs font-bold" style={{ color: "#0d2a1a" }}>{m.from}</div>
                      <div className="text-xs font-medium" style={{ color: "#6b8f5a" }}>{m.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FREQUENCY RAMP */}
          <div className="mt-8 pb-12">
            <h2 className="mb-4 text-xl font-bold" style={{ color: "#0d2a1a" }}>Weekly goal</h2>
            <div className="rounded-2xl p-5" style={CARD}>
              <div className="mb-5 flex items-end justify-between gap-2">
                {[[1,36],[2,60],[3,84],[4,108],[5,132],["6-7",150]].map(([n, h], i) => {
                  const isCurrent = n === currentGoal;
                  const isBeyond  = n === "6-7";
                  const isIdeal   = n === 5;
                  return (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <div className="w-full rounded-t-lg" style={{
                        height: `${h}px`,
                        background: isBeyond ? "linear-gradient(to top, #b8860b, #e0b84c)" : isCurrent ? "#FDA4BA" : isIdeal ? "linear-gradient(to top, #164840, #2A5C50)" : "rgba(22,72,64,0.10)",
                        border: isCurrent ? "2px solid #FDA4BA" : "none",
                      }} />
                      <div className="text-xs font-bold" style={{ color: isBeyond ? "#b8860b" : isCurrent ? "#C46080" : isIdeal ? "#164840" : "#6b8f5a" }}>{n}</div>
                      <div className="text-center text-[8px] font-medium" style={{ color: "#6b8f5a" }}>{isBeyond ? "reward" : isIdeal ? "ideal" : isCurrent ? "now" : ""}</div>
                    </div>
                  );
                })}
              </div>
              <div className="mb-4 rounded-xl p-4" style={{ background: "rgba(22,72,64,0.06)" }}>
                <div className="mb-1 text-sm font-bold" style={{ color: "#0d2a1a" }}>Bonus class this week</div>
                <p className="text-xs font-medium" style={{ color: "#6b8f5a" }}>An optional {currentGoal + 1}th class is offered. Skipping it never breaks your streak. Do it 2 weeks running and you will be nudged to raise your goal.</p>
                <div className="mt-3 flex gap-2">
                  {[1,2].map(w => (
                    <div key={w} className="flex-1 rounded-lg px-3 py-2 text-center text-xs font-semibold" style={{
                      background: (selectedCohort === "ideal" && w <= bonusDoneWeeks) ? "rgba(22,72,64,0.10)" : "rgba(22,72,64,0.04)",
                      border:     (selectedCohort === "ideal" && w <= bonusDoneWeeks) ? "1px solid rgba(22,72,64,0.30)" : "1px solid rgba(22,72,64,0.10)",
                      color:      (selectedCohort === "ideal" && w <= bonusDoneWeeks) ? "#164840" : "#6b8f5a",
                    }}>Week {w} {(selectedCohort === "ideal" && w <= bonusDoneWeeks) ? "✓ done" : ""}</div>
                  ))}
                </div>
              </div>
              {showNudge && (
                <div className="mb-4 rounded-xl border p-4" style={{ borderColor: "#FDA4BA", background: "rgba(253,164,186,0.10)" }}>
                  <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: "#FDA4BA" }}>You're on a roll</div>
                  <div className="mb-2 text-sm font-bold" style={{ color: "#0d2a1a" }}>Make {currentGoal + 1} classes your weekly goal?</div>
                  <p className="mb-4 text-xs font-medium" style={{ color: "#6b8f5a" }}>You have done your bonus class two weeks running. Your plan for coming months will adjust.</p>
                  <div className="flex gap-2">
                    <button className="flex-1 rounded-lg py-2 text-xs font-bold" style={{ background: "#164840", color: "#FBF7EF" }}>Yes, raise my goal</button>
                    <button className="flex-1 rounded-lg py-2 text-xs font-semibold" style={{ color: "#6b8f5a", border: "1px solid rgba(22,72,64,0.20)" }}>Not yet</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <div className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: "#6b8f5a" }}>Beyond the ideal</div>
                {[
                  { icon: "trophy", label: "6th day in a week",     desc: "Milestone badge + wellness points" },
                  { icon: "gift",   label: "7th day (full week)",    desc: "Free 1:1 class credit" },
                  { icon: "star",   label: "Sustained 5+ weeks",     desc: "Consistency Champion status on profile" },
                ].map(r => (
                  <div key={r.label} className="flex items-center gap-3 rounded-xl p-3" style={{ background: "rgba(184,134,11,0.08)", border: "1px solid rgba(184,134,11,0.20)" }}>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: "rgba(184,134,11,0.14)" }}>
                      <Ico name={r.icon} size={18} stroke="#b8860b" />
                    </div>
                    <div>
                      <div className="text-xs font-bold" style={{ color: "#0d2a1a" }}>{r.label}</div>
                      <div className="text-xs font-medium" style={{ color: "#6b8f5a" }}>{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderJourney = () => {
    const phaseColors = {
      "Activation":        "#164840",
      "Habit Formation":   "#87AC52",
      "Pre-Renewal":       "#C46080",
      "Mid-Cycle":         "#4a7c20",
      "Early Intervention":"#C46080",
      "Recovery":          "#b8860b",
    };

    const MockCard = ({ children, style = {} }) => (
      <div className="rounded-2xl p-4 max-w-xs" style={{ background: "rgba(255,255,255,0.96)", ...style }}>{children}</div>
    );
    const MockDark = ({ children, style = {} }) => (
      <div className="rounded-2xl p-4 max-w-xs text-white" style={{ background: "rgba(10,30,20,0.92)", border: "1px solid rgba(22,72,64,0.12)", ...style }}>{children}</div>
    );
    const MockBtn = ({ children, accent = false }) => (
      <button className="w-full rounded-xl py-2.5 text-sm font-bold text-center" style={{ background: accent ? "#164840" : "transparent", color: accent ? "white" : "#164840", border: accent ? "none" : "1.5px solid #164840" }}>{children}</button>
    );
    const MockTag = ({ children, color = "#A8F07A" }) => (
      <span className="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase" style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}>{children}</span>
    );
    const StatGrid = ({ items }) => (
      <div className="grid grid-cols-3 gap-2 my-3">
        {items.map(([n,l]) => (
          <div key={l} className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.10)" }}>
            <div className="text-base font-bold text-white">{n}</div>
            <div className="text-[9px] font-medium" style={{ color: "rgba(255,255,255,0.60)" }}>{l}</div>
          </div>
        ))}
      </div>
    );

    const journeys = {
      ideal: [
        { day: "Day 1", phase: "Activation", event: "Payment then goal-setting", screens: [
          { title: "Goal-setting screen", content: (
            <MockCard>
              <div className="text-[10px] text-gray-400 mb-1 font-bold uppercase">Step 4 of 4</div>
              <div className="text-sm font-bold text-gray-800 mb-1">Your weekly goal</div>
              <div className="text-xs text-gray-500 mb-3">How many classes per week? Your streak tracks against this.</div>
              <div className="grid grid-cols-4 gap-1.5 mb-3">
                {[1,2,3,"4+"].map(n => <div key={n} className="rounded-lg py-2.5 text-center text-sm font-bold" style={{ background: n===2?"#164840":"#f3f4f6", color: n===2?"white":"#374151" }}>{n}</div>)}
              </div>
              <div className="rounded-xl p-3 text-xs mb-3" style={{ background: "#EAF5EE", color: "#0F4A30" }}>2 classes a week - your streak tracks only against this.</div>
              <button className="w-full rounded-lg py-2 text-xs font-bold text-white" style={{ background: "#164840" }}>Set my goal - show me classes</button>
            </MockCard>
          )},
        ]},
        { day: "Day 2", phase: "Activation", event: "Pre-class push notification and first class", screens: [
          { title: "Pre-class notification", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "#EAF5EE" }}>
                  <Ico name="leaf" size={18} stroke="#164840" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">Shvasa</div>
                  <div className="text-xs text-gray-600">Vikramjeet checks in with new students before class. Log in 5 min early.</div>
                </div>
              </div>
            </MockCard>
          )},
          { title: "Post-class milestone card (first class)", content: (
            <MockDark style={{ background: "linear-gradient(135deg, #0a2e24, #164840)" }}>
              <div className="text-center mb-3">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(22,72,64,0.12)" }}>
                  <Ico name="star" size={22} stroke="#A8F07A" />
                </div>
                <div className="text-base font-bold">First class complete</div>
                <div className="text-xs font-medium" style={{ color: "#6b8f5a" }}>Week 1 streak begins</div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 rounded-xl py-2 text-center text-xs font-semibold" style={{ background: "rgba(22,72,64,0.12)", color: "white" }}>How was it?</button>
                <button className="flex-1 rounded-xl py-2 text-center text-xs font-bold" style={{ background: "#FDA4BA", color: "#0d2a1a" }}>Book next class</button>
              </div>
            </MockDark>
          )},
        ]},
        { day: "Day 5", phase: "Activation", event: "Second class - weekly goal met", screens: [
          { title: "Weekly streak ring update", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-full" style={{ border: "3px solid #164840" }}>
                  <div className="text-lg font-bold" style={{ color: "#164840" }}>1</div>
                  <div className="text-[8px] text-gray-400 font-semibold">wk</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">Goal met - 2 of 2</div>
                  <div className="text-xs text-gray-500 font-medium">Week 1 streak complete</div>
                </div>
              </div>
              <div className="flex gap-1">{["M","T","W","T","F","S","S"].map((d,i) => <div key={i} className="flex-1 rounded-sm" style={{ height: "18px", background: i < 5 ? "#164840" : "#f3f4f6" }} />)}</div>
            </MockCard>
          )},
        ]},
        { day: "Day 7", phase: "Activation", event: "Week 1 summary card with pre-filled Week 2", screens: [
          { title: "Week 1 summary and pre-filled Week 2", content: (
            <MockDark style={{ background: "linear-gradient(135deg, #0a2e24, #164840)" }}>
              <div className="text-[10px] uppercase tracking-widest font-bold mb-1" style={{ color: "#6b8f5a" }}>Week 1 complete</div>
              <div className="text-base font-bold mb-0.5">You hit your goal - 2 classes.</div>
              <div className="text-xs font-medium mb-3" style={{ color: "#6b8f5a" }}>Streak: 1 week</div>
              <div className="text-xs font-bold text-white/70 mb-2">Pre-filled for Week 2</div>
              {["Mon 7:00 AM - Hatha Flow","Thu 7:00 AM - Pranayama"].map(c => (
                <div key={c} className="rounded-lg px-3 py-2 text-xs font-medium mb-1.5" style={{ background: "rgba(255,255,255,0.12)", color: "white" }}>{c}</div>
              ))}
            </MockDark>
          )},
        ]},
        { day: "Class 10", phase: "Habit Formation", event: "Teacher shoutout milestone", screens: [
          { title: "Teacher shoutout (class 10)", content: (
            <MockCard style={{ background: "#EAF5EE", border: "1px solid #C2D28E" }}>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "#164840" }}>
                  <Ico name="star" size={18} stroke="#A8F07A" />
                </div>
                <div className="text-sm font-bold mb-1" style={{ color: "#164840" }}>Vikramjeet says...</div>
                <div className="text-xs font-medium" style={{ color: "#2A3A10" }}>Priyanka, 10 classes in - your commitment is visible in your practice. Keep going.</div>
              </div>
            </MockCard>
          )},
        ]},
        { day: "Day 28", phase: "Habit Formation", event: "First Month Complete certificate", screens: [
          { title: "First Month Complete", content: (
            <MockDark style={{ background: "linear-gradient(135deg, #0a2e24, #164840)", border: "2px solid rgba(253,164,186,0.30)" }}>
              <div className="text-center mb-3">
                <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.12)" }}>
                  <Ico name="trophy" size={28} stroke="#A8F07A" />
                </div>
                <div className="text-lg font-bold">First Month Complete</div>
                <div className="text-xs font-medium" style={{ color: "#6b8f5a" }}>Priyanka - June 2026</div>
              </div>
              <StatGrid items={[["8","classes"],["4 wk","streak"],["#4","House Agni"]]} />
              <div className="text-center text-xs font-medium mb-3" style={{ color: "#6b8f5a" }}>+1 streak freeze earned</div>
              <button className="w-full rounded-xl py-2 text-xs font-bold" style={{ background: "#FDA4BA", color: "#0d2a1a" }}>Share your achievement</button>
            </MockDark>
          )},
        ]},
        { day: "Day 30", phase: "Habit Formation", event: "Monthly progress report - no renewal mention", screens: [
          { title: "Month 1 progress report", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-[10px] uppercase text-gray-400 font-bold mb-1">Month 1 - Plan anniversary</div>
              <div className="text-base font-bold text-gray-800 mb-3">Your June report</div>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {[["8","classes attended"],["4","week streak"],["16","credits left"],["#4","House Agni"]].map(([n,l]) => (
                  <div key={l} className="rounded-xl p-3 text-center" style={{ background: "#f9fafb" }}>
                    <div className="text-xl font-bold" style={{ color: "#164840" }}>{n}</div>
                    <div className="text-[9px] text-gray-400 font-semibold">{l}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 font-medium">No renewal mention - pure value summary.</p>
            </MockCard>
          )},
        ]},
        { day: "Day -15", phase: "Pre-Renewal", event: "Renewal card on dashboard - non-intrusive", screens: [
          { title: "Dashboard renewal card", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-center gap-2 mb-2">
                <Ico name="calendar" size={14} stroke="#164840" />
                <div className="text-xs font-bold text-gray-500">Your plan - 15 days left</div>
              </div>
              <div className="text-sm text-gray-700 font-medium mb-3">8 classes this plan - 4-week streak - 16 credits remaining</div>
              <button className="rounded-lg px-4 py-1.5 text-xs font-bold" style={{ background: "#164840", color: "white" }}>Renew early</button>
            </MockCard>
          )},
        ]},
        { day: "Day -7", phase: "Pre-Renewal", event: "Self-serve renewal - under 60 seconds", screens: [
          { title: "Renewal screen", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-base font-bold text-gray-800 mb-1">Renew your plan</div>
              <div className="text-xs text-gray-500 font-medium mb-4">Your streak continues uninterrupted.</div>
              <div className="space-y-2 mb-4">
                {[["Monthly","Rs 2,499/mo","12 credits"],["Quarterly","Rs 6,999 / 3 mo","36 credits - save 7%"]].map(([n,p,d]) => (
                  <div key={n} className="rounded-xl p-3 flex justify-between items-center" style={{ border: `1.5px solid ${n==="Monthly"?"#164840":"#e5e7eb"}`, background: n==="Monthly"?"#EAF5EE":"white" }}>
                    <div><div className="text-sm font-bold" style={{ color: "#164840" }}>{n}</div><div className="text-xs text-gray-400 font-medium">{d}</div></div>
                    <div className="text-sm font-bold" style={{ color: "#164840" }}>{p}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-3 mb-4" style={{ background: "#f9fafb", border: "1px solid #e5e7eb" }}>
                <div className="text-xs font-bold text-gray-600">Visa ending 6411</div>
              </div>
              <button className="w-full rounded-xl py-3 text-sm font-bold text-white" style={{ background: "#164840" }}>Confirm renewal</button>
            </MockCard>
          )},
        ]},
      ],
      sporadic: [
        { day: "Day 2", phase: "Activation", event: "4-hour no-booking push notification", screens: [
          { title: "4h no-booking notification", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: "#EAF5EE" }}>
                  <Ico name="leaf" size={18} stroke="#164840" />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">Shvasa</div>
                  <div className="text-xs text-gray-600 font-medium">Your plan is live - your first class is waiting. Gentle Hatha is on tonight. One tap.</div>
                  <button className="mt-2 rounded-lg px-3 py-1 text-xs font-bold text-white" style={{ background: "#164840" }}>Book now</button>
                </div>
              </div>
            </MockCard>
          )},
        ]},
        { day: "Week 2 - Thu", phase: "Habit Formation", event: "Thursday at-risk nudge (in-app only, never push)", screens: [
          { title: "At-risk card with 2 open slots", content: (
            <MockDark style={{ background: "linear-gradient(135deg, #1a3a10, #2a5a20)" }}>
              <div className="flex items-center gap-2 mb-2">
                <Ico name="info" size={16} stroke="#C2E87A" />
                <div className="text-sm font-bold">Your streak is at risk</div>
              </div>
              <div className="text-xs font-medium mb-3" style={{ color: "rgba(255,255,255,0.75)" }}>One class before Sunday keeps your 1-week streak alive. Here are 2 open slots.</div>
              {["Fri 6:30 PM - Gentle Flow","Sat 9:00 AM - Breath and Calm"].map(c => (
                <button key={c} className="w-full rounded-xl px-3 py-2 text-left text-xs font-semibold mb-1.5 text-white" style={{ background: "rgba(22,72,64,0.12)" }}>{c}</button>
              ))}
            </MockDark>
          )},
        ]},
        { day: "Week 3 - Mon", phase: "Habit Formation", event: "Streak broken - fresh start, neutral tone only", screens: [
          { title: "Streak-broken screen (no guilt, no missed stats)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-center mb-3">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "#EAF5EE" }}>
                  <Ico name="reload" size={18} stroke="#164840" />
                </div>
                <div className="text-base font-bold text-gray-800 mb-1">New week. Fresh start.</div>
                <div className="text-xs text-gray-500 font-medium mb-4">Your goal: 1 class this week. Here is one for today.</div>
              </div>
              <MockBtn accent>Gentle Flow - 6:30 PM</MockBtn>
              <p className="mt-2 text-center text-[10px] text-gray-300 font-medium">No stats about missed weeks shown here</p>
            </MockCard>
          )},
        ]},
        { day: "Week 4", phase: "Habit Formation", event: "Credit utilisation widget", screens: [
          { title: "Credit utilisation - at current pace", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-center gap-2 mb-2">
                <Ico name="chart" size={14} stroke="#164840" />
                <div className="text-xs font-bold text-gray-500">Credits this plan</div>
              </div>
              <div className="flex items-end gap-2 mb-2"><div className="text-2xl font-bold" style={{ color: "#164840" }}>2</div><div className="text-sm text-gray-400 font-medium">of 12 used</div></div>
              <div className="h-2 rounded-full overflow-hidden mb-2" style={{ background: "#f3f4f6" }}>
                <div className="h-full rounded-full" style={{ width: "16%", background: "#164840" }} />
              </div>
              <p className="text-xs text-gray-500 font-medium">At this pace, 10 credits will expire unused.</p>
            </MockCard>
          )},
        ]},
        { day: "Day 28", phase: "Mid-Cycle", event: "Coach WhatsApp - 1 message, fires below 50% attendance", screens: [
          { title: "Coach WhatsApp check-in", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: "#25D366" }}>VK</div>
                <div className="rounded-2xl rounded-tl-none px-3 py-2 text-sm text-gray-700 font-medium" style={{ background: "#DCF8C6" }}>Hi Priyanka, checking in after your first month. Is anything making it hard to attend? I can adjust your schedule.</div>
              </div>
              <p className="mt-2 text-[10px] text-gray-300 text-center font-medium">One message. No follow-up if no reply.</p>
            </MockCard>
          )},
        ]},
        { day: "Monthly", phase: "Mid-Cycle", event: "Monthly report with comeback class series", screens: [
          { title: "Monthly report with comeback series", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-[10px] uppercase text-gray-400 font-bold mb-1">Month 2 - Plan anniversary</div>
              <div className="text-sm font-bold text-gray-800 mb-3">Your July report</div>
              <div className="rounded-xl p-3 mb-3" style={{ background: "#FEF3C7", border: "1px solid #F5C842" }}>
                <div className="text-xs font-bold mb-1 text-amber-800">Credit alert</div>
                <div className="text-xs font-medium text-amber-700">You have 10 credits unused. Here are 3 classes this week.</div>
              </div>
              <div className="rounded-xl p-3" style={{ background: "#EAF5EE", border: "1px solid #C2D28E" }}>
                <div className="text-xs font-bold mb-1" style={{ color: "#0F4A30" }}>Getting back to your mat</div>
                <div className="text-xs font-medium mb-2" style={{ color: "#0F4A30" }}>A 4-class comeback path built around your goal.</div>
                <button className="rounded-lg px-3 py-1 text-[10px] font-bold" style={{ background: "#164840", color: "white" }}>See the path</button>
              </div>
            </MockCard>
          )},
        ]},
        { day: "Day -7", phase: "Pre-Renewal", event: "Pop-up with pause option alongside renew", screens: [
          { title: "Day -7 pop-up (pause equal to renew)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-sm font-bold text-gray-800 mb-1">Your plan ends in 7 days</div>
              <div className="text-xs text-gray-500 font-medium mb-3">Your comeback class series is ready - renew and pick up from there.</div>
              <div className="space-y-2">
                <MockBtn accent>Renew - keep going</MockBtn>
                <MockBtn>Need a break? Pause my plan</MockBtn>
              </div>
            </MockCard>
          )},
        ]},
        { day: "Day -1", phase: "Pre-Renewal", event: "Final pop-up - credit expiry is the hook, not streak", screens: [
          { title: "Day -1 pop-up (credit loss, not streak, is the emotional hook)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-sm font-bold text-gray-800 mb-1">Your plan ends tomorrow</div>
              <div className="text-xs text-gray-500 font-medium mb-3">You have 10 credits left - they expire with the plan. Renew now and keep them.</div>
              <div className="space-y-2">
                <MockBtn accent>Renew and keep my credits</MockBtn>
                <button className="w-full rounded-xl py-2.5 text-sm font-semibold text-gray-500" style={{ border: "1px solid #e5e7eb" }}>Pause plan</button>
              </div>
            </MockCard>
          )},
        ]},
      ],
      inactive: [
        { day: "Day 3", phase: "Activation", event: "Re-onboarding nudge - single question re-ask", screens: [
          { title: "Day 3 re-onboarding nudge", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-sm font-bold text-gray-800 mb-1">Not sure where to start?</div>
              <div className="text-xs text-gray-500 font-medium mb-3">Tell us one thing and we will find the right class for you.</div>
              <div className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">What matters most to you right now?</div>
              <div className="space-y-2">
                {["I want to reduce stress","I need better sleep","I want to feel stronger","Something else"].map(o => (
                  <button key={o} className="w-full rounded-xl px-3 py-2.5 text-left text-xs font-semibold text-gray-700" style={{ background: "#f9fafb", border: "1px solid #e5e7eb" }}>{o}</button>
                ))}
              </div>
            </MockCard>
          )},
        ]},
        { day: "Day 5", phase: "Activation", event: "Coach WhatsApp - earliest intervention in any journey", screens: [
          { title: "Day 5 coach touch (fires before any other cohort)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: "#25D366" }}>VK</div>
                <div className="rounded-2xl rounded-tl-none px-3 py-2 text-sm text-gray-700 font-medium" style={{ background: "#DCF8C6" }}>Hi Priyanka, I am Vikramjeet, your Shvasa coach. You have been with us 5 days - I want to make sure you have the right class to start with. Is there a time this week that works?</div>
              </div>
              <p className="mt-2 text-[10px] text-gray-300 text-center font-medium">One message. No follow-up if no reply in 48h.</p>
            </MockCard>
          )},
        ]},
        { day: "Day 14", phase: "Early Intervention", event: "14-day inactivity pop-up - pause or pick up, equal CTAs", screens: [
          { title: "14-day inactivity pop-up", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-center mb-4">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "#EAF5EE" }}>
                  <Ico name="leaf" size={18} stroke="#164840" />
                </div>
                <div className="text-sm font-bold text-gray-800">Pause or pick up?</div>
                <div className="text-xs text-gray-500 font-medium mt-1">No judgement either way.</div>
              </div>
              <div className="space-y-2">
                <MockBtn accent>Pick up - book a class</MockBtn>
                <MockBtn>Pause my plan (credits freeze)</MockBtn>
              </div>
              <p className="mt-2 text-center text-[10px] text-gray-300 font-medium">Dismiss twice - coach is notified immediately</p>
            </MockCard>
          )},
          { title: "Double-dismiss triggers coach dashboard alert", content: (
            <MockCard style={{ border: "1.5px solid #DC2626" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <div className="text-xs font-bold text-red-600 uppercase tracking-wide">Coach Dashboard Alert</div>
              </div>
              <div className="text-sm font-bold text-gray-800">At risk - double dismiss Day 14</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Priyanka - 0 classes in 14 days - dismissed pop-up twice</div>
              <button className="mt-3 w-full rounded-lg py-2 text-xs font-bold text-white" style={{ background: "#DC2626" }}>Send WhatsApp now</button>
            </MockCard>
          )},
        ]},
        { day: "Day 28", phase: "Early Intervention", event: "Monthly report - 3 genuinely different suggestions", screens: [
          { title: "Monthly report with 3 specific options", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-sm font-bold text-gray-800 mb-1">You have 10 unused credits</div>
              <div className="text-xs text-gray-500 font-medium mb-3">Three things that might help:</div>
              <div className="space-y-2">
                {[
                  { icon: "watch",    label: "A different time",       desc: "5:30 AM Pranayama - before the day starts" },
                  { icon: "layers",   label: "A different class type",  desc: "Yoga Nidra - 20 min lying down" },
                  { icon: "arrow_r",  label: "A shorter class",         desc: "15-min beginner session - just start" },
                ].map(s => (
                  <button key={s.label} className="w-full rounded-xl p-3 text-left" style={{ background: "#f9fafb", border: "1px solid #e5e7eb" }}>
                    <div className="flex items-center gap-2 mb-0.5">
                      <Ico name={s.icon} size={13} stroke="#374151" />
                      <span className="text-xs font-bold text-gray-700">{s.label}</span>
                    </div>
                    <div className="text-[10px] text-gray-400 font-medium">{s.desc}</div>
                  </button>
                ))}
              </div>
            </MockCard>
          )},
        ]},
        { day: "Month 2", phase: "Recovery", event: "Credit forecast - sunk cost framing, more direct", screens: [
          { title: "Credit forecast widget", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="flex items-center gap-2 mb-2">
                <Ico name="chart" size={14} stroke="#164840" />
                <div className="text-xs font-bold text-gray-500">Credits you have paid for</div>
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: "#164840" }}>10</div>
              <div className="text-xs text-gray-500 font-medium mb-2">credits will expire on June 30 at your current pace.</div>
              <p className="text-xs font-bold" style={{ color: "#DC2626" }}>That is 10 classes you have already paid for but will not use.</p>
            </MockCard>
          )},
        ]},
        { day: "First class back", phase: "Recovery", event: "Comeback class series fires immediately after first class back", screens: [
          { title: "Comeback class series (post-class card)", content: (
            <MockDark style={{ background: "linear-gradient(135deg, #0a2e24, #164840)" }}>
              <div className="text-center mb-3">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "rgba(255,255,255,0.12)" }}>
                  <Ico name="leaf" size={24} stroke="#A8F07A" />
                </div>
                <div className="text-base font-bold">You came back.</div>
              </div>
              <div className="rounded-xl p-3 mb-3" style={{ background: "rgba(22,72,64,0.08)" }}>
                <div className="text-xs font-bold mb-1 text-white">Your comeback series - 4 classes</div>
                {["Week 1 - Gentle re-entry","Week 2 - Rebuild breath","Week 3 - Add strength","Week 4 - Find your rhythm"].map((s,i) => (
                  <div key={i} className="flex items-center gap-2 py-0.5 text-xs font-medium" style={{ color: "rgba(255,255,255,0.75)" }}>
                    <div className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: "rgba(255,255,255,0.50)" }} />{s}
                  </div>
                ))}
              </div>
              <button className="w-full rounded-xl py-2 text-xs font-bold" style={{ background: "#FDA4BA", color: "#0d2a1a" }}>Start the series</button>
            </MockDark>
          )},
        ]},
        { day: "Day -15", phase: "Pre-Renewal", event: "Renewal card - credit preservation, pause visible equally", screens: [
          { title: "Renewal card (pause as prominent as renew)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-xs font-bold text-gray-500 mb-1">Your plan - 15 days left</div>
              <div className="text-sm font-bold text-gray-800 mb-1">You have 10 credits unused - they expire with your plan.</div>
              <div className="text-xs text-gray-500 font-medium mb-3">Pause to keep them, or renew and they carry over.</div>
              <div className="flex gap-2">
                <MockBtn accent>Renew</MockBtn>
                <MockBtn>Pause</MockBtn>
              </div>
            </MockCard>
          )},
        ]},
        { day: "Day -10", phase: "Pre-Renewal", event: "Email - 3 transparent options, no dark patterns", screens: [
          { title: "Renewal email (3 honest options)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-[10px] text-gray-400 font-medium mb-1">Subject: Your 10 unused credits expire June 30</div>
              <div className="text-sm font-bold text-gray-800 mb-3">Your options</div>
              <div className="space-y-2">
                {[["Renew and keep credits","#164840"],["Pause and freeze credits","#87AC52"],["Let the plan expire","#9CA3AF"]].map(([lbl,col]) => (
                  <button key={lbl} className="w-full rounded-xl px-3 py-2.5 text-left flex items-center gap-2 text-sm font-semibold" style={{ border: "1px solid #e5e7eb", color: col }}>{lbl}</button>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-gray-300 font-medium">All three options visible. All three honest.</p>
            </MockCard>
          )},
        ]},
        { day: "Day -1", phase: "Pre-Renewal", event: "Day -1 pop-up - equal pause and renew, easy dismiss", screens: [
          { title: "Day -1 pop-up (equal weight, easy dismiss)", content: (
            <MockCard style={{ border: "1px solid #e5e7eb" }}>
              <div className="text-sm font-bold text-gray-800 mb-1">Your plan ends tomorrow</div>
              <div className="text-xs text-gray-500 font-medium mb-3">You have 10 credits - pause now to save them, or renew to keep going.</div>
              <div className="grid grid-cols-2 gap-2">
                <MockBtn accent>Renew</MockBtn>
                <MockBtn>Pause</MockBtn>
              </div>
              <p className="mt-2 text-center text-[10px] text-gray-300 font-medium">Lower friction dismiss - no two-tap requirement</p>
            </MockCard>
          )},
        ]},
      ],
    };

    const timeline = journeys[selectedCohort];
    const CARD = { background: "rgba(255,255,255,0.92)", border: "1px solid rgba(22,72,64,0.12)" };

    return (
      <div className="w-full px-6 py-8 lg:px-10">
        <div className="mb-2">
          <button onClick={() => navigate("/dashboard")} className="mb-4 flex items-center gap-2 text-sm font-semibold transition hover:opacity-70" style={{ color: "#6b8f5a" }}>
            <Ico name="arrow_l" size={16} stroke="#164840" /> Dashboard
          </button>
          <h1 className="text-3xl font-bold" style={{ color: "#0d2a1a" }}>User Journey</h1>
          <p className="mt-1 text-sm font-medium" style={{ color: "#6b8f5a" }}>All lifecycle touchpoints - cohort-specific - Day 1 to renewal</p>
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#6b8f5a" }}>Select journey:</span>
          {[["ideal","Ideal user"],["sporadic","Sporadic user"],["inactive","Inactive user"]].map(([c,lbl]) => (
            <button key={c} onClick={() => setSelectedCohort(c)}
              className="rounded-xl px-4 py-1.5 text-sm font-semibold transition"
              style={{ background: selectedCohort === c ? "#FDA4BA" : "#F2EEE4", color: selectedCohort === c ? "#0d2a1a" : "#0d2a1a", border: selectedCohort === c ? "none" : "1px solid rgba(22,72,64,0.18)" }}>
              {lbl}
            </button>
          ))}
        </div>

        <div className="relative pb-16">
          <div className="absolute left-[92px] top-0 bottom-0 w-px" style={{ background: "rgba(22,72,64,0.18)" }} />
          <div className="space-y-10">
            {timeline.map((item, idx) => {
              const phaseColor = phaseColors[item.phase] ?? "#A8F07A";
              return (
                <div key={idx} className="relative flex gap-6">
                  <div className="w-[84px] shrink-0 text-right">
                    <div className="text-xs font-bold leading-tight" style={{ color: "#0d2a1a" }}>{item.day}</div>
                    <div className="mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide" style={{ background: `${phaseColor}20`, color: phaseColor, border: `1px solid ${phaseColor}35` }}>
                      {item.phase}
                    </div>
                  </div>
                  <div className="absolute left-[89px] top-1.5 h-2.5 w-2.5 rounded-full" style={{ background: phaseColor, border: "2px solid #FBF7EF" }} />
                  <div className="flex-1 min-w-0 pb-2">
                    <div className="mb-3 text-sm font-bold" style={{ color: "#0d2a1a" }}>{item.event}</div>
                    <div className="flex flex-wrap gap-5">
                      {item.screens.map((screen, si) => (
                        <div key={si} className="flex flex-col gap-2">
                          <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#6b8f5a" }}>{screen.title}</div>
                          {screen.content}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  /* ─── Deco SVG assets ─────────────────────────────────────── */
  const DecoSVG = ({ type, w = 80, h = 100, style = {} }) => {
    const arts = {
      pine: (
        <svg viewBox="0 0 60 100" width={w} height={h} style={style}>
          <rect x="26" y="72" width="8" height="28" rx="2" fill="#5c3a1e"/>
          <polygon points="30,4 8,44 52,44" fill="#164840"/>
          <polygon points="30,22 5,64 55,64" fill="#87AC52"/>
          <polygon points="30,38 4,80 56,80" fill="#6a9a3c"/>
        </svg>
      ),
      roundTree: (
        <svg viewBox="0 0 80 100" width={w} height={h} style={style}>
          <rect x="35" y="62" width="10" height="38" rx="3" fill="#5c3a1e"/>
          <ellipse cx="40" cy="46" rx="30" ry="28" fill="#87AC52"/>
          <ellipse cx="28" cy="36" rx="18" ry="16" fill="#164840"/>
          <ellipse cx="52" cy="40" rx="16" ry="14" fill="#9abe50"/>
          <ellipse cx="40" cy="28" rx="14" ry="12" fill="#2a6632"/>
        </svg>
      ),
      bush: (
        <svg viewBox="0 0 100 55" width={w} height={h * 0.55} style={style}>
          <ellipse cx="50" cy="36" rx="46" ry="24" fill="#87AC52"/>
          <ellipse cx="28" cy="30" rx="26" ry="20" fill="#164840"/>
          <ellipse cx="68" cy="32" rx="24" ry="18" fill="#6a9a3c"/>
          <ellipse cx="50" cy="24" rx="20" ry="16" fill="#9abe50"/>
        </svg>
      ),
      flower1: (
        <svg viewBox="0 0 60 80" width={w * 0.75} height={h} style={style}>
          <rect x="27" y="38" width="6" height="42" rx="3" fill="#5c8a38"/>
          <ellipse cx="30" cy="16" rx="6" ry="12" fill="#FDA4BA" transform="rotate(-40 30 28)"/>
          <ellipse cx="30" cy="16" rx="6" ry="12" fill="#FDA4BA" transform="rotate(0 30 28)"/>
          <ellipse cx="30" cy="16" rx="6" ry="12" fill="#ffc0d0" transform="rotate(40 30 28)"/>
          <ellipse cx="30" cy="16" rx="6" ry="12" fill="#FDA4BA" transform="rotate(80 30 28)"/>
          <ellipse cx="30" cy="16" rx="6" ry="12" fill="#ffc0d0" transform="rotate(120 30 28)"/>
          <ellipse cx="30" cy="16" rx="6" ry="12" fill="#FDA4BA" transform="rotate(160 30 28)"/>
          <circle cx="30" cy="28" r="9" fill="#f9c448"/>
          <circle cx="30" cy="28" r="5" fill="#e8a820"/>
        </svg>
      ),
      flower2: (
        <svg viewBox="0 0 60 80" width={w * 0.75} height={h} style={style}>
          <rect x="27" y="38" width="6" height="42" rx="3" fill="#5c8a38"/>
          <ellipse cx="30" cy="22" rx="8" ry="6" fill="#c8e87a" transform="rotate(0 30 28)"/>
          <ellipse cx="30" cy="22" rx="8" ry="6" fill="#b8d860" transform="rotate(60 30 28)"/>
          <ellipse cx="30" cy="22" rx="8" ry="6" fill="#c8e87a" transform="rotate(120 30 28)"/>
          <ellipse cx="30" cy="22" rx="8" ry="6" fill="#b8d860" transform="rotate(180 30 28)"/>
          <ellipse cx="30" cy="22" rx="8" ry="6" fill="#c8e87a" transform="rotate(240 30 28)"/>
          <ellipse cx="30" cy="22" rx="8" ry="6" fill="#b8d860" transform="rotate(300 30 28)"/>
          <circle cx="30" cy="28" r="8" fill="#FDA4BA"/>
          <circle cx="30" cy="28" r="4" fill="#f07090"/>
        </svg>
      ),
      mushroom: (
        <svg viewBox="0 0 70 65" width={w * 0.9} height={h * 0.65} style={style}>
          <rect x="28" y="40" width="14" height="22" rx="4" fill="#e8d4c0"/>
          <rect x="22" y="38" width="26" height="8" rx="4" fill="#d4bca8"/>
          <ellipse cx="35" cy="28" rx="30" ry="22" fill="#c04040"/>
          <circle cx="22" cy="22" r="5" fill="rgba(255,255,255,0.60)"/>
          <circle cx="38" cy="15" r="4" fill="rgba(255,255,255,0.60)"/>
          <circle cx="50" cy="24" r="3" fill="rgba(255,255,255,0.60)"/>
          <circle cx="28" cy="34" r="3" fill="rgba(255,255,255,0.50)"/>
        </svg>
      ),
    };
    return arts[type] ?? null;
  };

  /* ─── Animal SVG assets ────────────────────────────────────── */
  const AnimalSVG = ({ type, w = 80, h = 80, style = {} }) => {
    const arts = {
      bunny: (
        <svg viewBox="0 0 80 100" width={w} height={h} style={style}>
          {/* Ears */}
          <ellipse cx="28" cy="24" rx="8" ry="20" fill="#e8d4c8"/>
          <ellipse cx="52" cy="24" rx="8" ry="20" fill="#e8d4c8"/>
          <ellipse cx="28" cy="24" rx="5" ry="15" fill="#FDA4BA"/>
          <ellipse cx="52" cy="24" rx="5" ry="15" fill="#FDA4BA"/>
          {/* Body */}
          <ellipse cx="40" cy="70" rx="28" ry="24" fill="#f5ece4"/>
          {/* Head */}
          <ellipse cx="40" cy="46" rx="22" ry="20" fill="#f5ece4"/>
          {/* Face */}
          <circle cx="33" cy="43" r="3.5" fill="#2a2a2a"/>
          <circle cx="47" cy="43" r="3.5" fill="#2a2a2a"/>
          <circle cx="34.5" cy="42" r="1.2" fill="white"/>
          <circle cx="48.5" cy="42" r="1.2" fill="white"/>
          <ellipse cx="40" cy="51" rx="5" ry="3" fill="#FDA4BA"/>
          {/* Tail */}
          <circle cx="65" cy="80" r="8" fill="white"/>
          {/* Cheeks */}
          <ellipse cx="30" cy="50" rx="5" ry="3" fill="rgba(253,164,186,0.40)"/>
          <ellipse cx="50" cy="50" rx="5" ry="3" fill="rgba(253,164,186,0.40)"/>
        </svg>
      ),
      butterfly: (
        <svg viewBox="0 0 100 80" width={w} height={h} style={style}>
          {/* Left wings */}
          <ellipse cx="30" cy="28" rx="26" ry="18" fill="#FDA4BA" transform="rotate(-20 30 40)"/>
          <ellipse cx="22" cy="52" rx="18" ry="12" fill="#f9c4d4" transform="rotate(15 30 50)"/>
          {/* Right wings */}
          <ellipse cx="70" cy="28" rx="26" ry="18" fill="#87AC52" transform="rotate(20 70 40)"/>
          <ellipse cx="78" cy="52" rx="18" ry="12" fill="#a8d060" transform="rotate(-15 70 50)"/>
          {/* Wing details */}
          <ellipse cx="30" cy="26" rx="10" ry="7" fill="rgba(255,255,255,0.30)" transform="rotate(-20 30 40)"/>
          <ellipse cx="70" cy="26" rx="10" ry="7" fill="rgba(255,255,255,0.30)" transform="rotate(20 70 40)"/>
          {/* Body */}
          <ellipse cx="50" cy="40" rx="5" ry="22" fill="#164840"/>
          {/* Head */}
          <circle cx="50" cy="16" r="6" fill="#164840"/>
          {/* Antennae */}
          <line x1="47" y1="13" x2="38" y2="4" stroke="#164840" strokeWidth="1.5"/>
          <line x1="53" y1="13" x2="62" y2="4" stroke="#164840" strokeWidth="1.5"/>
          <circle cx="38" cy="4" r="2" fill="#FDA4BA"/>
          <circle cx="62" cy="4" r="2" fill="#FDA4BA"/>
        </svg>
      ),
      deer: (
        <svg viewBox="0 0 120 90" width={w * 1.5} height={h} style={style}>
          {/* Antlers */}
          <line x1="48" y1="10" x2="38" y2="2" stroke="#5c3a1e" strokeWidth="3" strokeLinecap="round"/>
          <line x1="38" y1="2" x2="30" y2="6" stroke="#5c3a1e" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="38" y1="2" x2="34" y2="-2" stroke="#5c3a1e" strokeWidth="2" strokeLinecap="round"/>
          <line x1="62" y1="10" x2="72" y2="2" stroke="#5c3a1e" strokeWidth="3" strokeLinecap="round"/>
          <line x1="72" y1="2" x2="80" y2="6" stroke="#5c3a1e" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="72" y1="2" x2="76" y2="-2" stroke="#5c3a1e" strokeWidth="2" strokeLinecap="round"/>
          {/* Neck */}
          <rect x="47" y="18" width="16" height="16" rx="6" fill="#c8a878"/>
          {/* Head */}
          <ellipse cx="55" cy="16" rx="16" ry="12" fill="#c8a878"/>
          {/* Snout */}
          <ellipse cx="55" cy="22" rx="8" ry="5" fill="#b89060"/>
          <ellipse cx="52" cy="22" rx="2.5" ry="2" fill="#2a2a2a"/>
          <ellipse cx="58" cy="22" rx="2.5" ry="2" fill="#2a2a2a"/>
          {/* Eyes */}
          <circle cx="46" cy="13" r="3.5" fill="#2a2a2a"/>
          <circle cx="64" cy="13" r="3.5" fill="#2a2a2a"/>
          <circle cx="47" cy="12" r="1.2" fill="white"/>
          <circle cx="65" cy="12" r="1.2" fill="white"/>
          {/* Ears */}
          <ellipse cx="40" cy="10" rx="7" ry="10" fill="#c8a878" transform="rotate(-20 40 14)"/>
          <ellipse cx="70" cy="10" rx="7" ry="10" fill="#c8a878" transform="rotate(20 70 14)"/>
          <ellipse cx="40" cy="10" rx="4" ry="6" fill="#e8b898" transform="rotate(-20 40 14)"/>
          <ellipse cx="70" cy="10" rx="4" ry="6" fill="#e8b898" transform="rotate(20 70 14)"/>
          {/* Body */}
          <ellipse cx="70" cy="56" rx="36" ry="22" fill="#d0a870"/>
          {/* Belly */}
          <ellipse cx="68" cy="60" rx="22" ry="14" fill="#e8c898"/>
          {/* Spots */}
          <circle cx="58" cy="48" r="4" fill="#e8c090"/>
          <circle cx="72" cy="44" r="3" fill="#e8c090"/>
          <circle cx="82" cy="50" r="3.5" fill="#e8c090"/>
          {/* Legs */}
          <rect x="44" y="70" width="8" height="20" rx="4" fill="#b89060"/>
          <rect x="58" y="72" width="8" height="18" rx="4" fill="#b89060"/>
          <rect x="74" y="70" width="8" height="20" rx="4" fill="#b89060"/>
          <rect x="88" y="72" width="8" height="18" rx="4" fill="#b89060"/>
          {/* Tail */}
          <ellipse cx="105" cy="46" rx="8" ry="6" fill="white"/>
        </svg>
      ),
      squirrel: (
        <svg viewBox="0 0 80 100" width={w} height={h} style={style}>
          {/* Tail (big fluffy) */}
          <ellipse cx="62" cy="58" rx="20" ry="36" fill="#c87830" transform="rotate(20 62 58)"/>
          <ellipse cx="60" cy="56" rx="14" ry="28" fill="#e89840" transform="rotate(18 60 56)"/>
          {/* Body */}
          <ellipse cx="36" cy="66" rx="20" ry="22" fill="#c87830"/>
          {/* Belly */}
          <ellipse cx="36" cy="70" rx="12" ry="16" fill="#f0b870"/>
          {/* Head */}
          <ellipse cx="34" cy="38" rx="18" ry="16" fill="#c87830"/>
          {/* Snout */}
          <ellipse cx="34" cy="46" rx="8" ry="5" fill="#b86820"/>
          <circle cx="34" cy="44" r="3" fill="#2a2a2a"/>
          {/* Eyes */}
          <circle cx="26" cy="34" r="4" fill="#2a2a2a"/>
          <circle cx="42" cy="34" r="4" fill="#2a2a2a"/>
          <circle cx="27" cy="33" r="1.5" fill="white"/>
          <circle cx="43" cy="33" r="1.5" fill="white"/>
          {/* Cheeks */}
          <ellipse cx="22" cy="40" rx="6" ry="4" fill="rgba(200,120,48,0.50)"/>
          <ellipse cx="46" cy="40" rx="6" ry="4" fill="rgba(200,120,48,0.50)"/>
          {/* Ears */}
          <ellipse cx="22" cy="24" rx="7" ry="9" fill="#c87830"/>
          <ellipse cx="46" cy="24" rx="7" ry="9" fill="#c87830"/>
          <ellipse cx="22" cy="24" rx="4" ry="5.5" fill="#FDA4BA"/>
          <ellipse cx="46" cy="24" rx="4" ry="5.5" fill="#FDA4BA"/>
          {/* Arms */}
          <ellipse cx="18" cy="60" rx="6" ry="14" fill="#c87830" transform="rotate(-15 18 58)"/>
          {/* Legs */}
          <rect x="24" y="80" width="8" height="18" rx="4" fill="#b86820"/>
          <rect x="38" y="80" width="8" height="18" rx="4" fill="#b86820"/>
          {/* Acorn */}
          <ellipse cx="18" cy="72" rx="6" ry="7" fill="#c87830"/>
          <rect x="15" y="64" width="6" height="5" rx="2" fill="#5c3a1e"/>
          <line x1="18" y1="62" x2="18" y2="58" stroke="#5c3a1e" strokeWidth="1.5"/>
        </svg>
      ),
    };
    return arts[type] ?? null;
  };

  const renderThemePreview = () => {
    const BG    = "#FBF7EF";
    const CARD  = { background: "rgba(255,255,255,0.92)", border: "1px solid rgba(22,72,64,0.14)", borderRadius: "20px", boxShadow: "0 2px 20px rgba(22,72,64,0.10)", padding: "20px" };
    const TILE  = { background: "#F2EEE4", border: "1px solid rgba(22,72,64,0.10)", borderRadius: "16px", padding: "16px" };
    const H1    = { color: "#0d2a1a", fontWeight: 700 };
    const BODY  = { color: "#2a5a35" };
    const MUTED = { color: "#6b8f5a", fontSize: "12px" };
    const SEC   = { marginBottom: "48px" };
    const SECTTL = { fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b8f5a", marginBottom: "16px" };

    const swatches = [
      { name: "Body / page",     hex: "#FBF7EF",           text: "#2a5a35", label: "#FBF7EF — warm parchment"  },
      { name: "Card surface",    hex: "rgba(255,255,255,0.92)", text: "#2a5a35", label: "rgba(255,255,255,0.92)"  },
      { name: "Tile / inner",    hex: "#F2EEE4",           text: "#2a5a35", label: "#F2EEE4 — warm oat"         },
      { name: "Heading text",    hex: "#0d2a1a",           text: "#F2EEE4", label: "#0d2a1a — deep forest"      },
      { name: "Body text",       hex: "#2a5a35",           text: "#F2EEE4", label: "#2a5a35 — medium forest"    },
      { name: "Muted text",      hex: "#6b8f5a",           text: "#F2EEE4", label: "#6b8f5a — sage"             },
      { name: "Forest green",    hex: "#164840",           text: "#F2EEE4", label: "#164840 — primary CTA"      },
      { name: "Pink accent",     hex: "#FDA4BA",           text: "#0d2a1a", label: "#FDA4BA — pink accent"      },
      { name: "Olive",           hex: "#87AC52",           text: "#0d2a1a", label: "#87AC52 — olive"            },
      { name: "Hero: Ideal",     hex: "linear-gradient(135deg,#d4edcb,#a8d89b)", text: "#0d2a1a", label: "Ideal hero — sage-mint" },
      { name: "Hero: Sporadic",  hex: "linear-gradient(135deg,#e0edcb,#c8db9a)", text: "#0d2a1a", label: "Sporadic hero — warm sage" },
      { name: "Hero: Inactive",  hex: "linear-gradient(135deg,#fde8ee,#f9c8d4)", text: "#0d2a1a", label: "Inactive hero — blush" },
    ];

    return (
      <div style={{ background: BG, minHeight: "100vh", padding: "40px 48px", fontFamily: "'Manrope','Inter',sans-serif" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: "48px", borderBottom: "1px solid rgba(22,72,64,0.12)", paddingBottom: "24px" }}>
            <h1 style={{ ...H1, fontSize: "28px", marginBottom: "6px" }}>Theme Preview — Warm Light Forest</h1>
            <p style={{ ...BODY, fontSize: "14px" }}>Review colours, card surfaces, Deco SVG assets, and animal animations before they are applied to the live app.</p>
          </div>

          {/* ── SECTION 1: Colour Swatches ── */}
          <div style={SEC}>
            <div style={SECTTL}>01 — Colour palette</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: "12px" }}>
              {swatches.map(s => (
                <div key={s.name} style={{ borderRadius: "14px", overflow: "hidden", boxShadow: "0 2px 8px rgba(22,72,64,0.10)" }}>
                  <div style={{ height: "80px", background: s.hex, display: "flex", alignItems: "flex-end", padding: "8px 10px" }}>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: s.text, background: "rgba(255,255,255,0.25)", borderRadius: "6px", padding: "2px 6px", backdropFilter: "blur(4px)" }}>{s.name}</span>
                  </div>
                  <div style={{ background: "white", padding: "8px 10px" }}>
                    <div style={{ fontSize: "10px", color: "#6b8f5a", fontWeight: 600 }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 2: Card Mockups ── */}
          <div style={SEC}>
            <div style={SECTTL}>02 — Card surfaces &amp; contrast</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "24px" }}>
              {/* Stat tile */}
              <div style={TILE}>
                <div style={{ ...MUTED, marginBottom: "6px" }}>Stat tile</div>
                <div style={{ fontSize: "32px", fontWeight: 800, color: "#164840", lineHeight: 1 }}>8</div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#0d2a1a", marginTop: "4px" }}>Classes this month</div>
                <div style={{ ...MUTED, marginTop: "2px" }}>Goal: 12</div>
              </div>
              {/* Explore tile */}
              <div style={TILE}>
                <div style={{ ...MUTED, marginBottom: "8px" }}>Explore tile</div>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(22,72,64,0.10)", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#164840" strokeWidth="1.8" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
                </div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#0d2a1a" }}>Journal</div>
                <div style={{ ...MUTED, marginTop: "2px" }}>Reflect after class</div>
              </div>
              {/* Nav bar */}
              <div style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 2px 12px rgba(22,72,64,0.12)" }}>
                <div style={{ background: "rgba(255,255,255,0.95)", borderBottom: "1px solid rgba(22,72,64,0.12)", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#0d2a1a" }}>Good morning, Priyanka</span>
                  <span style={{ fontSize: "11px", background: "#164840", color: "white", padding: "4px 10px", borderRadius: "20px", fontWeight: 600 }}>My Plan</span>
                </div>
                <div style={{ background: "#F2EEE4", padding: "12px 16px" }}>
                  <div style={{ ...MUTED }}>Nav bar + content area contrast demo</div>
                </div>
              </div>
            </div>
            {/* Hero cards — 3 cohort gradients */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
              {[
                { name: "Ideal", bg: "linear-gradient(135deg,#d4edcb,#a8d89b)", accent: "#164840", sub: "Week 2 of 4 — Building rhythm", btnBg: "#164840", btnColor: "white" },
                { name: "Sporadic", bg: "linear-gradient(135deg,#e0edcb,#c8db9a)", accent: "#164840", sub: "Week 2 — Rebuild (lighter)", btnBg: "#87AC52", btnColor: "white" },
                { name: "Inactive", bg: "linear-gradient(135deg,#fde8ee,#f9c8d4)", accent: "#c04070", sub: "Week 2 — One small win", btnBg: "#FDA4BA", btnColor: "#0d2a1a" },
              ].map(h => (
                <div key={h.name} style={{ background: h.bg, borderRadius: "20px", padding: "20px", border: "1px solid rgba(22,72,64,0.12)", boxShadow: "0 2px 16px rgba(22,72,64,0.10)" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b8f5a", marginBottom: "4px" }}>{h.name} cohort hero</div>
                  <div style={{ fontSize: "16px", fontWeight: 800, color: "#0d2a1a", marginBottom: "4px" }}>{h.sub}</div>
                  <p style={{ fontSize: "12px", color: "#2a5a35", marginBottom: "14px" }}>You attended 3 classes last week. Keep the pattern going.</p>
                  <div style={{ background: "rgba(255,255,255,0.55)", borderRadius: "12px", padding: "12px", marginBottom: "12px" }}>
                    <div style={{ fontSize: "10px", color: "#6b8f5a", fontWeight: 600, marginBottom: "4px" }}>Progress</div>
                    <div style={{ height: "6px", background: "rgba(22,72,64,0.15)", borderRadius: "4px" }}>
                      <div style={{ height: "6px", width: "38%", background: h.btnBg, borderRadius: "4px" }}/>
                    </div>
                  </div>
                  <button style={{ background: h.btnBg, color: h.btnColor, border: "none", borderRadius: "12px", padding: "8px 16px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>Book class</button>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 3: Tree Assets ── */}
          <div style={SEC}>
            <div style={SECTTL}>03 — Tree assets — large illustrations</div>
            <div style={{ ...CARD, display: "flex", gap: "32px", flexWrap: "wrap", alignItems: "flex-end", padding: "28px", marginBottom: "16px" }}>
              {[
                { src: "/deco/tree-olive.svg",  label: "Olive tree"  },
                { src: "/deco/tree-orange.svg", label: "Orange tree" },
                { src: "/deco/tree-red.svg",    label: "Red tree"    },
              ].map(d => (
                <div key={d.src} style={{ textAlign: "center" }}>
                  <img src={d.src} style={{ display: "block", height: "140px", width: "auto", objectFit: "contain", maxWidth: "110px" }} alt={d.label} />
                  <div style={{ ...MUTED, marginTop: "8px" }}>{d.label}</div>
                </div>
              ))}
            </div>
            <div style={SECTTL}>Individual scene trees (from forest scene file)</div>
            <div style={{ ...CARD, display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "flex-end", padding: "24px" }}>
              {Array.from({ length: 6 }, (_, i) => `/deco/tree-scene-${i + 1}.svg`).map((src, i) => (
                <div key={src} style={{ textAlign: "center" }}>
                  <img src={src} style={{ display: "block", height: "100px", width: "auto", objectFit: "contain", maxWidth: "90px" }} alt={`tree-scene-${i + 1}`} />
                  <div style={{ ...MUTED, marginTop: "4px", fontSize: "10px" }}>tree-{i + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 4: Flora Assets ── */}
          <div style={SEC}>
            <div style={SECTTL}>04 — Flora assets</div>
            <div style={{ ...CARD, display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-end", padding: "28px" }}>
              {Array.from({ length: 9 }, (_, i) => `/deco/flora-${i + 1}.svg`).map((src, i) => (
                <div key={src} style={{ textAlign: "center" }}>
                  <img src={src} style={{ display: "block", height: "120px", width: "auto", objectFit: "contain", maxWidth: "110px" }} alt={`flora-${i + 1}`} />
                  <div style={{ ...MUTED, marginTop: "6px", fontSize: "11px" }}>flora-{i + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 5: Animal Assets ── */}
          <div style={SEC}>
            <div style={SECTTL}>05 — Animal assets (files 30–53, real illustrations)</div>
            <div style={{ ...CARD, display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "flex-end", padding: "28px" }}>
              {Array.from({ length: 24 }, (_, i) => `/deco/animal-${i + 30}.svg`).map((src, i) => (
                <div key={src} style={{ textAlign: "center" }}>
                  <img src={src} style={{ display: "block", height: "90px", width: "auto", objectFit: "contain", maxWidth: "100px" }} alt={`animal-${i + 30}`} />
                  <div style={{ ...MUTED, marginTop: "4px", fontSize: "10px" }}>#{i + 30}</div>
                </div>
              ))}
            </div>
            <p style={{ ...MUTED, marginTop: "10px" }}>Each animal has a cropped viewBox. Tell me which ones you want for peeking/scurrying animations.</p>
          </div>

          {/* ── SECTION 6: Full scene mock ── */}
          <div style={SEC}>
            <div style={SECTTL}>07 — Full scene mock (trees + flora + animals + card)</div>
            <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", minHeight: "340px", background: "#FBF7EF", border: "1px solid rgba(22,72,64,0.14)", boxShadow: "0 2px 24px rgba(22,72,64,0.10)" }}>
              {/* trees — large background layer */}
              <img src="/deco/tree-olive.svg"    style={{ position: "absolute", bottom: 0, left: "1%",   height: "200px", width: "auto", opacity: 0.65, objectFit: "contain" }} alt="" />
              <img src="/deco/tree-scene-7.svg"  style={{ position: "absolute", bottom: 0, left: "17%",  height: "160px", width: "auto", opacity: 0.60, objectFit: "contain" }} alt="" />
              <img src="/deco/tree-scene-10.svg" style={{ position: "absolute", bottom: 0, left: "30%",  height: "130px", width: "auto", opacity: 0.50, objectFit: "contain" }} alt="" />
              <img src="/deco/tree-orange.svg"   style={{ position: "absolute", bottom: 0, right: "5%",  height: "180px", width: "auto", opacity: 0.65, objectFit: "contain" }} alt="" />
              <img src="/deco/tree-red.svg"      style={{ position: "absolute", bottom: 0, right: "19%", height: "155px", width: "auto", opacity: 0.55, objectFit: "contain" }} alt="" />
              {/* flora — in front of trees, at ground level */}
              <img src="/deco/flora-1.svg" style={{ position: "absolute", bottom: 0, left: "8%",  height: "80px",  width: "auto", opacity: 0.80, objectFit: "contain" }} alt="" />
              <img src="/deco/flora-9.svg" style={{ position: "absolute", bottom: 0, left: "43%", height: "70px",  width: "auto", opacity: 0.75, objectFit: "contain" }} alt="" />
              <img src="/deco/flora-7.svg" style={{ position: "absolute", bottom: 0, right: "28%",height: "90px",  width: "auto", opacity: 0.80, objectFit: "contain" }} alt="" />
              <img src="/deco/flora-6.svg" style={{ position: "absolute", bottom: 0, right: "12%",height: "65px",  width: "auto", opacity: 0.70, objectFit: "contain" }} alt="" />
              {/* animal peeking behind the card */}
              <img src="/deco/animal-40.svg" style={{ position: "absolute", bottom: "120px", left: "420px", height: "70px", width: "auto", opacity: 0.9, objectFit: "contain", animation: "peek-demo 6s ease 2s infinite" }} alt="" />
              {/* sample card over the bg */}
              <div style={{ position: "relative", zIndex: 1, padding: "32px 32px 180px" }}>
                <div style={{ ...CARD, maxWidth: "400px" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b8f5a", marginBottom: "4px" }}>Today's step</div>
                  <div style={{ fontSize: "18px", fontWeight: 800, color: "#0d2a1a", marginBottom: "4px" }}>Hatha Flow</div>
                  <div style={{ fontSize: "13px", color: "#2a5a35", marginBottom: "14px" }}>7:00 AM with Vikramjeet</div>
                  <button style={{ background: "#164840", color: "white", border: "none", borderRadius: "12px", padding: "10px 20px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>Book now</button>
                </div>
              </div>
            </div>
          </div>

          <div style={{ paddingBottom: "40px" }} />
        </div>
      </div>
    );
  };

  /* ─────────────────────────────────────────────────────────
     BOOK A CLASS — 24 / 7 master schedule
  ───────────────────────────────────────────────────────── */
  const renderBookClass = () => {
    const now     = new Date();
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const todayK  = getDateKey(now);

    /* Booking helpers */
    const isBookedOnDate = (cls) => bookedClasses.some(b => b.id === makeBookingId(cls, bookSelectedDate));
    const toggleBook = (cls) => {
      const bid = makeBookingId(cls, bookSelectedDate);
      setBookedClasses(prev =>
        prev.some(b => b.id === bid)
          ? prev.filter(b => b.id !== bid)
          : [...prev, { id: bid, cls, date: bookSelectedDate }]
      );
    };

    /* Teacher filter — applied to schedule */
    const activeSchedule = bookTeacherFilter
      ? BOOK_SCHEDULE.filter(c => c.teacher === bookTeacherFilter)
      : BOOK_SCHEDULE;

    /* Live helpers */
    const isLive   = (c) => { const s = c.hour*60+c.min; return nowMins>=s && nowMins<s+c.dur; };
    const isUpNext = (c) => { const s = c.hour*60+c.min; return s>nowMins && s<=nowMins+45; };
    const liveClass = bookSelectedDate === todayK ? activeSchedule.find(isLive) : null;

    /* Weekly calendar */
    const WEEK_DAY_SHORT = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
    const weekDays = Array.from({length:7}, (_,i) => {
      const d = new Date(bookWeekStart);
      d.setDate(bookWeekStart.getDate() + i);
      const k = getDateKey(d);
      return {
        date: d, key: k,
        label: WEEK_DAY_SHORT[i],
        num: d.getDate(),
        isToday: k === todayK,
        bookingCount: bookedClasses.filter(b => b.date === k).length
      };
    });
    const prevWeek = () => { const d = new Date(bookWeekStart); d.setDate(d.getDate()-7); setBookWeekStart(getMonday(d)); };
    const nextWeek = () => { const d = new Date(bookWeekStart); d.setDate(d.getDate()+7); setBookWeekStart(getMonday(d)); };
    const selDateObj   = new Date(bookSelectedDate + 'T00:00:00');
    const selDateLabel = selDateObj.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    const isFutureSel  = bookSelectedDate > todayK;
    const isPastSel    = bookSelectedDate < todayK;

    /* Time sections */
    const SECTIONS = [
      {label:"Late Night",    icon:"🌙", from:0,  to:4  },
      {label:"Early Morning", icon:"🌄", from:5,  to:7  },
      {label:"Morning",       icon:"☀️",  from:8,  to:11 },
      {label:"Afternoon",     icon:"🌤",  from:12, to:16 },
      {label:"Evening",       icon:"🌆", from:17, to:19 },
      {label:"Night",         icon:"🌙", from:20, to:23 },
    ];

    const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};

    return (
      <div className="w-full min-h-screen">

        {/* Page header */}
        <div className="px-6 pt-8 pb-0 lg:px-10">
          <div className="mb-1 flex items-center gap-3">
            <h1 className="text-3xl font-bold" style={{color:"#0d2a1a"}}>Book a Class</h1>
            {!bookTeacherFilter && (
              <span className="rounded-full px-3 py-1 text-xs font-bold"
                style={{background:"rgba(22,72,64,0.08)",color:"#164840",border:"1px solid rgba(22,72,64,0.18)"}}>
                24 / 7
              </span>
            )}
          </div>
          {bookTeacherFilter ? (
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-medium" style={{color:"#6b8f5a"}}>
                Showing classes by
              </span>
              <span className="rounded-full px-3 py-1.5 text-xs font-bold"
                style={{background:"rgba(22,72,64,0.10)",color:"#164840",border:"1px solid rgba(22,72,64,0.25)"}}>
                {bookTeacherFilter}
              </span>
              <button onClick={() => setBookTeacherFilter(null)}
                className="text-xs font-bold transition hover:opacity-70"
                style={{color:"#C46080"}}>
                ✕ Clear filter
              </button>
            </div>
          ) : (
            <p className="mb-5 text-sm font-medium" style={{color:"#6b8f5a"}}>
              Master schedule — every class we offer, running round the clock.
            </p>
          )}

          {/* Weekly calendar — month label above frame */}
          <div className="flex items-center justify-between mb-2">
            <button onClick={prevWeek}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-black/5">
              <Ico name="arrow_l" size={14} stroke="#164840" />
            </button>
            <span className="text-sm font-bold" style={{color:"#0d2a1a"}}>
              {bookWeekStart.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}
            </span>
            <button onClick={nextWeek}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-black/5">
              <Ico name="arrow_r" size={14} stroke="#164840" />
            </button>
          </div>
          <div className="rounded-2xl mb-6" style={{...CARD, padding:"10px"}}>
            <div className="grid grid-cols-7 gap-1">
              {weekDays.map(d => {
                const isSel  = d.key === bookSelectedDate;
                const isPast = d.key < todayK;
                return (
                  <button key={d.key}
                    onClick={() => !isPast && setBookSelectedDate(d.key)}
                    className="flex flex-col items-center gap-0.5 rounded-xl py-2 transition"
                    style={{
                      background: isSel ? "#164840" : d.isToday ? "rgba(22,72,64,0.10)" : "transparent",
                      border: d.isToday && !isSel ? "1.5px solid rgba(22,72,64,0.25)" : isSel ? "none" : "1px solid transparent",
                      cursor: isPast ? "default" : "pointer",
                      opacity: isPast && !isSel ? 0.45 : 1,
                    }}>
                    <span className="text-[9px] font-bold uppercase tracking-wider"
                      style={{color: isSel ? "rgba(255,255,255,0.70)" : "#6b8f5a"}}>{d.label}</span>
                    <span className="text-sm font-bold"
                      style={{color: isSel ? "#FBF7EF" : "#0d2a1a"}}>{d.num}</span>
                    {d.bookingCount > 0
                      ? <span className="h-1.5 w-1.5 rounded-full" style={{background: isSel ? "rgba(253,164,186,0.9)" : "#FDA4BA"}} />
                      : <span className="h-1.5 w-1.5" />
                    }
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected date label */}
          <div className="mb-2 flex items-center gap-3">
            <div className="text-base font-bold" style={{color:"#0d2a1a"}}>{selDateLabel}</div>
            {isPastSel   && <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={{background:"rgba(22,72,64,0.07)",color:"#6b8f5a"}}>Past</span>}
            {isFutureSel && <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={{background:"rgba(22,72,64,0.07)",color:"#164840"}}>Upcoming</span>}
            {bookSelectedDate === todayK && <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={{background:"rgba(22,72,64,0.10)",color:"#164840"}}>Today</span>}
          </div>
        </div>

        <div className="px-6 pb-16 lg:px-10">
          {/* Live Now banner */}
          {liveClass && (() => {
            const ts = BOOK_TYPE_STYLE[liveClass.type] ?? BOOK_TYPE_STYLE["Hatha"];
            return (
              <div className="my-4 flex items-center gap-4 rounded-2xl p-4"
                style={{background:`linear-gradient(135deg, ${ts.bg}, rgba(255,255,255,0.60))`,border:`1.5px solid ${ts.border}`}}>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{background:ts.accent}} />
                    <span className="relative inline-flex h-3 w-3 rounded-full" style={{background:ts.accent}} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{color:ts.accent}}>Live now</span>
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-bold" style={{color:"#0d2a1a"}}>{liveClass.name}</span>
                  <span className="ml-2 text-sm font-medium" style={{color:"#6b8f5a"}}>with {liveClass.teacher} · {liveClass.dur} min</span>
                </div>
                <button className="shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition hover:opacity-90"
                  style={{background:ts.accent,color:"#FBF7EF"}}>Join now</button>
              </div>
            );
          })()}

          {/* Schedule sections */}
          {SECTIONS.map(sec => {
            const clsList = activeSchedule.filter(c => {
              if (c.hour < sec.from || c.hour > sec.to) return false;
              // For today hide already-ended classes
              if (bookSelectedDate === todayK) {
                return (c.hour * 60 + c.min + c.dur) > nowMins;
              }
              return true;
            });
            if (clsList.length === 0) return null;
            return (
              <div key={sec.label} className="mt-8">
                <div className="mb-3 flex items-center gap-2 pb-2"
                  style={{borderBottom:"1px solid rgba(22,72,64,0.10)"}}>
                  <span className="text-base leading-none">{sec.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em]" style={{color:"#6b8f5a"}}>{sec.label}</span>
                  <span className="ml-1 rounded-full px-2 py-0.5 text-[9px] font-bold"
                    style={{background:"rgba(22,72,64,0.07)",color:"#6b8f5a"}}>{clsList.length} classes</span>
                </div>
                <div className="space-y-2">
                  {clsList.map((cls) => {
                    const live   = bookSelectedDate === todayK && isLive(cls);
                    const upnext = bookSelectedDate === todayK && isUpNext(cls);
                    const booked = isBookedOnDate(cls);
                    const NEUTRAL_TAG = {background:"rgba(22,72,64,0.07)",color:"#164840",border:"1px solid rgba(22,72,64,0.12)"};
                    return (
                      <div key={cls.id}
                        className="flex items-center gap-4 rounded-2xl px-4 py-3.5 transition hover:shadow-sm"
                        style={{
                          background: "rgba(255,255,255,0.92)",
                          border: live ? "1.5px solid rgba(22,72,64,0.30)" : booked ? "1.5px solid rgba(22,72,64,0.25)" : "1px solid rgba(22,72,64,0.10)",
                          boxShadow: live ? "0 0 0 3px rgba(22,72,64,0.06)" : "none",
                        }}>
                        <div className="w-20 shrink-0 text-right">
                          <div className="text-sm font-bold leading-tight" style={{color:"#0d2a1a"}}>{cls.time}</div>
                          <div className="mt-0.5 text-[10px] font-semibold" style={{color:"#6b8f5a"}}>{cls.dur} min</div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-sm font-bold" style={{color:"#0d2a1a"}}>{cls.name}</span>
                            {live && (
                              <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase"
                                style={{background:"rgba(22,72,64,0.10)",color:"#164840"}}>
                                <span className="relative flex h-1.5 w-1.5">
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
                                </span>
                                Live
                              </span>
                            )}
                            {upnext && !live && <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={NEUTRAL_TAG}>Up next</span>}
                            {booked && <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={NEUTRAL_TAG}>Booked ✓</span>}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-medium" style={{color:"#6b8f5a"}}>{cls.teacher}</span>
                            <span style={{color:"#d0ddd0"}}>·</span>
                            <span className="rounded-full px-2 py-0.5 text-[9px] font-medium" style={NEUTRAL_TAG}>{cls.level}</span>
                            <span className="rounded-full px-2 py-0.5 text-[9px] font-medium" style={NEUTRAL_TAG}>{cls.type}</span>
                          </div>
                        </div>
                        <div className="shrink-0 flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-sm font-bold" style={{color:"#0d2a1a"}}>{cls.spots}</div>
                            <div className="text-[9px] font-semibold" style={{color:"#6b8f5a"}}>spots</div>
                          </div>
                          <button
                            onClick={() => toggleBook(cls)}
                            className="rounded-xl px-4 py-2 text-xs font-bold transition hover:opacity-90 active:scale-95"
                            style={{
                              background: booked ? "rgba(22,72,64,0.08)" : "#164840",
                              color: booked ? "#164840" : "#FBF7EF",
                              border: booked ? "1.5px solid rgba(22,72,64,0.25)" : "none",
                              minWidth:"72px"
                            }}>
                            {booked ? "Booked ✓" : live ? "Join" : "Book"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

        </div>
      </div>
    );
  };




  /* ----- MY CLASSES ----- */
  const renderMyClasses = () => {
    const now     = new Date();
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const todayK  = getDateKey(now);

    const isOngoing  = (b) => {
      if (b.date !== todayK) return false;
      const s = b.cls.hour*60 + b.cls.min;
      return nowMins >= s && nowMins < s + b.cls.dur;
    };
    const isUpcoming = (b) => {
      if (b.date > todayK) return true;
      if (b.date < todayK) return false;
      return (b.cls.hour*60 + b.cls.min) > nowMins;
    };
    const isPast = (b) => {
      if (b.date < todayK) return true;
      if (b.date > todayK) return false;
      return nowMins >= (b.cls.hour*60 + b.cls.min + b.cls.dur);
    };

    const ongoing  = bookedClasses.filter(isOngoing);
    const upcoming = bookedClasses.filter(isUpcoming).sort((a,b) => a.date.localeCompare(b.date) || (a.cls.hour*60+a.cls.min)-(b.cls.hour*60+b.cls.min));
    const past     = bookedClasses.filter(isPast).sort((a,b) => b.date.localeCompare(a.date) || (b.cls.hour*60+b.cls.min)-(a.cls.hour*60+a.cls.min));
    const bookmarks= past.filter(b => bookmarkedIds.has(b.id));

    const TAB_META = [
      { id:"ongoing",   label:"Ongoing",   count: ongoing.length   },
      { id:"upcoming",  label:"Upcoming",  count: upcoming.length  },
      { id:"past",      label:"Past",      count: past.length      },
      { id:"bookmarks", label:"Bookmarks", count: bookmarks.length },
    ];

    const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};

    /* Shared class-row renderer */
    const ClassRow = ({ b, variant }) => {
      const ts = BOOK_TYPE_STYLE[b.cls.type] ?? BOOK_TYPE_STYLE["Hatha"];
      const ls = BOOK_LEVEL_STYLE[b.cls.level] ?? BOOK_LEVEL_STYLE["All levels"];
      const tc = BOOK_TEACHER_COLOR[b.cls.teacher] ?? "#164840";
      const isBookmarked = bookmarkedIds.has(b.id);
      const toggleBm = () => setBookmarkedIds(prev => {
        const next = new Set(prev);
        if (next.has(b.id)) next.delete(b.id); else next.add(b.id);
        return next;
      });

      const dateObj = new Date(b.date + "T00:00:00");
      const dateLabel = dateObj.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});

      return (
        <div className="flex items-center gap-4 rounded-2xl px-4 py-4"
          style={{
            background: variant==="ongoing" ? `linear-gradient(to right, ${ts.bg}, rgba(255,255,255,0.94))` : "rgba(255,255,255,0.92)",
            border: variant==="ongoing" ? `1.5px solid ${ts.border}` : "1px solid rgba(22,72,64,0.10)",
            boxShadow: variant==="ongoing" ? `0 0 0 3px ${ts.accent}18` : "none",
          }}>
          <div className="shrink-0 self-stretch w-1 rounded-full"
            style={{background:ts.accent,minHeight:"44px",opacity:variant==="ongoing"?1:0.5}} />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              {variant==="ongoing" && (
                <span className="relative flex h-2 w-2 mr-1">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{background:ts.accent}} />
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{background:ts.accent}} />
                </span>
              )}
              <span className="text-sm font-bold" style={{color:"#0d2a1a"}}>{b.cls.name}</span>
              <span className="rounded-full px-2 py-0.5 text-[9px] font-medium"
                style={{background:ts.bg,color:ts.accent,border:`1px solid ${ts.border}`}}>{b.cls.type}</span>
              <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase"
                style={{background:ls.bg,color:ls.color}}>{b.cls.level}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white"
                  style={{background:tc}}>{bookInitials(b.cls.teacher)}</div>
                <span className="text-xs font-medium" style={{color:"#2a5a35"}}>{b.cls.teacher}</span>
              </div>
              <span style={{color:"#d0ddd0"}}>·</span>
              <span className="text-xs font-medium" style={{color:"#6b8f5a"}}>{b.cls.time} · {b.cls.dur} min</span>
              <span style={{color:"#d0ddd0"}}>·</span>
              <span className="text-xs font-semibold" style={{color:"#6b8f5a"}}>{dateLabel}</span>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            {variant==="ongoing" && (
              <button className="rounded-xl px-4 py-2 text-xs font-bold transition hover:opacity-90"
                style={{background:ts.accent,color:"#FBF7EF"}}>Join now</button>
            )}
            {variant==="upcoming" && (
              <button disabled className="rounded-xl px-4 py-2 text-xs font-bold cursor-not-allowed"
                style={{background:"rgba(22,72,64,0.06)",color:"#9bb89b",border:"1px solid rgba(22,72,64,0.12)"}}>Join</button>
            )}
            {(variant==="past" || variant==="bookmark") && (
              <>
                <button className="rounded-xl px-3 py-2 text-xs font-bold transition hover:opacity-90"
                  style={{background:"rgba(22,72,64,0.07)",color:"#164840",border:"1px solid rgba(22,72,64,0.15)"}}>▶ Recording</button>
                <button onClick={toggleBm}
                  className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-black/5"
                  title={isBookmarked?"Remove bookmark":"Bookmark"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={isBookmarked?"#FDA4BA":"none"}
                    stroke={isBookmarked?"#FDA4BA":"#6b8f5a"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      );
    };

    const listForTab = myClassesTab==="ongoing" ? ongoing
                     : myClassesTab==="upcoming" ? upcoming
                     : myClassesTab==="past"     ? past
                     : bookmarks;

    const variantForTab = myClassesTab==="bookmarks" ? "bookmark" : myClassesTab;

    const EMPTY_MSG = {
      ongoing:   { icon:"🧘", text: "No live classes right now. Check back when a booked class starts." },
      upcoming:  { icon:"📅", text: "No upcoming classes booked yet. Head to Book a Class to reserve your spot." },
      past:      { icon:"⏱",  text: "No past classes yet. Your attended classes will appear here." },
      bookmarks: { icon:"🔖", text: "No bookmarked classes. Bookmark past class recordings to save them here." },
    };

    return (
      <div className="w-full min-h-screen">
        <div className="px-6 pt-8 pb-0 lg:px-10">
          <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>My Classes</h1>
          <p className="mb-5 text-sm font-medium" style={{color:"#6b8f5a"}}>
            All your booked classes, recordings, and saved sessions.
          </p>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 rounded-xl p-1" style={{background:"rgba(22,72,64,0.07)"}}>
            {TAB_META.map(t => (
              <button key={t.id}
                onClick={() => setMyClassesTab(t.id)}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition"
                style={{
                  background: myClassesTab===t.id ? "#164840" : "transparent",
                  color: myClassesTab===t.id ? "#FBF7EF" : "#6b8f5a",
                }}>
                {t.label}
                {t.count > 0 && (
                  <span className="rounded-full px-1.5 py-0.5 text-[9px] font-bold"
                    style={{
                      background: myClassesTab===t.id ? "rgba(255,255,255,0.20)" : "rgba(22,72,64,0.15)",
                      color:      myClassesTab===t.id ? "#FBF7EF" : "#164840",
                    }}>{t.count}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 pb-16 lg:px-10">
          {myClassesTab === "ongoing" && ongoing.length > 0 && (
            <div className="mb-3 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="text-xs font-bold" style={{color:"#164840"}}>{ongoing.length} class{ongoing.length>1?"es":""} live right now</span>
            </div>
          )}

          {listForTab.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-4xl mb-3">{EMPTY_MSG[myClassesTab].icon}</div>
              <p className="text-sm font-medium max-w-xs" style={{color:"#6b8f5a"}}>{EMPTY_MSG[myClassesTab].text}</p>
              {myClassesTab==="upcoming" && (
                <button
                  onClick={() => navigate("/book")}
                  className="mt-5 rounded-xl px-5 py-2.5 text-sm font-bold transition hover:opacity-90"
                  style={{background:"#164840",color:"#FBF7EF"}}>Book a Class</button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {listForTab.map(b => <ClassRow key={b.id} b={b} variant={variantForTab} />)}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderGarden = () => (
    <>
      <section className="relative min-h-[78vh] overflow-hidden rounded-3xl border border-white/20">
        <svg
          viewBox="0 0 720 320"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Immersive garden scene with growing flower"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect x="0" y="0" width="720" height="320" fill="#9ed8ea" />
          <rect x="0" y="0" width="720" height="320" fill="url(#gardenSkyFade)" />

          <path
            d="M 0 258 C 95 225, 215 232, 300 246 C 395 262, 488 266, 584 242 C 652 225, 695 224, 720 230 L 720 320 L 0 320 Z"
            fill="#53d600"
          />
          <path
            d="M 0 282 C 128 236, 262 244, 356 274 C 468 305, 602 320, 720 312 L 720 320 L 0 320 Z"
            fill="#41b300"
          />

          <path
            d={`M 360 294 Q 349 236 360 ${198 - growthLevel * 4.2}`}
            stroke="#8EB86E"
            strokeWidth={10}
            strokeLinecap="round"
            fill="none"
            className="transition-all duration-700"
          />

          <ellipse
            cx="322"
            cy={266 - Math.min(growthLevel * 1.8, 38)}
            rx={14 + Math.min(leafCount * 1.1, 30)}
            ry={9 + Math.min(leafCount * 0.8, 20)}
            transform={`rotate(-33 322 ${266 - Math.min(growthLevel * 1.8, 38)})`}
            className="fill-[#8EB86E] transition-all duration-700"
          />
          <ellipse
            cx="400"
            cy={276 - Math.min(growthLevel * 1.5, 30)}
            rx={12 + Math.min(leafCount * 1, 26)}
            ry={8 + Math.min(leafCount * 0.7, 16)}
            transform={`rotate(30 400 ${276 - Math.min(growthLevel * 1.5, 30)})`}
            className="fill-[#8EB86E] transition-all duration-700"
          />

          {growthPhase >= 1 && (
            <circle
              cx="360"
              cy={178 - growthLevel * 2.8}
              r={5 + growthPhase * 2}
              className="fill-[#8EB86E] transition-all duration-700"
            />
          )}

          {growthPhase >= 2 && (
            <g transform={`translate(360 ${178 - growthLevel * 2.8}) scale(${growthPhase === 2 ? 0.55 : 1})`}>
              {Array.from({ length: 8 }).map((_, index) => {
                const angle = index * 45;
                return (
                  <ellipse
                    key={`petal-fullscreen-${index}`}
                    cx="0"
                    cy="-34"
                    rx="18"
                    ry="42"
                    transform={`rotate(${angle})`}
                    className="fill-[#DE5D4F] transition-all duration-700"
                  />
                );
              })}
              <circle r="18" className="fill-[#8EB86E]" />
            </g>
          )}

          <defs>
            <linearGradient id="gardenSkyFade" x1="0" y1="0" x2="0" y2="320">
              <stop offset="0%" stopColor="#62c5de" stopOpacity="0.7" />
              <stop offset="72%" stopColor="#d5edf4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute left-5 top-5 space-y-2">
          <p className="text-xs text-slate-100/90">{todayDisplayLabel}</p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">My Garden Space</h2>
        </div>

        <div className="absolute right-5 top-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="sg-nav-text-btn text-sm text-white"
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => navigate("/garden")}
            className="sg-nav-text-btn text-sm text-white"
          >
            My Garden
          </button>
          <button
            type="button"
            onClick={() => navigate("/progress")}
            className="sg-nav-text-btn text-sm font-medium text-white"
          >
            Bank {gemWallet} gems
          </button>
        </div>
      </section>
    </>
  );

  const renderProgress = () => (
    <>
      <section className="sg-card sg-card-primary rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-violet-200">
              Progress
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
              My Progress Stats
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="rounded-xl border border-white/20 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 transition hover:border-violet-300/40"
          >
            Back
          </button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-300">Total Habit Completions</p>
          <p className="mt-1 text-2xl font-semibold text-white">
            {completedHabitCount}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-300">Classes Completed</p>
          <p className="mt-1 text-2xl font-semibold text-white">
            {completedClassCount}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-300">Total Journal Entries</p>
          <p className="mt-1 text-2xl font-semibold text-white">
            {journalEntries.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-300">Growth Score</p>
          <p className="mt-1 text-2xl font-semibold text-white">{growthPoints}</p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="sg-card sg-card-primary rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">Consistency Calendar</h2>
              <p className="mt-1 text-xs text-slate-300">
                Flower = all daily tasks done, Wilted = something missed
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <button
                type="button"
                onClick={() =>
                  setCalendarMonth(
                    (previous) =>
                      new Date(previous.getFullYear(), previous.getMonth() - 1, 1),
                  )
                }
                className="rounded-lg border border-white/20 px-2 py-1 text-slate-100 transition hover:border-violet-300/40"
              >
                {"<"}
              </button>
              <p className="min-w-36 text-center text-slate-100">
                {calendarMonth.toLocaleString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <button
                type="button"
                onClick={() =>
                  setCalendarMonth(
                    (previous) =>
                      new Date(previous.getFullYear(), previous.getMonth() + 1, 1),
                  )
                }
                className="rounded-lg border border-white/20 px-2 py-1 text-slate-100 transition hover:border-violet-300/40"
              >
                {">"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center">
            {WEEKDAY_LABELS.map((day) => (
              <p key={day} className="text-xs font-medium text-slate-300">
                {day}
              </p>
            ))}

            {calendarDays.map((dayItem, index) => {
              if (!dayItem) {
                return <div key={`empty-${index}`} />;
              }

              const isSelected = dayItem.dateKey === selectedDateKey;
              const dayDate = new Date(`${dayItem.dateKey}T00:00:00`);
              const hasCompletedEverything = isCompleteDayForDate(dayDate, dayItem.dayProgress);

              return (
                <button
                  key={dayItem.dateKey}
                  type="button"
                  onClick={() => setSelectedDateKey(dayItem.dateKey)}
                  className={`rounded-xl border p-2 transition ${
                    isSelected
                      ? "border-violet-300/60 bg-violet-400/20"
                      : "border-white/10 bg-slate-900/50 hover:border-violet-300/30"
                  }`}
                >
                  <p className="text-xs text-slate-200">{dayItem.dayNumber}</p>
                  <p className="mt-1 text-base">
                    {dayItem.isFuture ? "○" : hasCompletedEverything ? "🌸" : "🥀"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sg-card sg-card-secondary rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <h2 className="text-lg font-semibold text-white">Selected Date</h2>
          <p className="mt-1 text-sm text-slate-300">
            {new Date(`${selectedDateKey}T00:00:00`).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <div className="mt-4 space-y-2">
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3 text-sm">
              <p className="text-slate-300">Habit Completion</p>
              <p className="mt-1 font-semibold text-emerald-100">
                {selectedDayProgress.habits} / {selectedDateTargets.habits}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3 text-sm">
              <p className="text-slate-300">Class Completion</p>
              <p className="mt-1 font-semibold text-emerald-100">
                {selectedDayProgress.classes} / {selectedDateTargets.classes}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3 text-sm">
              <p className="text-slate-300">Journal Writing</p>
              <p className="mt-1 font-semibold text-emerald-100">
                {selectedDayProgress.journals} / {selectedDateTargets.journals}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/50 p-3 text-sm">
            <p className="text-slate-300">Consistency Score</p>
            <p className="mt-1 font-semibold text-violet-100">
              {selectedDayConsistency}% ({isCompleteDayForDate(new Date(`${selectedDateKey}T00:00:00`), selectedDayProgress) ? "Complete Day 🌸" : "Missed Tasks 🥀"})
            </p>
          </div>
        </div>
      </section>
    </>
  );

  const renderDiary = () => (
    <>
      {renderTopNav()}

      <section className="sg-card sg-card-primary rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-violet-200">{todayDisplayLabel}</p>
            <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl">
              Journal Library
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="rounded-xl border border-white/20 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 transition hover:border-violet-300/40"
          >
            Back to My Shed
          </button>
        </div>
      </section>

      <section className="sg-card sg-card-secondary rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
        {journalEntries.length === 0 ? (
          <p className="rounded-xl border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-slate-300">
            No entries yet. Save your first reflection from the Journal card.
          </p>
        ) : (
          <div className="space-y-2">
            {journalEntries.map((entry, index) => (
              <div
                key={`${entry}-${index}`}
                className="rounded-xl border border-white/10 bg-slate-900/50 p-3 text-sm text-slate-200"
              >
                {entry}
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );

  const isOnboarding =
    location.pathname === "/" || location.pathname === "/onboarding";

  return (
    <main className="flex min-h-screen bg-slate-950 text-slate-100" style={{ background: "#FBF7EF", color: "#0d2a1a" }}>
      {/* Collapsible sidebar — hidden on onboarding */}
      {!isOnboarding && renderSidebar()}

      {/* Main content */}
      <div className="relative flex-1 min-w-0" style={{ zIndex: 1 }}>
        <div className="relative w-full">
          <Routes>
            <Route path="/" element={renderOnboarding()} />
            <Route path="/onboarding" element={renderOnboarding()} />
            <Route path="/dashboard" element={renderDashboard()} />
            <Route path="/signup" element={renderSignup()} />
            <Route path="/itinerary" element={renderItinerary()} />
            <Route path="/journey" element={renderJourney()} />
            <Route path="/book" element={renderBookClass()} />
            <Route path="/my-classes" element={renderMyClasses()} />
            <Route path="/habits" element={<HabitsPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/house" element={<HousePage />} />
            <Route path="/wellness" element={<WellnessPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/referral" element={<ReferralPage />} />
            <Route path="/garden" element={renderGarden()} />
            <Route path="/progress" element={renderProgress()} />
            <Route path="/diary" element={renderDiary()} />
            <Route path="/theme-preview" element={renderThemePreview()} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>

      {gemToast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm font-semibold backdrop-blur-md"
          style={{ background: "rgba(22,72,64,0.12)", border: "1px solid rgba(22,72,64,0.25)", color: "#0d2a1a" }}>
          {gemToast}
        </div>
      )}
    </main>
  );
}

export default App;
