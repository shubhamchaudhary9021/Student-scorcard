import { useState, useMemo } from 'react'
import ActionLogs from './components/ActionLogs/ActionLogs'
import ScoreChart from './components/Charts/ScoreChart'
import PerformanceInsight from './components/PerformanceInsight/PerformanceInsight'
import { getInsight } from './utils/Insights'

import initialStudents     from './data/students'
import { getGrade }        from './utils/helpers'
import useToast            from './hooks/useToast'

import Header              from './components/Header/Header'
import StatCard            from './components/StatCard/StatCard'
import StudentTable        from './components/StudentTable/StudentTable'
import AddStudentForm      from './components/AddStudentForm/AddStudentForm'
import GradeLegend         from './components/GradeLegend/GradeLegend'
import ToastContainer      from './components/Toast/Toast'

import './App.css'

let nextIdCounter = 100  // simple incrementing id seed

export default function App() {
  /* ── Core state ───────────────────────────────────────────── */
  const [students, setStudents] = useState(initialStudents)
  const [search,   setSearch]   = useState('')
  const [sortDesc, setSortDesc] = useState(true)
  const [logs, setLogs]       = useState([])
  const addLog = (msg) => { 
    const time = new Date().toLocaleTimeString()
    setLogs((prev) => [`${time}: ${msg}`, ...prev])
  }

  const { toasts, push } = useToast()

  /* ── Handlers ─────────────────────────────────────────────── */
  const handleScoreChange = (id, value) => {
    if (isNaN(value) || value < 0 || value > 100) {
      push('Score must be between 0 and 100.', 'error', '⚠️')
      return
    }
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: value } : s))
    )
  }

  const handleNameChange = (id, newName) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, name: newName } : s))
    )
    push('Name updated successfully.', 'success', '✏️')
  }

  const handleDelete = (id) => {
    const student = students.find((s) => s.id === id)
    setStudents((prev) => prev.filter((s) => s.id !== id))
    push(`${student?.name} has been removed.`, 'info', '🗑️')
  }

  const handleAdd = (name, score) => {
    const id = ++nextIdCounter
    setStudents((prev) => [...prev, { id, name, score }])
    push(
      `${name} enrolled! Grade: ${getGrade(score).label}`,
      'success',
      '🎉'
    )
  }

  /* ── Derived / memoised data ──────────────────────────────── */
  const filteredStudents = useMemo(() => {
    const lower = search.toLowerCase()
    const list  = students.filter((s) =>
      s.name.toLowerCase().includes(lower)
    )
    return [...list].sort((a, b) =>
      sortDesc ? b.score - a.score : a.score - b.score
    )
  }, [students, search, sortDesc])

  const total   = students.length
  const passed  = students.filter((s) => s.score >= 40).length
  const failed  = total - passed
  const avg     = total
    ? Math.round(students.reduce((acc, s) => acc + s.score, 0) / total)
    : 0
  const highest = total ? Math.max(...students.map((s) => s.score)) : 0
  const passRate = total ? Math.round((passed / total) * 100) : 0

  /* ── Render ───────────────────────────────────────────────── */
  return (
    <>
      {/* Ambient background decorations */}
      <div className="app__grid-bg"   aria-hidden="true" />
      <div className="app__blob app__blob--1" aria-hidden="true" />
      <div className="app__blob app__blob--2" aria-hidden="true" />

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} />

      <div className="app__container">

        {/* ── Header ─────────────────────────────────────────── */}
        <Header total={total} passed={passed} />

        {/* ── Statistics cards ───────────────────────────────── */}
        <div className="app__stats-row">
          <StatCard
            label="Total Students"
            value={total}
            accent="#a78bfa"
          />
          <StatCard
            label="Passed"
            value={passed}
            accent="#34d399"
            sub={`${passRate}% pass rate`}
          />
          <StatCard
            label="Failed"
            value={failed}
            accent="#f87171"
          />
          <StatCard
            label="Average Score"
            value={`${avg}%`}
            accent="#fbbf24"
            sub={getGrade(avg).label}
          />
          <StatCard
            label="Top Score"
            value={highest}
            accent="#f59e0b"
            sub={highest > 0 ? getGrade(highest).label : '—'}
          />
        </div>
        {/* ── Performance insight ─────────────────────────────── */}
        <PerformanceInsight insight={getInsight(avg)} />

        <ScoreChart students={filteredStudents} />

        {/* ── Search bar ─────────────────────────────────────── */}
        <div className="app__search-wrapper">
          <span className="app__search-icon" aria-hidden="true">🔍</span>
          <input
            className="app__search-input"
            type="text"
            placeholder="Search students by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search students"
          />
          {search && (
            <button
              className="app__search-clear"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Student table ──────────────────────────────────── */}
        <StudentTable
          students={filteredStudents}
          onScoreChange={handleScoreChange}
          onDelete={handleDelete}
          onNameChange={handleNameChange}
          sortDesc={sortDesc}
          onToggleSort={() => setSortDesc((v) => !v)}
        />

        {/* ── Bottom row: form + grade legend ────────────────── */}
        <div className="app__bottom-row">
          <AddStudentForm onAdd={handleAdd} push={push} />
          <GradeLegend />
        </div>

        <ActionLogs logs={logs} />

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer className="app__footer">
          <span className="app__footer-dot app__footer-dot--pass">●</span> Pass ≥ 40
          &nbsp;|&nbsp;
          <span className="app__footer-dot app__footer-dot--fail">●</span> Fail &lt; 40
          &nbsp;|&nbsp;
          🏆 Topper &gt; 80
          &nbsp;|&nbsp;
          ✏️ Double-click name to rename
        </footer>
      </div>
    </>
  )
}