import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = "hover:text-gray-900 transition text-sm font-medium";
  const activeClass = "text-gray-900";

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-blue-300 rounded-md" />
          </div>
          <span className="font-semibold text-gray-900">Reisen</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-gray-600">
          <NavLink
            to="/explore"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Explore
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Blog
          </NavLink>
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <Link
            to="/login"
            className="px-4 py-1.5 rounded-md border border-blue-500 text-blue-600 bg-white hover:bg-blue-50"
          >
            Log In
          </Link>
          <Link
            to="/signup"
            className="px-4 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
