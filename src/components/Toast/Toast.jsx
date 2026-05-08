import './Toast.css'

/**
 * ToastContainer — renders all active toast messages.
 *
 * Props:
 *   toasts {Array<{ id, msg, type, icon }>}
 */
export default function ToastContainer({ toasts }) {
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast toast--${t.type}`}
          role="alert"
        >
          <span className="toast__icon">{t.icon}</span>
          <span className="toast__msg">{t.msg}</span>
        </div>
      ))}
    </div>
  )
}
