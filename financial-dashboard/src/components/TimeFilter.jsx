export default function TimeFilter() {
  return (
    <div className="flex space-x-2 mb-4">
      <button className="bg-gray-200 p-2 rounded hover:bg-gray-300">3 Days</button>
      <button className="bg-gray-200 p-2 rounded hover:bg-gray-300">7 Days</button>
      <button className="bg-gray-200 p-2 rounded hover:bg-gray-300">10 Days</button>
      <button className="bg-gray-200 p-2 rounded hover:bg-gray-300">30 Days</button>
    </div>
  );
}