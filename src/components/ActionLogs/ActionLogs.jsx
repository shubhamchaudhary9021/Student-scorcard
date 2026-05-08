import "./ActionLogs.css";

const ActionLogs = ({ logs }) => {
  return (
    <div className="logs">
      <h3>Activity Logs</h3>

      {logs.length === 0 ? (
        <p>No activity</p>
      ) : (
        logs.map((log, i) => <p key={i}>{log}</p>)
      )}
    </div>
  );
};

export default ActionLogs;