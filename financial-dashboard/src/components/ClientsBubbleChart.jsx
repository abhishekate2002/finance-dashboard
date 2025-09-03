import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip } from 'recharts';

export default function ClientsBubbleChart({ clients }) {
  const bubbleData = [
    { name: 'Online', value: clients.online, color: '#FFA500' },  // Orange
    { name: 'New', value: clients.new, color: '#008000' },        // Green
    { name: 'Active', value: clients.active, color: '#FF0000' },  // Red
    { name: 'Inactive', value: clients.inactive, color: '#FF0000' }, // Red
  ];

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3>Clients</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart>
          <XAxis type="category" dataKey="name" />
          <YAxis type="number" hide />
          <Tooltip />
          {bubbleData.map((entry, index) => (
            <Scatter key={index} data={[entry]} fill={entry.color} fillOpacity={0.6} shape="circle" r={Math.sqrt(entry.value) * 5} />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
      <div className="flex space-x-2 mt-2">
        {bubbleData.map((item) => (
          <div key={item.name} className="flex items-center">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
            <span className="ml-1">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}