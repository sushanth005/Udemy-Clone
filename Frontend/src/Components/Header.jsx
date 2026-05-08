import React, { useEffect, useState, useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom"; // ✅ Added Link here
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import axios from "axios";
import { CartContext } from "./CartContext";

function Header() {
  const [user, setUser] = useState(null);
  const [showExplore, setShowExplore] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/auth/me", { withCredentials: true })
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
    setUser(null);
    window.location.href = "/";
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${query}`);
    }
  };

  const categories = [
    "Development","Business","Finance & Accounting","IT & Software","Office Productivity",
    "Personal Development","Design","Marketing","Lifestyle","Photography & Video",
    "Health & Fitness","Music","Teaching & Academics",
  ];

  return (
    <div className="bg-white flex shadow-2xl justify-between p-3 relative">
      {/* Logo */}
      <NavLink to="/">
        <img
          src="https://th.bing.com/th/id/OIP.5Jeqb4Si0-h8ejVzPZ1EwQHaD4?w=332&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
          alt="Udemy"
          width={91}
          height={34}
        />
      </NavLink>

      {/* Explore dropdown */}
      <div className="relative flex items-center">
        <button className="m-2 align-middle" onClick={() => setShowExplore(!showExplore)}>
          Explore
        </button>
        {showExplore && (
          <div className="absolute left-0 top-full mt-1 w-56 bg-white border rounded shadow-lg z-50">
            <ul className="flex flex-col">
              {categories.map((cat) => (
                <li
                  key={cat}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setShowExplore(false);
                    navigate(`/courses/${cat}`);
                  }}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Latest courses */}
      <button className="m-2" onClick={() => navigate("/latest")}>Latest Courses</button>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4 relative p-1.5">
        <button
          type="submit"
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-purple-600"
        >
          <MagnifyingGlassIcon className="h-5 w-5" />
        </button>
        <input
          type="text"
          placeholder="Search for anything"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border rounded-full pl-10 pr-20 py-2 text-sm focus:outline-none bg-gray-50"
        />
      </form>

      {/* Upload for mentors OR Cart for students */}
      {user?.role === "MENTOR" ? (
        <NavLink to="/upload" className="m-2 flex items-center text-sm font-medium hover:text-purple-600">
          Upload
        </NavLink>
      ) : (
        <button className="m-2 relative" onClick={() => navigate("/cart")}>
          Cart
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cartItems.length}
            </span>
          )}
        </button>
      )}

      {/* Auth links */}
      {!user && (
        <>
          <NavLink to="/login" className="m-2 text-sm font-medium hover:text-purple-600 p-1.5">
            Login
          </NavLink>
          <NavLink to="/signup" className="m-2 bg-purple-600 text-white px-4 py-1 rounded">
            Sign up
          </NavLink>
        </>
      )}

      {/* Logout */}
      {user && <button onClick={handleLogout} className="m-2">Logout</button>}

      {/* Profile avatar */}
      {user && (
        <Link to={user.role === "MENTOR" ? "/profile/mentor" : "/profile/student"}>
          {user.profileImageUrl ? (
            <img
              src={user.profileImageUrl}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-300"></div>
          )}
        </Link>
      )}
    </div>
  );
}

export default Header;
