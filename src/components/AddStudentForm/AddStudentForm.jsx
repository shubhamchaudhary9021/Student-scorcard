import { useState } from 'react'
import './AddStudentForm.css'

/**
 * AddStudentForm — form to enrol a new student.
 *
 * Props:
 *   onAdd(name, score) — called with validated name + score
 *                        validation errors are surfaced via the passed push() fn
 *   push(msg, type, icon) — toast push function from App
 */
export default function AddStudentForm({ onAdd, push }) {
  const [name,  setName]  = useState('')
  const [score, setScore] = useState('')

  const handleSubmit = () => {
    const trimmedName = name.trim()
    if (!trimmedName) {
      push('Please enter a student name.', 'error', '⚠️')
      return
    }

    const numScore = Number(score)
    if (score === '' || isNaN(numScore) || numScore < 0 || numScore > 100) {
      push('Score must be a number between 0 and 100.', 'error', '⚠️')
      return
    }

    onAdd(trimmedName, numScore)
    setName('')
    setScore('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="add-form">
      <div className="add-form__title">➕ Enrol New Student</div>

      <div className="add-form__row">
        <input
          className="add-form__input"
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Student name"
        />

        <input
          className="add-form__input add-form__input--score"
          type="number"
          placeholder="Score 0–100"
          value={score}
          min="0"
          max="100"
          onChange={(e) => setScore(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Student score"
        />

        <button className="add-form__btn" onClick={handleSubmit}>
          Enrol →
        </button>
      </div>
    </div>
  )
}
