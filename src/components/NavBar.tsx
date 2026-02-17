import { Link, NavLink } from "react-router-dom";

type NavBarPropes = {
  theme: "light" | "dark";
  toggleTheme: () => void;
}
function NavBar({ theme, toggleTheme }: NavBarPropes) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top shadow">

      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold text-white" to="/">
          My React App
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto gap-2 ">

            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link text-white ${isActive ? "active fw-semibold" : ""}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/tasks"
              className={({ isActive }) =>
                `nav-link text-white${isActive ? "active fw-semibold text-white" : ""}`
              }
            >
              My Tasks
            </NavLink>

            <NavLink
              to="/news"
              className={({ isActive }) =>
                `nav-link text-white${isActive ? "active fw-semibold text-white" : ""}`
              }
            >
              News
            </NavLink>
            <button
              className="btn btn-sm text-white"
              onClick={toggleTheme}
            >
              {theme === "dark" ? "🌙 Dark Mode" : "☀ Light Mode"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
