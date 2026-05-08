import './GradeLegend.css'

const GRADES = [
  { label: 'A+', range: '90–100', color: '#f59e0b' },
  { label: 'A',  range: '80–89',  color: '#a78bfa' },
  { label: 'B',  range: '70–79',  color: '#818cf8' },
  { label: 'C',  range: '60–69',  color: '#38bdf8' },
  { label: 'D',  range: '40–59',  color: '#fbbf24' },
  { label: 'F',  range: '0–39',   color: '#f87171' },
]

/**
 * GradeLegend — static reference card showing grade boundaries.
 */
export default function GradeLegend() {
  return (
    <div className="grade-legend">
      <div className="grade-legend__title">Grade Scale</div>
      <div className="grade-legend__grid">
        {GRADES.map((g) => (
          <div
            key={g.label}
            className="grade-legend__item"
            style={{ borderColor: g.color + '44' }}
          >
            <span className="grade-legend__label" style={{ color: g.color }}>
              {g.label}
            </span>
            <span className="grade-legend__range">{g.range}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
