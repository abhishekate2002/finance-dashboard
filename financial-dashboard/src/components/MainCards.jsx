export default function MainCards({ aum, sip }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold">Current AUM {aum.value} {aum.unit}</h2>
        <p className="text-green-500">+{aum.change}% MoM</p>
        <button className="text-blue-500 mt-2">View Report</button>
        <button className="text-green-500 mt-1">View Trend</button>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold">Current SIP {sip.value} {sip.unit}</h2>
        <p className="text-green-500">+{sip.change}% MoM</p>
        <button className="text-blue-500 mt-2">View Report</button>
        <button className="text-green-500 mt-1">View Trend</button>
      </div>
    </div>
  );
}