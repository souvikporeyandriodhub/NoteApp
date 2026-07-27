import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-slate-900 border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-blue-400 tracking-wide"
        >
          📝 NoteKeeper
        </Link>

        {/* Navigation */}
        <div className="flex gap-8 text-lg">

          <Link
            to="/"
            className={`transition ${
              location.pathname === "/"
                ? "text-blue-400 font-semibold"
                : "text-gray-300 hover:text-blue-400"
            }`}
          >
            Home
          </Link>

          <Link
            to="/create-notes"
            className={`transition ${
              location.pathname === "/create-notes"
                ? "text-blue-400 font-semibold"
                : "text-gray-300 hover:text-blue-400"
            }`}
          >
            Create Note
          </Link>

        </div>
      </div>
    </nav>
  );
}