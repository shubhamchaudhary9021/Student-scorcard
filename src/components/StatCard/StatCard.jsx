import './StatCard.css'

/**
 * StatCard — displays a single statistic with a glowing accent colour.
 *
 * Props:
 *   label  {string}  — card label (e.g. "Total Students")
 *   value  {string|number}  — main value to display
 *   accent {string}  — CSS colour string for glow / value
 *   sub    {string=} — optional small subtitle line
 */
export default function StatCard({ label, value, accent, sub }) {
  return (
    <div
      className="stat-card"
      style={{ borderColor: accent + '44' }}
    >
      <div className="stat-card__value" style={{ color: accent }}>
        {value}
      </div>
      <div className="stat-card__label">{label}</div>
      {sub && (
        <div className="stat-card__sub" style={{ color: accent }}>
          {sub}
        </div>
      )}
      {/* ambient glow blob */}
      <div
        className="stat-card__glow"
        style={{ background: accent }}
        aria-hidden="true"
      />
    </div>
  )
}
