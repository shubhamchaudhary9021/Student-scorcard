import { useState } from 'react'
import { getGrade, getBarGradient } from '../../utils/helpers'
import './StudentRow.css'

const MEDALS = ['🥇', '🥈', '🥉']

/**
 * StudentRow — renders a single student record inside the table.
 *
 * Props:
 *   student      {{ id, name, score }}
 *   rank         {number}    — 1-based sorted position
 *   onScoreChange(id, value) — callback to update score
 *   onDelete(id)             — callback to remove student
 *   onNameChange(id, name)   — callback to rename student
 */
export default function StudentRow({
  student,
  rank,
  onScoreChange,
  onDelete,
  onNameChange,
}) {
  const { id, name, score } = student
  const isPassing = score >= 40
  const isTopper  = score > 80
  const grade     = getGrade(score)

  /* ── Inline name editing ────────────────────────────────── */
  const [editingName, setEditingName] = useState(false)
  const [draftName,   setDraftName]   = useState(name)

  const commitName = () => {
    setEditingName(false)
    const trimmed = draftName.trim()
    if (trimmed && trimmed !== name) onNameChange(id, trimmed)
    else setDraftName(name)
  }

  const handleNameKeyDown = (e) => {
    if (e.key === 'Enter')  commitName()
    if (e.key === 'Escape') { setDraftName(name); setEditingName(false) }
  }

  /* ── Score change ───────────────────────────────────────── */
  const handleScoreChange = (e) => {
    onScoreChange(id, Number(e.target.value))
  }

  /* ── Score bar width clamped 0–100 ─────────────────────── */
  const barWidth = `${Math.min(100, Math.max(0, score))}%`

  return (
    <tr className={`student-row${isTopper ? ' student-row--topper' : ''}`}>

      {/* Rank */}
      <td className="student-row__td student-row__td--rank">
        <span className={`rank ${rank <= 3 ? 'rank--medal' : 'rank--number'}`}>
          {rank <= 3 ? MEDALS[rank - 1] : `#${rank}`}
        </span>
      </td>

      {/* Name (double-click to edit) */}
      <td className="student-row__td">
        <div className="name-cell">
          {isTopper && (
            <span className="name-cell__crown" aria-label="Topper">🏆</span>
          )}

          {editingName ? (
            <input
              className="name-cell__input"
              autoFocus
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onBlur={commitName}
              onKeyDown={handleNameKeyDown}
              aria-label="Edit student name"
            />
          ) : (
            <span
              className={`name-cell__text${isTopper ? ' name-cell__text--topper' : ''}`}
              onDoubleClick={() => { setDraftName(name); setEditingName(true) }}
              title="Double-click to rename"
            >
              {name}
            </span>
          )}
        </div>
      </td>

      {/* Score + progress bar */}
      <td className="student-row__td">
        <div className="score-cell">
          <input
            className="score-cell__input"
            type="number"
            min="0"
            max="100"
            value={score}
            onChange={handleScoreChange}
            aria-label={`Score for ${name}`}
          />
          <div className="score-cell__bar-track">
            <div
              className="score-cell__bar-fill"
              style={{
                width: barWidth,
                background: getBarGradient(score),
              }}
            />
          </div>
        </div>
      </td>

      {/* Grade badge */}
      <td className="student-row__td">
        <span
          className="grade-badge"
          style={{
            color:            grade.color,
            borderColor:      grade.color + '55',
            backgroundColor:  grade.color + '15',
          }}
        >
          {grade.label}
        </span>
      </td>

      {/* Pass / Fail status badge */}
      <td className="student-row__td">
        <span className={`status-badge ${isPassing ? 'status-badge--pass' : 'status-badge--fail'}`}>
          <span className="status-badge__dot" aria-hidden="true">●</span>
          {isPassing ? 'PASS' : 'FAIL'}
        </span>
      </td>

      {/* Delete button */}
      <td className="student-row__td">
        <button
          className="delete-btn"
          onClick={() => onDelete(id)}
          aria-label={`Remove ${name}`}
          title="Remove student"
        >
          ✕
        </button>
      </td>
    </tr>
  )
}
