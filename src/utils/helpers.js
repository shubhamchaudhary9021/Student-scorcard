/**
 * Returns grade label and colour for a given score.
 * @param {number} score
 * @returns {{ label: string, color: string }}
 */
export function getGrade(score) {
  if (score >= 90) return { label: 'A+', color: '#f59e0b' }
  if (score >= 80) return { label: 'A',  color: '#a78bfa' }
  if (score >= 70) return { label: 'B',  color: '#818cf8' }
  if (score >= 60) return { label: 'C',  color: '#38bdf8' }
  if (score >= 40) return { label: 'D',  color: '#fbbf24' }
  return               { label: 'F',  color: '#f87171' }
}

/**
 * Returns a CSS linear-gradient string for the score progress bar.
 * @param {number} score
 * @returns {string}
 */
export function getBarGradient(score) {
  if (score >= 80) return 'linear-gradient(90deg, #a78bfa, #f59e0b)'
  if (score >= 40) return 'linear-gradient(90deg, #fbbf24, #a78bfa)'
  return                  'linear-gradient(90deg, #f87171, #fbbf24)'
}

/**
 * Clamps a number between min and max.
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}
