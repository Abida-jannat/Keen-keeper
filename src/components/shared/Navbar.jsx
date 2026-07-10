import { Link, NavLink } from "react-router-dom";
import { Home, Clock3, ChartNoAxesColumn } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className=" mr-8 ml-8 h-16 px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold "
        >
          <span className="text-gray-900">Keen</span>
          <span className="text-green-900">Keeper</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 px-5 py-2 rounded-md font-medium transition-all duration-200 ${
                isActive
                  ? "bg-green-900 text-white shadow"
                  : "text-gray-500 hover:text-green-900"
              }`
            }
          >
            <Home size={18} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/timeline"
            className={({ isActive }) =>
              `flex items-center gap-2 px-5 py-2 rounded-md font-medium transition-all duration-200 ${
                isActive
                  ? "bg-green-900 text-white shadow"
                  : "text-gray-500 hover:text-green-900"
              }`
            }
          >
            <Clock3 size={18} />
            <span>Timeline</span>
          </NavLink>

          <NavLink
            to="/stats"
            className={({ isActive }) =>
              `flex items-center gap-2 px-5 py-2 rounded-md font-medium transition-all duration-200 ${
                isActive
                  ? "bg-green-900 text-white shadow"
                  : "text-gray-500 hover:text-green-900"
              }`
            }
          >
            <ChartNoAxesColumn size={18} />
            <span>Stats</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;