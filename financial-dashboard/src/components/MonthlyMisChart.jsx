import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function MonthlyMisChart({ monthlyMis }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3>Monthly MIS</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={monthlyMis}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="line1" stroke="#00FF00" />  // Green
          <Line type="monotone" dataKey="line2" stroke="#FF0000" />  // Red
          <Line type="monotone" dataKey="line3" stroke="#0000FF" />  // Blue
          <Line type="monotone" dataKey="line4" stroke="#FFA500" />  // Orange
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}