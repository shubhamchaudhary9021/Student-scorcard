import './Header.css'

/**
 * Header component — displays the dashboard title and a live pass-rate badge.
 *
 * Props:
 *   total  {number}  — total number of students
 *   passed {number}  — number of students who have passed
 */
export default function Header({ total, passed }) {
  return (
    <header className="header">
      <div className="header__logo">
        <span className="header__icon" aria-hidden="true">◈</span>
        <div>
          <h1 className="header__title">SCOREBOARD</h1>
          <p className="header__sub">Student Performance Dashboard</p>
        </div>
      </div>

      <div className="header__badge">
        <span className="header__badge-dot" aria-hidden="true">◉</span>
        {passed}&nbsp;/&nbsp;{total}&nbsp;Passing
      </div>
    </header>
  )
}
