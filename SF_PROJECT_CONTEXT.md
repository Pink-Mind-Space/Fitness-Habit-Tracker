# SF_PROJECT_CONTEXT.md
# Spiritual Garden — Shvasa App
# Last updated: June 2026
# Purpose: Authoritative context file for Claude Code sessions on this project.
# Source: spiritual_garden_brief.docx (Priyanka / Pinks) + design review session + React prototype (June 2026).

---

## 1. Product Vision

The Spiritual Garden is Shvasa's core engagement and habit-formation system for its iOS and Android apps. It transforms every yoga class attended, every journal entry written, and every challenge completed into a living, visual garden that grows with the user's practice.

**Core principle:** Your practice IS your garden. Every class, journal entry, and challenge is an act of cultivation. Neglect your practice and the garden reflects it. Show up consistently and it blooms.

**It is not a game. It is a mirror.**

The system is designed to solve six specific Shvasa user drop-off problems:

| Problem | Garden Solution |
|---|---|
| Did not download app | Garden only exists in-app; web users see a preview |
| Not invested in platform | Garden creates investment from Day 1 — something to lose, something to grow |
| Generally inactive | Wilting visual is a re-engagement trigger no push notification can replicate |
| Competition felt too intense | No leaderboard. Users compete only with their own past self |
| Felt too behind to rejoin | Everyone starts with a sapling — returning users and new users start equal |
| No habit formed | Daily quest loop creates the habit: open app → water plant → book class → earn gems → grow |

**Emotional design rule:** Plants never die. They wilt, go dormant, and wait. The garden always welcomes you back. No irreversible loss. Pull back through "I want to return" — not through fear.

---

## 2. Feature Inventory

### 2.1 The Garden (Core)

**Growth stages — 6 total:**

| Stage | Name | Unlocks at |
|---|---|---|
| 1 | Sapling | Day 1 (all users) |
| 2 | Sprout | 5 classes attended |
| 3 | Young Plant | 15 classes attended |
| 4 | Flowering Plant | 30 classes attended |
| 5 | Full Bloom | 60 classes attended |
| 6 | Sacred Tree | 6 months active membership |

**Garden plot levels — 5 total:**

| Level | Capacity | Unlocks at |
|---|---|---|
| 1 | 1 plant | Signup |
| 2 | 3 plants | 10 classes |
| 3 | 6 plants | 25 classes |
| 4 | 10 plants + decor slots | 50 classes |
| 5 (Sacred Garden) | Unlimited + all decor | 6-month milestone |

**Decorative elements (no functional value, purely aesthetic):**
- Earned via streaks: stone pathways, garden lanterns, water features
- Time-limited seasonal: Diwali diyas, monsoon rain puddles, winter frost
- Earned via milestone badges: benches, meditation stones, small stupas
- Purchasable with gems: fairy lights, wind chimes, butterfly visitors

---

### 2.2 The Gem Economy

Gems are earned through practice and spent in the Shop. They never expire.

**Earning rates:**

| Action | Gems | Frequency |
|---|---|---|
| Attend a live class | 50 | Per class |
| Post-class journal entry | 15 | Per class |
| Pre-class intention | 10 | Per class |
| 7-day attendance streak | 100 bonus | Per streak |
| 30-day attendance streak | 500 bonus | Per streak |
| Complete a daily quest | 20 | Daily |
| Complete a side quest | 40 | Variable |
| Complete themed month event | 200 bonus | Monthly |
| Refer a friend (attends 3 classes) | 150 | Per referral |
| First class of the month | 25 | Monthly |
| Attend on a festival day | 75 | Seasonal |

**Economy design rules:**
- A user attending 3 classes/week earns ~200 gems/week from classes alone
- Gems never expire
- Loss mechanics belong only to the garden (wilting), never to currency
- Basic shop tier must always be affordable for active users
- Rare items must feel genuinely earned, not just expensive

> ⚠️ **Known gap (from design review):** The economy has no inflation control. At current earning/spending rates, active users will accumulate surplus gems within 2-3 weeks, reducing motivational power. A high-cost aspiration tier (800-1200 gems) must be added before Phase 1 launch — e.g. seasonal exclusive plot themes or a "seed cultivation" system requiring ongoing gem investment.

---

### 2.3 The Garden Shop — Three Tiers

**Tier 1: Common Shop (gems only)**
Refreshes weekly. Rotating selection.

| Item | Cost |
|---|---|
| Basic Flower Seed Pack (5 seeds) | 80 gems |
| Herb Seed Pack (3 seeds) | 60 gems |
| Grass & Ground Cover Pack | 40 gems |
| Basic Fertilizer (advances plant 0.5 stage) | 50 gems |
| Water Drop x3 (revives wilting plant) | 30 gems |
| Garden Lantern | 90 gems |
| Stone Pathway (1 section) | 70 gems |
| Wind Chime | 80 gems |
| Butterfly Visitor (24hr) | 100 gems |
| Seasonal Decor Pack | 120 gems |

> ✅ **Approved innovation:** Add one "Mystery Seed" slot weekly at 100 gems — seed type revealed only after purchase. Implements variable reward mechanic proven to increase repeat shop visits.

**Tier 2: Rare Collection (gems + action required)**

| Item | Cost | Action required |
|---|---|---|
| Super Fertilizer (advances 1 full stage) | 200 gems | 14-day streak active |
| Golden Watering Can (waters all plants once/day) | 300 gems | 20 classes attended |
| Meditation Stone | 180 gems | Completed a meditation class |
| Moonlight Lamp | 250 gems | Attended an evening class |
| Monsoon Rain Effect (1-week animation) | 200 gems | Attended class during July |
| Sacred Fire Pit | 350 gems | Completed a full themed month |
| Crystal Water Feature | 400 gems | 30-day streak achieved |

**Tier 3: Exclusive Seeds (earned only — never purchasable)**

| Seed | How to Earn | Rarity |
|---|---|---|
| Lotus | 21-day attendance streak | Rare |
| Ashoka Tree | 50 lifetime classes | Rare |
| Champa (Plumeria) | Try 7 different class types | Uncommon |
| Sacred Tulsi | Complete one full themed month | Uncommon |
| Himalayan Edelweiss | Refer friend who completes first week | Rare |
| Night Jasmine | Attend 10 evening classes (8pm+) | Uncommon |
| Marigold of Celebration | Attend class on any Indian festival day | Seasonal |
| Banyan Sapling | Reach 6 months active membership | Legendary |
| Brahmakamal | Complete all 9 other exclusive seeds | Legendary |
| Sandalwood Bud | Write 30 post-class journal entries | Rare |
| Blue Lotus | Attend class every day for 30 consecutive days | Legendary |
| Ashwagandha Plant | Complete diabetes/health-specific class path | Rare |

**Brahmakamal special behaviour:** Appears in garden when unlocked but blooms only once annually, on the user's Shvasa anniversary date.

> ⚠️ **Known gap:** The journey to Brahmakamal (all 9 seeds) is functionally 18-24 months with no interim acknowledgement. Add visible sub-milestones: 3 seeds = "Seedling Collector" badge, 6 seeds = "Rare Gardener" designation + small cosmetic reward, 9 seeds = Brahmakamal appears.

---

### 2.4 Quest System

**Daily quests (3 per day, reset at midnight):**

| Quest | Reward |
|---|---|
| Water your garden (open app + tap watering can) | 5 gems |
| Book a class today | 10 gems on booking + 50 on attendance |
| Complete today's journal prompt | 15 gems |
| All 3 quests complete (bonus chest) | 30 bonus gems |

> ⚠️ **Critical bug in spec:** Reset time is defined as midnight IST. Shvasa serves international audiences. Midnight IST = 6:30pm London, 1:30pm New York, 11:30pm Singapore. This will break the daily habit loop for non-Indian users. **Decision required before build:** either use local timezone midnight, or a rolling 24-hour window from first app open each day.

**Weekly quests (reset Monday):**

| Quest | Reward |
|---|---|
| Attend 3 classes this week | 80 gems |
| Try a class type not attended before | 60 gems |
| Complete 7-day streak | 100 gems |
| Book and attend a class with a friend | 70 gems |
| Write 4 journal entries this week | 60 gems |
| Attend a class before 9am | 50 gems |

**Side quests (2-4 week horizon):**

| Quest | Reward |
|---|---|
| The Explorer — 5 class types in one month | Champa seed + 150 gems |
| The Early Riser — 7 morning classes in one month | Golden Watering Can eligibility + 120 gems |
| The Night Owl — 10 evening classes | Night Jasmine seed + 100 gems |
| The Consistent One — 1 class/week for 6 consecutive weeks | 300 gems + Rare Plot upgrade |
| The Sharer — Refer 2 friends who each attend first class | Edelweiss seed + 300 gems |
| The Reflector — 30 post-class journal entries | Sandalwood Bud + 200 gems |
| The Devoted — 30-day streak | Blue Lotus seed + 500 gems |

**Event quests:** During themed monthly events (Sports Month, Monsoon Reset, etc.), special event quests replace or supplement weekly quests. Contributions count toward both event standing and garden gems simultaneously.

---

### 2.5 Neglect & Revival Mechanic

| State | Day | Visual |
|---|---|---|
| Healthy | 1-2 missed | No change |
| Droopy | Day 3 missed | Slightly droopy, soil lightens. Notification: "Your garden misses you." |
| Wilting | Day 5 missed | Yellowing leaf edges. Notification: "Your plants need water." |
| Dormant | Day 7 missed | Garden grey and still. Plants sleeping, not dead. |
| Holding | Day 14+ | Cannot deteriorate further. Sapling holds. |

**Revival Quest (triggered after any absence):** Attend 3 classes in 5 days.
**Revival reward:** Full garden restoration + 50 gem "Welcome Back" bonus + 1 Water Drop item.

> ⚠️ **Known gap:** One Revival Quest for all lapse depths is wrong. Tier by lapse:
> - Day 3-7: no quest, garden auto-revives on next class
> - Day 7-30: attend 2 classes in 7 days
> - Day 30+: attend 1 class in 5 days (softer re-entry)

> ⚠️ **Undefined state:** Cancelled/lapsed subscription users are not addressed. Define: on subscription cancellation, garden enters "Frozen" state (not wilting, gems and progress preserved). On re-subscription, garden restores instantly with "Welcome back" event. Frozen garden thumbnail to be used in win-back email campaigns.

---

### 2.6 Social Layer

**Friends' gardens:**
- Add friends via Shvasa username or phone contacts sync
- Full garden view on visit — every plant, every decoration
- Leave 1 daily water drop on a friend's garden (minor growth boost)
- Owner receives notification: "[Friend name] visited your garden and left a water drop"
- Friends tab shows garden thumbnails + current streak per friend

> ⚠️ **Cold-start gap:** At current Shvasa scale, most users will have zero friends on the platform. Friends tab will be empty for majority of users. Fix: Add "Community Gardens" tab from Day 1 — curated public gardens from Shvasa instructors and staff. Functions as social proof and aspiration content before peer density exists.

> ✅ **Approved innovation:** Give each instructor their own public garden reflecting their teaching history. Users who love a specific instructor can visit and feel connection beyond the live class. Instructors gain a reason to promote externally = organic acquisition.

**Group Garden:**
- Groups of 2-6 friends
- Every class by any member contributes water
- All members attending at least once that week = Group Garden blooms
- Any member missing an entire week = one section wilts (visible to all)
- 4 consecutive weeks of group blooming = special Group Seed for each member (exclusive to group participation)

> ⚠️ **Known gap (free-rider problem):** No mechanism to remove an inactive member. No protection for active members against repeated absent member damage. Fix: Add "Carry" mechanic — if majority of members attend that week, garden holds (doesn't bloom but doesn't wilt). Add group owner role with ability to replace members inactive for 3+ consecutive weeks.

**Gifting:**
- Send seeds, water drops, fertilizer to friends from the shop
- Personal note up to 100 characters
- Gift to 7+ day inactive friend triggers special notification: "[Friend] sent your garden something — come see"

**Garden of the Week:**
- One member's garden featured each week in the Community Channel
- Selected by Shvasa team (not user-voted — avoids popularity contest)
- Criteria: uniqueness, rare plants, creative layout
- Reward: 200 gems + "Curator's Choice" badge

---

### 2.7 Spiritual Journal Integration

| Journal Action | Garden Effect |
|---|---|
| Post-class reflection completed | +15 gems, garden watered |
| Pre-class intention written | +10 gems, small bud on active plant for that day |
| 7 consecutive journal entries | Rare wildflower blooms temporarily for 48 hours |
| 30 post-class entries (lifetime) | Sandalwood Bud exclusive seed unlocks |
| On This Day memory surfaces | Garden shows visual echo of plant state one year ago |
| Mood trend turns positive over 2 weeks | New butterfly visitor appears |

**Mood-linked ambient effects:** Positive emotional trend = garden subtly brighter (warmer light, more colour). Not explained to the user — discovered organically.

> ✅ **Approved innovation:** Journal mood data should also feed class recommendations, not just aesthetics. If mood scores are consistently low after morning classes, suggest evening classes. If stress indicators appear before a particular class type, surface gentler alternatives. This is Phase 2 scope.

---

### 2.8 Home Screen Widget

Shows: garden thumbnail in current state + next class time + gem count.

> ✅ **Approved improvement:** Widget must be dynamic, not static:
> - Shows garden in current state (wilting if neglected, blooming if active)
> - Shows daily quest completion status (0/3, 1/3, 3/3)
> - Visual treatment changes based on user state
> Wilting garden on home screen is a more powerful re-engagement trigger than any push notification.

---

### 2.9 Onboarding Flow (Day 1)

1. Signup → goal + experience intake quiz (4 questions)
2. Garden reveal: soil plot fades in, sapling grows from ground. "This is your Spiritual Garden. It grows every time you practice."
3. Widget prompt immediately after reveal: one-tap setup
4. First class recommendation: single personalised recommendation, not a catalogue
5. Pre-class intention prompt 30 minutes before class (+10 gems, bud appears on sapling)
6. Class attendance → sapling grows to Sprout, +50 gems
7. Post-class reflection 5 minutes after class (+15 gems, watering animation)
8. Quest panel introduced after first post-class entry — by doing, not by tutorial
9. Day 1 end state: Sprout. Progress bar shows next milestone (4 more classes = Young Plant)

---

### 2.10 Key Screens

| Screen | Purpose |
|---|---|
| Garden Home | Full garden visual, gem count, streak counter, time-of-day lighting, tap-to-inspect any plant, daily quest status bar, next class shortcut |
| Quest Panel | Daily / Weekly / Side Quests / Completed — tabs, progress indicators, direct deep links to booking or journal |
| Garden Shop | Common / Rare / Exclusive / My Inventory — tabs, wishlist, gifting button on every item |
| Friends' Gardens | Grid of thumbnails, visiting view, Group Garden tab |
| Exclusive Seeds Gallery | Full 12-seed grid, earned in colour, unearned as silhouettes with progress bars, seed detail with cultural context |
| Garden History & Milestones | Chronological timeline, On This Day, stats panel (lifetime classes, gems, streak, journal entries, seeds X/12) |

---

## 3. Design Decisions (Locked)

| Decision | Rationale |
|---|---|
| No inter-user leaderboard | Competition felt too intense was cited as a drop-off reason. Garden is personal only. |
| Plants never die, only wilt | Compassionate re-engagement — "something is waiting for me" not fear of loss |
| Gems never expire | Loss mechanics belong to the garden visual, not to currency |
| Exclusive seeds cannot be purchased at any price | Earned items must retain meaning. Two users who share a rare plant are linked by a shared achievement. |
| Shop introduced at Day 3 (after 3 classes) | Sufficient gem accumulation (~175 gems) to make first purchase feel good, not arbitrary |
| Social features built around connection, not competition | Gifting and watering drops replace leaderboards |
| Quest tutorial triggered by doing, not by a tutorial screen | Users learn the system through the first post-class journal completion, not a modal |
| Gem display hidden during live class | Prevents "attending for gems" behaviour, protects intrinsic motivation |
| Garden of the Week selected by team, not voted | Avoids popularity contest dynamics that favour power users |
| Brahmakamal blooms once annually on user's anniversary date | Mirrors the real flower's once-a-year bloom. Creates a lasting annual check-in behaviour. |

---

## 4. Technical Decisions (Defined)

| Area | Decision |
|---|---|
| Platform | iOS and Android |
| Garden rendering | Full garden visual on home screen — live rendering, not cached screenshots (required for Friends tab thumbnails too) |
| Widget | Home screen widget showing live garden state, quest status, next class time |
| Time-of-day lighting | Garden visual adapts to device local time (morning / afternoon / evening / night) |
| Notifications | Garden state-change notifications ("Your garden misses you", "Your lotus is about to bloom") — not just class reminders |
| Quest reset | **UNRESOLVED — decision required:** midnight IST (as specced) breaks international users. Recommend: midnight in user's local timezone, or rolling 24-hour window from first daily app open. |
| Mood data | Stored from journal entries; used for ambient garden effects (Phase 2: also feeds class recommendations) |
| Anniversary tracking | Required for Brahmakamal annual bloom and "On This Day" feature. Must store user's first class date. |
| Subscription state | Must define "Frozen Garden" state for cancelled/lapsed users (see gap above) |

---

## 5. Build Phases & Priorities

### Phase 1 — MVP (build first)
- Garden Home Screen: sapling + 3 growth stages
- Gem earning from class attendance and journal
- Daily quest system (3 quests/day)
- Basic Common Shop (seeds, water drops, fertilizer)
- Neglect mechanic (wilting at Day 3, dormant at Day 7)
- Tiered Revival Quest ← **fix gap before build**
- Home screen widget (dynamic state) ← **upgrade from spec**
- Post-class journal integration (3 prompts, mood slider)
- Gem inflation sink (high-cost aspiration tier) ← **add before build**
- Cancelled-user Frozen Garden state ← **define before build**
- Quest reset timezone decision ← **resolve before build**

### Phase 2 — Depth
- Full 6 growth stages including Sacred Tree
- Weekly and side quest system
- First 6 exclusive seeds with earn mechanics
- Rare Collection shop tier
- Friends' gardens (visiting + water drop gifting)
- Community Gardens fallback (instructor public gardens) ← **add to address cold-start gap**
- Pre-class intention journal prompt
- 7-day and 30-day streak bonuses
- Themed month event quest integration
- AI-personalised class recommendation from garden home screen ← **approved innovation**
- Streak Shield mechanic (earnable protection against one missed day) ← **approved innovation**
- Mystery Seed slot in Common Shop ← **approved innovation**
- Journal mood data → class recommendation feed ← **approved innovation**

### Phase 3 — Social & Aspiration
- Group Garden with carry mechanic + group owner role ← **fix free-rider gap**
- All 12 exclusive seeds including Brahmakamal
- Brahmakamal sub-milestone badges (3, 6, 9 seeds) ← **fix gap**
- Gifting mechanic (seeds, water drops, fertilizer to friends)
- Garden of the Week community feature
- Exclusive Seeds Gallery with cultural context
- Garden History & Milestones timeline
- On This Day (push notification on anniversary) ← **approved improvement**
- Month-end shareable summary cards
- Seasonal and festival decorations

### Phase 4 — Intelligence
- Time-of-day garden lighting
- Mood-linked ambient garden effects
- AI-personalised quest suggestions based on practice history
- Butterfly/wildlife visitors triggered by emotional journal data
- Brahmakamal annual bloom animation on anniversary date

---

## 6. Monetisation Position

The Spiritual Garden is a retention tool that protects subscription revenue — it has no direct revenue function in the current spec. The gem system is earn-only; there is no gem purchase mechanism.

**This is an explicit design principle, not a gap.** It must be documented to survive engineering and finance review.

If monetisation is ever added to the garden, the constraint is: gem purchase may only unlock cosmetic items. It must never accelerate plant growth stages. The core principle — practice = progress — cannot be violated by payment.

---

## 7. Competitive Context

| App | What Shvasa borrows | What Shvasa improves on |
|---|---|---|
| Finch | Widget mechanic, compassionate re-engagement (no punishing resets), virtual entity as emotional hook | Finch is wellness-companion only; Shvasa ties the mechanic to a real practice (live classes) creating stronger intrinsic motivation |
| Habitica | Group quest mechanic (Group Garden) | Removes combat framing; uses cultivation instead — more aligned with yoga brand |
| Duolingo | Streak mechanics | Adds Streak Shield (earnable protection); avoids punishing streak-break churn |
| Netflix | Personalised recommendations | Applies same logic to class surfacing and quest suggestions, not just content |

**Benchmark to aim for:** Finch's D1/D7 retention = 54%/37%. This is comparable to Duolingo (51%/35%) and significantly above average wellness app benchmarks (~26% D1, ~6-7% D30).

---

## 8. Open Decisions (Require Resolution Before Build)

| # | Decision | Options | Recommended |
|---|---|---|---|
| 1 | Quest reset timezone | Midnight IST vs. local timezone midnight vs. rolling 24hr window | Local timezone midnight |
| 2 | Gem inflation sink | High-cost plot theme tier vs. seed cultivation ongoing cost | High-cost plot theme tier (simpler to build) |
| 3 | Revival Quest tiering | Flat 3-classes/5-days vs. tiered by lapse depth | Tiered (3 tiers defined in Section 2.5) |
| 4 | Frozen Garden state | Define behaviour for cancelled/lapsed subscription users | Freeze at cancellation date, instant restore on re-sub |
| 5 | Group carry mechanic | Current spec (any miss = wilt) vs. majority rule | Majority rule (4/5 = holds) |

---

*Sections 1–8 sourced from spiritual_garden_brief.docx (Author: Priyanka / Pinks, Shvasa Yoga) and the design review session conducted June 2026. Do not introduce features, constraints, or decisions not documented here without flagging them explicitly.*

---
---

## 9. React Prototype — Technical Implementation Context

> This section documents the current web prototype built in React/Vite (June 2026). It is supplementary to the product brief above.

### 9.1 Tech Stack
- **Framework:** React 18 (single-file component architecture — all logic in `src/App.jsx`)
- **Build tool:** Vite
- **Styling:** Tailwind v4 (`@import "tailwindcss"` syntax) + custom CSS overrides in `src/index.css`
- **Routing:** React Router v6 (`useNavigate`, `useLocation`, `<Routes>`, `<Route>`)
- **CSV parsing:** PapaParse (habit library loaded from `/public/Shvasa Habit Tracker - Sheet1.csv`)

---

### 9.2 Design System

#### Garden Colour Palette
| Name        | Hex       | Usage                          |
|-------------|-----------|--------------------------------|
| sky-cream   | `#F1EFCF` | Background bottom / glass nav  |
| light-sage  | `#C2D28E` | Background mid                 |
| sage        | `#A5BE70` | —                              |
| olive       | `#87AC52` | Card backgrounds               |
| dark-olive  | `#678A3A` | Card borders                   |
| teal        | `#467068` | "Blue" / land horizon          |
| dark-teal   | `#2A5C50` | Background top                 |
| forest      | `#164840` | Capsule fills / CTA buttons    |
| deep-forest | `#0A3428` | Strongest fills                |

#### Background Gradient
`linear-gradient(180deg, #2a5c50 0%, #467068 22%, #c2d28e 58%, #f1efcf 100%)`
Applied on `body` with `background-attachment: fixed` — teal sky at top, cream earth at bottom, immersive during scroll.

#### Card Classes (defined in `src/index.css`)
- `.sg-card-blue` — Habits card (`#7eaa5a`)
- `.sg-card-green` — Journal card (`#8ab04a`)
- `.sg-card-coral` — Classes card (`#92ae46`)
- `.sg-card-yellow` — Progress card (`#9cba5c`)
- `.sg-card-primary` — Default / onboarding (`#87ac52`)
- `.sg-card-secondary` — Secondary surfaces (`#91b45a`)

#### Sidebar
- Background: `#FDA4BA` (flamingo pink)
- Text: `#1a3300` (dark forest green — 7.7:1 contrast ratio, WCAG AAA)
- Collapsible: 224px expanded ↔ 64px icon-only
- 4 sections (spacing only, no separators):
  1. Book a class / My classes / Habits / Journal / Bookmarks
  2. My forest / Leaderboard / My herd
  3. My account / Membership / Settings
  4. Log out (pinned to bottom)

#### Glass Nav
`.sg-glass-nav` — `rgba(241,239,207,0.82)` cream with `backdrop-filter: blur(18px)`

#### CTA / Action Buttons
Forest green `#164840` background with cream `#f1efcf` text. The global `.bg-gradient-to-r` override strips gradients and applies this solid colour.

---

### 9.3 App Routes
| Path          | Renders              |
|---------------|----------------------|
| `/`           | Onboarding           |
| `/onboarding` | Onboarding           |
| `/dashboard`  | Dashboard (main)     |
| `/garden`     | My Garden (SVG)      |
| `/progress`   | Progress & Calendar  |
| `/diary`      | Journal Library      |
| `*`           | Redirect to `/`      |

---

### 9.4 Dashboard Layout

#### Top Nav Bar
- **Left:** Search icon (expands to input on click)
- **Centre:** 🌳 My Forest → `/garden` · 🐄 My Herd · 💎 gem wallet count
- **Right:** [Book a Class] button · 🔔 bell · 🅿 profile circle

#### Greeting
Dynamic "Good morning / afternoon / evening, Priyanka 👋" + one-line today summary (habits/classes/journal due).

#### Week Date Filter
Mon–Sun strip with ‹ / › prev/next week navigation. Clicking any day updates all 4 cards and the tab content.

#### 2×2 Card Grid
| Position     | Card           |
|--------------|----------------|
| Top-left     | 🌿 Habits       |
| Top-right    | 🧘 Classes      |
| Bottom-left  | 📓 Journal      |
| Bottom-right | 📊 My Progress  |

The **My Progress** card contains a mini consistency calendar (🌸 = complete day) and quick stats (Habits / Classes / Journals totals).

#### Three Tabs (below the grid)
- **🧑‍🏫 Teachers** — teacher avatar, name, specialty; classes per teacher (time · duration · spots · Book button)
- **🏆 Challenges** — challenge card with emoji, title, duration/reward/participant count, rules list, Join/Joined toggle
- **📚 Library** — 6 categories × 4 videos each (Pranayama, Vinyasa, Hatha, Yin Yoga, Guided Meditation, Sound Healing); "See all →" per category leads to a dedicated library page (TODO)

---

### 9.5 Prototype Gem Scoring
> ⚠️ These are placeholder values for the prototype only. See Section 2.2 for the production earning rates.

| Action             | Prototype Gems |
|--------------------|---------------|
| Habit completed    | 3 💎           |
| Class completed    | 5 💎           |
| Journal entry saved| 1 💎           |

Growth points drive the garden's visual bloom stage (4 prototype phases: Leaves First → Stem Rising → Petal Budding → Full Petals). Production will use the 6 stages defined in Section 2.1.

---

### 9.6 Key State Variables (inside `function App()`)
| Variable                     | Purpose                                      |
|------------------------------|----------------------------------------------|
| `sidebarCollapsed`           | Sidebar width toggle                         |
| `searchExpanded`             | Dashboard search bar open/closed             |
| `searchQuery`                | Current search text                          |
| `activeTab`                  | Dashboard tab: `"teachers"` / `"challenges"` / `"library"` |
| `joinedChallenges`           | Array of joined challenge IDs                |
| `selectedDashboardDate`      | ISO date key for the date filter             |
| `dashboardWeekStart`         | Monday `Date` of the currently shown week    |
| `dailyHabits`                | Array of user habit objects                  |
| `dailyProgressByDate`        | `{ [dateKey]: { habits, classes, journals } }` |
| `dailyHabitCompletionsByDate`| Per-date per-habit completion counts         |
| `gemWallet`                  | Total gems earned                            |
| `journalEntries`             | Array of saved journal strings               |
| `calendarMonth`              | Month shown on the full Progress calendar    |
| `selectedDateKey`            | Date selected on the full Progress calendar  |

---

### 9.7 Module-Level Constants (outside `App`)
- `HABIT_LIBRARY` — full habit catalogue (fallback if CSV not loaded)
- `HABIT_CATEGORIES` — category list
- `SIDEBAR_SECTIONS` — nav item definitions for the sidebar
- `NAV_ICONS` — SVG path strings keyed by icon name
- `TEACHERS` — dummy teacher + class schedule data
- `CHALLENGES` — dummy challenge data
- `LIBRARY` — dummy on-demand video library data
- `getMonday(d)` — returns the Monday of a given week

---

### 9.8 File Structure
```
spiritual-garden-app/
├── public/
│   └── Shvasa Habit Tracker - Sheet1.csv   # habit library (CSV fallback)
├── src/
│   ├── App.jsx          # entire app (components, state, render functions)
│   ├── App.css          # legacy scaffold styles (mostly unused)
│   ├── index.css        # garden design system + Tailwind overrides
│   └── main.jsx         # React DOM entry point
├── index.html
├── vite.config.js
├── package.json
└── SF_PROJECT_CONTEXT.md   # ← this file
```

---

### 9.9 Prototype Gaps vs. Product Brief
| Gap | Brief Reference | Status |
|-----|----------------|--------|
| Gem values differ from spec | Section 2.2 | Placeholder only |
| 4 garden phases vs. 6 in spec | Section 2.1 | Prototype simplification |
| No quest reset timezone logic | Section 2.4, Open Decision #1 | Unbuilt |
| No neglect / wilting mechanic | Section 2.5 | Unbuilt |
| No shop | Section 2.3 | Unbuilt |
| No exclusive seeds system | Section 2.3 Tier 3 | Unbuilt |
| No social / friends layer | Section 2.6 | Unbuilt |
| No mood tracking in journal | Section 2.7 | Unbuilt |
| Library "See all →" | Section 2.10 | TODO — `/library` route |
| Book a Class flow | Section 2.10 | TODO |
| My Herd / social page | Section 2.6 | TODO |
| Persistent storage | — | TODO (localStorage or backend) |
| Mobile responsive sidebar | — | TODO |
