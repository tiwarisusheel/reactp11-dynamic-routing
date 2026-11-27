import { NavLink } from "react-router";


const Navbar = () => {
  
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      
        <div className="text-2xl font-bold text-gray-900">
          MyStore
        </div>

      
        <div className="flex items-center gap-8">
          <NavLink
            to={"/"}
            className="text-gray-700 hover:text-black transition cursor-pointer"
          >
            Home
          </NavLink>

          <NavLink
            to={"/about"}
            className="text-gray-700 hover:text-black transition cursor-pointer"
          >
            About
          </NavLink>

          <NavLink
            to={"/products"}
            className="text-gray-700 hover:text-black transition cursor-pointer"
          >
            Products
          </NavLink>

          <button
            className="px-5 py-2 rounded-lg bg-black text-white hover:bg-gray-800 transition"
          >
            Login
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;