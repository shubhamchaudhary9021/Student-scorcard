import StudentRow from '../StudentRow/StudentRow'
import './StudentTable.css'

const TABLE_HEADERS = ['Rank', 'Name', 'Score / Progress', 'Grade', 'Status', 'Remove']

/**
 * StudentTable — wraps the table header controls and renders StudentRow for each student.
 *
 * Props:
 *   students       {Array}    — filtered + sorted list
 *   onScoreChange  {Function}
 *   onDelete       {Function}
 *   onNameChange   {Function}
 *   sortDesc       {boolean}
 *   onToggleSort   {Function}
 */
export default function StudentTable({
  students,
  onScoreChange,
  onDelete,
  onNameChange,
  sortDesc,
  onToggleSort,
}) {
  return (
    <div className="table-wrapper">

      {/* ── Bar above the table ───────────────────────────────── */}
      <div className="table-toolbar">
        <span className="table-toolbar__title">⚡ Student Records</span>
        <div className="table-toolbar__actions">
          <span className="table-toolbar__hint">✏️ Double-click name to rename</span>
          <button
            className="sort-btn"
            onClick={onToggleSort}
            aria-label="Toggle sort order"
          >
            {sortDesc ? '▼ High → Low' : '▲ Low → High'}
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="table-empty">No students found 🔍</div>
      ) : (
        <div className="table-scroll">
          <table className="student-table">
            <thead>
              <tr>
                {TABLE_HEADERS.map((h) => (
                  <th key={h} className="student-table__th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  rank={index + 1}
                  onScoreChange={onScoreChange}
                  onDelete={onDelete}
                  onNameChange={onNameChange}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
