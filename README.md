# 🌳 GroveTracker

> **Build habits. Grow your forest.**  
> Every streak milestone makes your tree grow — different habits, different trees.

---

## 🎯 Problem Statement

**Who is the user?**  
Students and young professionals who want to build consistent daily habits.

**What problem are we solving?**  
Most habit trackers are cold and data-heavy. People lose motivation quickly because there's no visual reward. GroveTracker makes habit-building *visual and satisfying* — every check-in grows a unique tree. Watching your oak, pine, cherry blossom, bonsai, or cactus grow from a seed to an ancient tree is the reward itself.

**Why does it matter?**  
Habit formation requires positive reinforcement. A growing living tree is far more engaging than a number counter.

---

## ✨ Features

- 🌱 **5 Habit Types** — Gym, Study, Reading, Meditation, Low Screen Time
- 🌳 **5 Unique SVG Trees** — Oak, Pine, Cherry Blossom, Bonsai, Cactus
- 🏆 **6 Growth Stages** — Seed → Sprout → Sapling → Young → Grown → Ancient
- 📅 **Daily Check-ins** — One per day, resets midnight
- 📊 **14-Day History Grid** — See your consistency at a glance
- 📝 **Notes per habit** — Auto-saved
- 🔥 **Streak milestones** — Visual progress bar to next milestone
- 🔐 **Auth system** — Simulated login/signup via `localStorage`
- 📱 **Responsive** — Works on mobile and desktop

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 (Vite) |
| Routing | React Router v6 |
| State | Context API |
| Storage | localStorage |
| Styling | Vanilla CSS (dark theme) |
| Trees | Hand-coded SVG |

---

## ⚛️ React Concepts Used

| Concept | Where |
|---------|-------|
| Functional Components | All components |
| useState | Auth form, notes, modal, pulse |
| useEffect | localStorage sync, debounced notes save |
| useCallback | checkIn, login, logout handlers |
| useMemo | totalStreak, topHabit |
| useRef | Input focus, debounce timer |
| Context API | HabitContext (global state) |
| React Router | /, /dashboard, /habit/:id |
| Protected Routes | ProtectedRoute component |
| Conditional Rendering | Auth form, checked state, stages |
| Lists & Keys | Habit grid, history dots, milestones |
| Lifting State Up | All state lives in HabitContext |
| Controlled Components | Auth form, notes textarea |
| Lazy Loading | React.lazy + Suspense on all pages |

---

## 🚀 Setup

```bash
git clone <repo-url>
cd END_TERM
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Folder Structure

```
src/
├── context/
│   └── HabitContext.jsx     # Global state (auth + habits)
├── components/
│   └── Trees.jsx            # SVG tree components + growth logic
├── pages/
│   ├── AuthPage.jsx         # Login / Signup
│   ├── Dashboard.jsx        # Habit card grid
│   └── HabitDetail.jsx      # Tree, streaks, notes, history
├── App.jsx                  # Routes + Suspense
├── main.jsx                 # Entry point
└── index.css                # Full design system
```

---

## 🌐 Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
npm run build
# deploy dist/ folder to Vercel / Netlify
```
