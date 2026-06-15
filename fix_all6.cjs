const fs = require('fs');
let content = fs.readFileSync('src/App.jsx', 'utf8');

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 1: Fix NavIcon to support multi-element SVG (home icon)
// ─────────────────────────────────────────────────────────────────────────────
const OLD_NAV_ICONS = `const NAV_ICONS = {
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
};

function NavIcon({ icon }) {
  return (
    <svg
      width="17" height="17" viewBox="0 0 24 24"
      fill="none" stroke="#164840"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={NAV_ICONS[icon]} />
    </svg>
  );
}`;

const NEW_NAV_ICONS = `const NAV_ICONS = {
  calendar:  <path d="M8 2v3m8-3v3M3 9h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />,
  layers:    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />,
  check:     <path d="M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />,
  book:      <path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />,
  bookmark:  <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />,
  tree:      <path d="M12 22V12M12 12C12 7 8 4 4 5c0 4 2.5 7 8 7zM12 12C12 7 16 4 20 5c0 4-2.5 7-8 7z" />,
  chart:     <path d="M18 20V10M12 20V4M6 20v-6" />,
  users:     <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />,
  user:      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 7a4 4 0 100 8 4 4 0 000-8z" />,
  star:      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
  sliders:   <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />,
  logout:    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />,
  home:      <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>,
};

function NavIcon({ icon }) {
  return (
    <svg
      width="17" height="17" viewBox="0 0 24 24"
      fill="none" stroke="#164840"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
    >
      {NAV_ICONS[icon] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}`;

if (!content.includes('const NAV_ICONS = {')) { console.error('NAV_ICONS not found'); process.exit(1); }
content = content.replace(OLD_NAV_ICONS, NEW_NAV_ICONS);
console.log('✅ Change 1: NavIcon home icon fixed');

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 2: Remove My Forest + My Herd from SIDEBAR_SECTIONS
// ─────────────────────────────────────────────────────────────────────────────
// Remove the entire second section array [my-forest, leaderboard, my-herd, itinerary, journey]
// and replace with a cleaner section [leaderboard, itinerary, journey]
// Remove my-forest and my-herd lines using indexOf
const MF_START = '    { id: "my-forest",   label: "My forest",';
const MH_LINE  = '    { id: "my-herd",     label: "My herd",';

const mfi = content.indexOf(MF_START);
if (mfi === -1) { console.error('my-forest not found'); process.exit(1); }
// Find end of that line
const mfLineEnd = content.indexOf('\n', mfi) + 1;
content = content.slice(0, mfi) + content.slice(mfLineEnd);

const mhi = content.indexOf(MH_LINE);
if (mhi === -1) { console.error('my-herd not found'); process.exit(1); }
const mhLineEnd = content.indexOf('\n', mhi) + 1;
content = content.slice(0, mhi) + content.slice(mhLineEnd);

console.log('✅ Change 2: Removed My Forest + My Herd from sidebar');

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 3: Remove top middle nav pill (My Forest / My Herd / Gems pill)
// ─────────────────────────────────────────────────────────────────────────────
const OLD_TOP_PILL = `          <div className="flex items-center gap-1 rounded-2xl px-2 py-1" style={{ background: "rgba(22,72,64,0.06)", border: "1px solid rgba(22,72,64,0.12)" }}>
            <button onClick={() => navigate("/garden")}
              className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium transition hover:bg-black/5"
              style={{ color: "#0d2a1a" }}>
              <Ico name="tree" size={15} stroke="#164840" /> My Forest
            </button>
            <div className="h-4 w-px" style={{ background: "rgba(22,72,64,0.15)" }} />
            <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium transition hover:bg-black/5"
              style={{ color: "#0d2a1a" }}>
              <Ico name="users" size={15} stroke="#164840" /> My Herd
            </button>
            <div className="h-4 w-px" style={{ background: "rgba(22,72,64,0.15)" }} />
            <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-semibold transition" style={{ color: "#FDA4BA" }}>
              <Ico name="gem" size={15} stroke="#FDA4BA" /> {gemWallet}
            </button>
          </div>`;

if (!content.includes('My Forest\n            </button>') && !content.includes('My Forest\r\n            </button>')) {
  // Try to find a key substring
  const searchPart = 'navigate("/garden")\r\n              className="flex items-center gap-2 rounded-xl px-3 py-1.5';
  const searchPart2 = 'navigate("/garden")\n              className="flex items-center gap-2 rounded-xl px-3 py-1.5';
  if (content.includes(searchPart) || content.includes(searchPart2)) {
    // Find by a reliable pattern
    const startTag = '          <div className="flex items-center gap-1 rounded-2xl px-2 py-1" style={{ background: "rgba(22,72,64,0.06)", border: "1px solid rgba(22,72,64,0.12)" }}>';
    const endTag = '          </div>\r\n\r\n          <div className="flex shrink-0';
    const endTag2 = '          </div>\n\n          <div className="flex shrink-0';
    const si = content.indexOf(startTag);
    if (si === -1) { console.error('Top pill start not found'); process.exit(1); }
    const ei = content.indexOf(endTag, si);
    const ei2 = content.indexOf(endTag2, si);
    const ei_actual = ei !== -1 ? ei : ei2;
    if (ei_actual === -1) { console.error('Top pill end not found'); process.exit(1); }
    // Remove from si to si + length of the div (find closing </div>)
    const chunk = content.slice(si, ei_actual + '</div>'.length + 4);
    console.log('Removing chunk:', JSON.stringify(chunk.slice(0,80)));
    content = content.slice(0, si) + content.slice(ei_actual);
    console.log('✅ Change 3: Removed top middle nav pill (method 2)');
  } else {
    console.error('Top pill not found at all');
  }
} else {
  content = content.replace(OLD_TOP_PILL, '');
  console.log('✅ Change 3: Removed top middle nav pill');
}

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 4: Dashboard cohort colors — sporadic = yellow, add TTC = blue
// ─────────────────────────────────────────────────────────────────────────────
// Update sporadic heroBg to yellow
content = content.replace(
  'heroBg: "linear-gradient(135deg, #e0edcb 0%, #c8db9a 100%)",\r\n        accentColor: "#87AC52"',
  'heroBg: "linear-gradient(135deg, #fef9c3 0%, #fde047 100%)",\r\n        accentColor: "#ca8a04"'
);
content = content.replace(
  'heroBg: "linear-gradient(135deg, #e0edcb 0%, #c8db9a 100%)",\n        accentColor: "#87AC52"',
  'heroBg: "linear-gradient(135deg, #fef9c3 0%, #fde047 100%)",\n        accentColor: "#ca8a04"'
);

// Add TTC cohort after inactive (before closing of cohortCfg)
const OLD_INACTIVE_END = `      inactive: {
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
    };`;

const NEW_INACTIVE_WITH_TTC = `      inactive: {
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
    };`;

if (content.includes(OLD_INACTIVE_END.slice(0, 60))) {
  content = content.replace(OLD_INACTIVE_END, NEW_INACTIVE_WITH_TTC);
  console.log('✅ Change 4a: Added TTC cohort + sporadic = yellow');
} else {
  console.error('inactive cohort end not found');
}

// Update the demo toggle to include TTC
const OLD_COHORT_TOGGLE = `{[["ideal", "Ideal"], ["sporadic", "Sporadic"], ["inactive", "Inactive"]].map(([c, lbl]) => (`;
const NEW_COHORT_TOGGLE = `{[["ideal", "Ideal"], ["sporadic", "Sporadic"], ["inactive", "Inactive"], ["ttc", "TTC"]].map(([c, lbl]) => (`;
content = content.replace(OLD_COHORT_TOGGLE, NEW_COHORT_TOGGLE);
console.log('✅ Change 4b: Added TTC to demo toggle');

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 5: Remove fixed background assets layer
// ─────────────────────────────────────────────────────────────────────────────
// Find and remove: {/* Fixed decorative forest layer */} ... </div>
const BG_START = '      {/* Fixed decorative forest layer — behind all content */}';
const BG_END_MARKER = '      {/* Collapsible sidebar — hidden on onboarding */}';

const bsi = content.indexOf(BG_START);
const bei = content.indexOf(BG_END_MARKER);
if (bsi === -1) {
  // Try alternative search
  const alt = 'Fixed decorative forest layer';
  const bsi2 = content.indexOf(alt);
  if (bsi2 === -1) { console.error('BG layer not found'); }
  else {
    // Find the enclosing div start
    const divStart = content.lastIndexOf('<div', bsi2);
    // Find the </div> after it
    let depth = 0, found = false;
    for (let i = divStart; i < content.length - 5; i++) {
      if (content[i] === '<' && content[i+1] !== '/') depth++;
      if (content[i] === '<' && content[i+1] === '/') { depth--; if (depth === 0) {
        const endDiv = content.indexOf('>', i) + 1;
        // skip whitespace/newline after
        let endPos = endDiv;
        while (endPos < content.length && (content[endPos] === '\r' || content[endPos] === '\n')) endPos++;
        content = content.slice(0, divStart) + content.slice(endPos);
        found = true; break;
      }}
    }
    if (found) console.log('✅ Change 5: Removed background assets (alt method)');
  }
} else if (bei !== -1) {
  content = content.slice(0, bsi) + content.slice(bei);
  console.log('✅ Change 5: Removed background assets');
}

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 6: Remove class type legend from renderBookClass
// ─────────────────────────────────────────────────────────────────────────────
const TYPE_LEGEND_START = '\r\n          {/* Type legend */}\r\n          <div className="mt-12 rounded-2xl p-5"';
const TYPE_LEGEND_START2 = '\n          {/* Type legend */}\n          <div className="mt-12 rounded-2xl p-5"';

const tsi = content.indexOf(TYPE_LEGEND_START);
const tsi2 = content.indexOf(TYPE_LEGEND_START2);
const tsiActual = tsi !== -1 ? tsi : tsi2;

if (tsiActual !== -1) {
  // Find the closing </div> of this section
  // Look for the end: </div>\n        </div>
  const searchEnd = '\r\n          </div>\r\n        </div>\r\n      </div>\r\n    );\r\n  };';
  const searchEnd2 = '\n          </div>\n        </div>\n      </div>\n    );\n  };';
  const tei = content.indexOf(searchEnd, tsiActual);
  const tei2 = content.indexOf(searchEnd2, tsiActual);

  if (tei !== -1) {
    // Remove from tsiActual to tei (keep the closing divs/return)
    const closingPart = '\r\n        </div>\r\n      </div>\r\n    );\r\n  };';
    content = content.slice(0, tsiActual) + closingPart + content.slice(tei + closingPart.length);
    console.log('✅ Change 6: Removed class type legend');
  } else if (tei2 !== -1) {
    const closingPart2 = '\n        </div>\n      </div>\n    );\n  };';
    content = content.slice(0, tsiActual) + closingPart2 + content.slice(tei2 + closingPart2.length);
    console.log('✅ Change 6: Removed class type legend (method 2)');
  } else {
    // Simpler: just find the closing divs after the type legend
    const closeSearch = '</div>\r\n        </div>\r\n      </div>\r\n    )';
    const closeSearch2 = '</div>\n        </div>\n      </div>\n    )';
    const tei3 = content.indexOf(closeSearch, tsiActual);
    const tei4 = content.indexOf(closeSearch2, tsiActual);
    const teiF = tei3 !== -1 ? tei3 : tei4;
    if (teiF !== -1) {
      // remove from tsiActual to teiF, keeping the closing
      content = content.slice(0, tsiActual) + '\r\n' + content.slice(teiF);
      console.log('✅ Change 6: Removed class type legend (method 3)');
    } else {
      console.error('Type legend end not found');
    }
  }
} else {
  console.error('Type legend start not found');
}

// ─────────────────────────────────────────────────────────────────────────────
// CHANGE 7: Rewrite HABITS_DATA + HabitsPage
// ─────────────────────────────────────────────────────────────────────────────
// Find the HABITS_DATA start and HabitsPage end
const HD_START_MARKER = 'const HABITS_DATA = [';
const QUIZ_PAGE_MARKER = '/* ─── QuizPage';

const hds = content.indexOf(HD_START_MARKER);
const qps = content.indexOf(QUIZ_PAGE_MARKER);

if (hds === -1) { console.error('HABITS_DATA start not found'); process.exit(1); }
if (qps === -1) { console.error('QuizPage marker not found'); process.exit(1); }

const NEW_HABITS_SECTION = `const HABITS_DATA = [
  { id:"h1", name:"Morning Pranayama",   color:"#f59e0b", bg:"#fef3c7", icon:"\u{1F9D8}", streak:14, goal:21, time:"6:30 AM" },
  { id:"h2", name:"Evening Meditation",  color:"#8b5cf6", bg:"#ede9fe", icon:"\u{1F319}", streak:7,  goal:21, time:"8:00 PM" },
  { id:"h3", name:"Yoga Class",          color:"#06b6d4", bg:"#cffafe", icon:"\u{1FAC0}", streak:3,  goal:4,  time:"Scheduled" },
  { id:"h4", name:"Hydration",           color:"#f97316", bg:"#ffedd5", icon:"\u{1F4A7}", streak:9,  goal:21, time:"Throughout" },
  { id:"h5", name:"Journal Entry",       color:"#3b82f6", bg:"#dbeafe", icon:"\u{1F4D3}", streak:2,  goal:7,  time:"Evening" },
  { id:"h6", name:"Digital Detox (1hr)", color:"#22c55e", bg:"#dcfce7", icon:"\u{1F4F4}", streak:5,  goal:14, time:"Before bed" },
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
  const weekLabel = \`Mon, \${fmt(monday)} – Sun, \${fmt(sunday)}\`;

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
            <div className="h-full rounded-full transition-all duration-500" style={{width:\`\${pctWeek}%\`,background:"#3b82f6"}} />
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
            <div className="h-full rounded-full transition-all duration-500" style={{width:\`\${pct}%\`,background:"#3b82f6"}} />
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

`;

// Replace HABITS_DATA + HabitsPage with new version
const oldChunk = content.slice(hds, qps);
content = content.slice(0, hds) + NEW_HABITS_SECTION + content.slice(qps);
console.log('✅ Change 7: HabitsPage fully redesigned');

// ─────────────────────────────────────────────────────────────────────────────
fs.writeFileSync('src/App.jsx', content, 'utf8');
console.log('\n✅ All changes written. File length:', content.length);
