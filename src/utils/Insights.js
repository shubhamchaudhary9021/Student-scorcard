export const getInsight = (avg) => {
  if (avg < 40) return "⚠️ Critical Performance";
  if (avg < 60) return "📉 Needs Improvement";
  if (avg < 80) return "👍 Good Progress";
  return "🔥 Excellent Performance";
};