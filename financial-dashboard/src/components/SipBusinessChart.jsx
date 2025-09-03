import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export default function SipBusinessChart({ sipBusiness }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3>SIP Business Chart</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={sipBusiness}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="barValue" fill="#0000FF" />  // Blue
          <Line type="monotone" dataKey="lineValue" stroke="#FF69B4" />  // Pink
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}