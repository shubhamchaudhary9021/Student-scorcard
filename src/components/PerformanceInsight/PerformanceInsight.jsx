import "./PerformanceInsight.css";

const PerformanceInsight = ({ insight }) => {
  return (
    <div className="insight-card">
      <h3 className="insight-title">📊 Performance Insight</h3>
      <p className="insight-text">{insight}</p>
    </div>
  );
};

export default PerformanceInsight;