export default function NavBar() {
  return (
    <nav className="bg-red-600 text-white p-2">
      <div className="container mx-auto flex justify-between items-center">
        <div className="font-bold">Wealth Elite</div>
        <div className="hidden md:flex space-x-4">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">CRM</a>
          <a href="#" className="hover:underline">Utilities</a>
          <a href="#" className="hover:underline">Insurance</a>
          <a href="#" className="hover:underline">Assets</a>
          <a href="#" className="hover:underline">Mutual</a>
          <a href="#" className="hover:underline">Research</a>
          <a href="#" className="hover:underline">Transact Online</a>
          <a href="#" className="hover:underline">Goal GPS</a>
          <a href="#" className="hover:underline">Financial Planning</a>
          <a href="#" className="hover:underline">Wealth Report</a>
          <a href="#" className="hover:underline">Other</a>
        </div>
        <div className="flex space-x-2">
          {/* Icons: search, bell, etc. Use SVG or icons library, omitted for brevity */}
          <button>Logout</button>
        </div>
      </div>
    </nav>
  );
}