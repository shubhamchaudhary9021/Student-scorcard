# ⚡ Student Scoreboard — React + Vite

A modern, neon-themed student performance dashboard built with React (Vite).

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
student-scoreboard/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx                  ← React entry point
    ├── App.jsx                   ← Root component (all state lives here)
    ├── App.css                   ← Layout-level styles
    ├── index.css                 ← Global reset, CSS variables, animations
    │
    ├── data/
    │   └── students.js           ← Seed student data
    │
    ├── utils/
    │   └── helpers.js            ← getGrade(), getBarGradient(), clamp()
    │
    ├── hooks/
    │   └── useToast.js           ← Toast notification hook
    │
    └── components/
        ├── Header/
        │   ├── Header.jsx        ← App title + pass-rate badge
        │   └── Header.css
        │
        ├── StatCard/
        │   ├── StatCard.jsx      ← Single statistics card
        │   └── StatCard.css
        │
        ├── StudentTable/
        │   ├── StudentTable.jsx  ← Table wrapper + toolbar (sort button)
        │   └── StudentTable.css
        │
        ├── StudentRow/
        │   ├── StudentRow.jsx    ← One table row per student
        │   └── StudentRow.css
        │
        ├── AddStudentForm/
        │   ├── AddStudentForm.jsx ← Enrol new student form
        │   └── AddStudentForm.css
        │
        ├── GradeLegend/
        │   ├── GradeLegend.jsx   ← Grade scale reference card
        │   └── GradeLegend.css
        │
        └── Toast/
            ├── Toast.jsx         ← Slide-in toast notifications
            └── Toast.css
```

---

## ✅ Core Features

| Feature | Details |
|---|---|
| Student table | Name · Score · Status (Pass/Fail) |
| Live score editing | Input per row, instant UI update |
| Add students | Form clears after submit |
| Pass/Fail logic | Pass ≥ 40, Fail < 40 |
| Coloured badges | ● PASS (green) / ● FAIL (red) |

## 🚀 Bonus Features

| Feature | Details |
|---|---|
| 🔍 Search | Filter by name, live |
| ❌ Delete | Remove any student |
| 📊 Sort | Toggle high→low / low→high |
| 🏆 Topper | Score > 80 → gold glow + crown |
| ⚠️ Validation | Toast errors for bad input |
| 📈 Stats panel | Total · Passed · Failed · Average · Top Score |
| 🎓 Grade column | A+ / A / B / C / D / F auto-calculated |
| 📊 Progress bar | Animated bar per row (colour-coded) |
| ✏️ Rename | Double-click any name to edit inline |
| 🔔 Toasts | Non-blocking slide-in notifications |
| 🥇 Rank medals | 🥇🥈🥉 for top 3, #N for the rest |

---

## 🎨 Design

- **Colour palette** — deep violet `#a78bfa`, amber `#fbbf24`, emerald `#34d399`, rose `#f87171`
- **Background** — dark indigo `#0d0a1a` with a subtle purple grid and ambient blobs
- **Typography** — Inter (Google Fonts)
- **Animations** — `fadeIn`, `slideInRight` via pure CSS `@keyframes`
- **Responsive** — collapses gracefully on mobile (≤ 580 px)
