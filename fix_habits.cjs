const fs = require('fs');
let content = fs.readFileSync('src/App.jsx', 'utf8');

// ── 1. Remove the renderHabits and renderQuiz from inside App ────────────────
const H_START = '\r\n  /* ----- HABITS ----- */\r\n  const renderHabits = () => {';
const H_END   = '\r\n\r\n  /* ----- MY CLASSES ----- */';

const hs = content.indexOf(H_START);
const he = content.indexOf(H_END);
if (hs === -1) { console.error('HABITS start not found'); process.exit(1); }
if (he === -1) { console.error('MY CLASSES end marker not found'); process.exit(1); }

console.log('Removing renderHabits/renderQuiz from inside App:', hs, '->', he);

// Remove the habits+quiz section from inside App (keep the MY CLASSES marker)
content = content.slice(0, hs) + content.slice(he);
console.log('After removal, length:', content.length);

// ── 2. Update routes to use JSX components instead of function calls ─────────
content = content.replace(
  '<Route path="/habits" element={renderHabits()} />',
  '<Route path="/habits" element={<HabitsPage />} />'
);
content = content.replace(
  '<Route path="/quiz" element={renderQuiz()} />',
  '<Route path="/quiz" element={<QuizPage />} />'
);
console.log('Routes updated');

// ── 3. Insert HabitsPage and QuizPage as top-level components before App ─────
const APP_START = '\r\nfunction App() {';
const as = content.indexOf(APP_START);
if (as === -1) { console.error('function App() not found'); process.exit(1); }
console.log('Inserting components before App() at char:', as);

const HABIT_DATA = [
  '{ id:"h1", name:"Morning Pranayama",   icon:"\u{1F9D8}", streak:14, goal:21, done:true,  time:"6:30 AM",      desc:"10 min breathwork to start the day" }',
  '{ id:"h2", name:"Evening Meditation",  icon:"\u{1F319}", streak:7,  goal:21, done:false, time:"8:00 PM",      desc:"Guided relaxation before sleep" }',
  '{ id:"h3", name:"Yoga Class",          icon:"\u{1FAC0}", streak:3,  goal:4,  done:true,  time:"As scheduled", desc:"Attend at least 3 classes per week" }',
  '{ id:"h4", name:"Hydration",           icon:"\u{1F4A7}", streak:9,  goal:21, done:true,  time:"Throughout",   desc:"8 glasses of water daily" }',
  '{ id:"h5", name:"Journal Entry",       icon:"\u{1F4D3}", streak:2,  goal:7,  done:false, time:"Evening",      desc:"Reflect on your practice" }',
  '{ id:"h6", name:"Digital Detox (1hr)", icon:"\u{1F4F4}", streak:5,  goal:14, done:false, time:"Before bed",   desc:"No screens 1 hour before sleep" }',
];

const COMPONENTS = [
  '',
  '/* ─── HabitsPage ─────────────────────────────────────────────────────── */',
  'const HABITS_DATA = [',
  ...HABIT_DATA.map(h => '  ' + h + ','),
  '];',
  '',
  'function HabitsPage() {',
  '  const [habitChecks, setHabitChecks] = useState(() => {',
  '    const m = {};',
  '    HABITS_DATA.forEach(h => { m[h.id] = h.done; });',
  '    return m;',
  '  });',
  '  const toggleHabit = (id) => setHabitChecks(prev => ({...prev, [id]: !prev[id]}));',
  '  const doneCount = HABITS_DATA.filter(h => habitChecks[h.id]).length;',
  '  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};',
  '  const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];',
  '  const weekSeed = [true,true,false,true,true,true,false];',
  '  const Ico = ({ name, size=20, stroke="currentColor", sw=1.8 }) => {',
  '    const paths = {',
  '      check: <><polyline points="20 6 9 17 4 12"/></>,',
  '      plus:  <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,',
  '    };',
  '    return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{display:"inline-block",flexShrink:0}}>{paths[name]??<circle cx="12" cy="12" r="8"/>}</svg>);',
  '  };',
  '  return (',
  '    <div className="w-full min-h-screen">',
  '      <div className="px-6 pt-8 pb-0 lg:px-10">',
  '        <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>Habits</h1>',
  '        <p className="mb-5 text-sm font-medium" style={{color:"#6b8f5a"}}>Small daily actions that compound into lasting change.</p>',
  '        <div className="grid grid-cols-3 gap-4 mb-6">',
  '          {[',
  '            {label:"Today",       value:`${doneCount} / ${HABITS_DATA.length}`, sub:"habits done"},',
  '            {label:"Best streak", value:"14", sub:"days · Morning Pranayama"},',
  '            {label:"This week",   value:"5 / 7", sub:"days active"},',
  '          ].map(s => (',
  '            <div key={s.label} className="rounded-2xl p-4" style={CARD}>',
  '              <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{color:"#6b8f5a"}}>{s.label}</div>',
  '              <div className="text-2xl font-bold" style={{color:"#0d2a1a"}}>{s.value}</div>',
  '              <div className="text-[10px] font-medium mt-0.5" style={{color:"#6b8f5a"}}>{s.sub}</div>',
  '            </div>',
  '          ))}',
  '        </div>',
  '      </div>',
  '      <div className="px-6 pb-16 lg:px-10">',
  '        <div className="rounded-2xl p-5 mb-6" style={CARD}>',
  '          <div className="mb-3 text-[10px] font-bold uppercase tracking-widest" style={{color:"#6b8f5a"}}>This week</div>',
  '          <div className="grid grid-cols-7 gap-2">',
  '            {DAYS.map((d,i) => (',
  '              <div key={d} className="flex flex-col items-center gap-1.5">',
  '                <span className="text-[9px] font-bold uppercase" style={{color:"#6b8f5a"}}>{d}</span>',
  '                <div className="h-8 w-8 rounded-lg flex items-center justify-center"',
  '                  style={{background:weekSeed[i]?"rgba(22,72,64,0.12)":"rgba(22,72,64,0.04)",border:weekSeed[i]?"1.5px solid rgba(22,72,64,0.25)":"1px solid rgba(22,72,64,0.10)"}}>',
  '                  {weekSeed[i] && <Ico name="check" size={14} stroke="#164840" sw={2.5} />}',
  '                </div>',
  '              </div>',
  '            ))}',
  '          </div>',
  '        </div>',
  '        <div className="mb-4">',
  '          <div className="flex items-center justify-between mb-1">',
  '            <span className="text-xs font-bold" style={{color:"#0d2a1a"}}>Today\'s progress</span>',
  '            <span className="text-xs font-medium" style={{color:"#6b8f5a"}}>{doneCount} of {HABITS_DATA.length} habits</span>',
  '          </div>',
  '          <div className="h-2 w-full overflow-hidden rounded-full" style={{background:"rgba(22,72,64,0.10)"}}>',
  '            <div className="h-full rounded-full transition-all duration-500" style={{width:`${Math.round(doneCount/HABITS_DATA.length*100)}%`,background:"#164840"}} />',
  '          </div>',
  '        </div>',
  '        <div className="space-y-3">',
  '          {HABITS_DATA.map(h => {',
  '            const checked = habitChecks[h.id];',
  '            const pct = Math.round(h.streak/h.goal*100);',
  '            return (',
  '              <div key={h.id} className="flex items-center gap-4 rounded-2xl px-4 py-4"',
  '                style={{background:checked?"rgba(22,72,64,0.06)":"rgba(255,255,255,0.92)",border:checked?"1.5px solid rgba(22,72,64,0.20)":"1px solid rgba(22,72,64,0.10)"}}>',
  '                <button onClick={() => toggleHabit(h.id)}',
  '                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition"',
  '                  style={{background:checked?"#164840":"rgba(22,72,64,0.06)",border:checked?"none":"1.5px solid rgba(22,72,64,0.25)"}}>',
  '                  {checked && <Ico name="check" size={14} stroke="#FBF7EF" sw={2.5} />}',
  '                </button>',
  '                <div className="text-2xl leading-none">{h.icon}</div>',
  '                <div className="flex-1 min-w-0">',
  '                  <div className="text-sm font-bold" style={{color:checked?"#9bb89b":"#0d2a1a",textDecoration:checked?"line-through":"none"}}>{h.name}</div>',
  '                  <div className="text-[10px] font-medium mt-0.5" style={{color:"#6b8f5a"}}>{h.time} · {h.desc}</div>',
  '                  <div className="mt-2 flex items-center gap-2">',
  '                    <div className="flex-1 h-1 rounded-full overflow-hidden" style={{background:"rgba(22,72,64,0.10)"}}>',
  '                      <div className="h-full rounded-full" style={{width:`${pct}%`,background:"#164840"}} />',
  '                    </div>',
  '                    <span className="text-[9px] font-bold shrink-0" style={{color:"#6b8f5a"}}>{h.streak}/{h.goal} day streak</span>',
  '                  </div>',
  '                </div>',
  '              </div>',
  '            );',
  '          })}',
  '        </div>',
  '        <button className="mt-4 w-full flex items-center justify-center gap-2 rounded-2xl py-4 transition hover:bg-black/5"',
  '          style={{border:"1.5px dashed rgba(22,72,64,0.25)",color:"#6b8f5a"}}>',
  '          <Ico name="plus" size={16} stroke="#6b8f5a" />',
  '          <span className="text-sm font-bold">Add a new habit</span>',
  '        </button>',
  '      </div>',
  '    </div>',
  '  );',
  '}',
  '',
  '/* ─── QuizPage ───────────────────────────────────────────────────────── */',
  'const QUIZ_QUESTIONS = [',
  '  { q:"How many days this week did you practice yoga?",  opts:["0","1–2","3–4","5+"] },',
  '  { q:"How would you rate your energy levels today?",    opts:["Low","Moderate","Good","Excellent"] },',
  '  { q:"Did you complete your morning habit today?",      opts:["Yes","No","Partially","—"] },',
  '  { q:"How is your sleep quality this week?",            opts:["Poor","Fair","Good","Great"] },',
  '  { q:"What best describes your mood right now?",        opts:["Stressed","Neutral","Calm","Energised"] },',
  '];',
  '',
  'function QuizPage() {',
  '  const navigate = useNavigate();',
  '  const [answers, setAnswers] = useState({});',
  '  const [submitted, setSubmitted] = useState(false);',
  '  const done = Object.keys(answers).length === QUIZ_QUESTIONS.length;',
  '  const CARD = {background:"rgba(255,255,255,0.92)",border:"1px solid rgba(22,72,64,0.12)"};',
  '  if (submitted) return (',
  '    <div className="w-full min-h-screen flex flex-col items-center justify-center px-6 text-center">',
  '      <div className="text-5xl mb-4">\u{1F9D8}</div>',
  '      <h2 className="text-2xl font-bold mb-2" style={{color:"#0d2a1a"}}>All done!</h2>',
  '      <p className="text-sm font-medium mb-6" style={{color:"#6b8f5a"}}>Your responses help us personalise your journey. Check back tomorrow.</p>',
  '      <button onClick={() => navigate("/dashboard")}',
  '        className="rounded-xl px-6 py-3 text-sm font-bold transition hover:opacity-90"',
  '        style={{background:"#164840",color:"#FBF7EF"}}>Back to Dashboard</button>',
  '    </div>',
  '  );',
  '  return (',
  '    <div className="w-full min-h-screen">',
  '      <div className="px-6 pt-8 pb-0 lg:px-10">',
  '        <h1 className="text-3xl font-bold mb-1" style={{color:"#0d2a1a"}}>Daily Check-in</h1>',
  '        <p className="mb-6 text-sm font-medium" style={{color:"#6b8f5a"}}>5 quick questions to track your wellbeing. Takes about 2 minutes.</p>',
  '        <div className="mb-6 h-1.5 rounded-full overflow-hidden" style={{background:"rgba(22,72,64,0.10)"}}>',
  '          <div className="h-full rounded-full transition-all duration-500" style={{width:`${Math.round(Object.keys(answers).length/QUIZ_QUESTIONS.length*100)}%`,background:"#164840"}} />',
  '        </div>',
  '      </div>',
  '      <div className="px-6 pb-16 lg:px-10 space-y-5">',
  '        {QUIZ_QUESTIONS.map((q,qi) => (',
  '          <div key={qi} className="rounded-2xl p-5" style={CARD}>',
  '            <div className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{color:"#6b8f5a"}}>Question {qi+1} of {QUIZ_QUESTIONS.length}</div>',
  '            <div className="text-base font-bold mb-4" style={{color:"#0d2a1a"}}>{q.q}</div>',
  '            <div className="grid grid-cols-2 gap-2">',
  '              {q.opts.map(opt => {',
  '                const sel = answers[qi] === opt;',
  '                return (<button key={opt} onClick={() => setAnswers(prev => ({...prev,[qi]:opt}))}',
  '                  className="rounded-xl px-4 py-3 text-sm font-bold transition hover:opacity-90"',
  '                  style={{background:sel?"#164840":"rgba(22,72,64,0.06)",color:sel?"#FBF7EF":"#0d2a1a",border:sel?"none":"1.5px solid rgba(22,72,64,0.15)"}}>',
  '                  {opt}',
  '                </button>);',
  '              })}',
  '            </div>',
  '          </div>',
  '        ))}',
  '        <button disabled={!done} onClick={() => setSubmitted(true)}',
  '          className="w-full rounded-xl py-4 text-sm font-bold transition"',
  '          style={{background:done?"#164840":"rgba(22,72,64,0.10)",color:done?"#FBF7EF":"#9bb89b",cursor:done?"pointer":"not-allowed"}}>',
  '          Submit ({Object.keys(answers).length} / {QUIZ_QUESTIONS.length} answered)',
  '        </button>',
  '      </div>',
  '    </div>',
  '  );',
  '}',
  '',
].join('\r\n');

const before = content.slice(0, as);
const after  = content.slice(as);
content = before + '\r\n' + COMPONENTS + after;
fs.writeFileSync('src/App.jsx', content, 'utf8');
console.log('Done. New length:', content.length);
