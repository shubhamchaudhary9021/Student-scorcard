import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

import "./ScoreChart.css";

const ScoreChart = ({ students }) => {
  return (
    <div className="chart-container">
      <h3 className="chart-title">📊 Score Chart</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={students}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="score" radius={[6, 6, 0, 0]}>
            {students.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.score > 80 ? "#fbbf24" : "#8b5cf6"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreChart;