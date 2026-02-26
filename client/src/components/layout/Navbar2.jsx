import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Navbar2 = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navLinkStyle = (path) => ({
    color: location.pathname === path ? "#2C4A35" : "#8A8078",
    fontWeight: location.pathname === path ? "500" : "400",
  });

  return (
    <nav
      className="sticky top-0 z-50 px-6 py-4"
      style={{
        backgroundColor: "rgba(247, 243, 238, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #E4DDD5",
      }}
    >
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        <Link
          to="/dashboard"
          className="font-serif text-xl transition-opacity hover:opacity-70"
          style={{ color: "#2C4A35" }}
        >
          MindBridge
        </Link>

        <div className="flex items-center gap-5">
          {/* Nav links */}
          <Link
            to="/insights"
            className="text-sm transition-colors hidden sm:block"
            style={navLinkStyle("/insights")}
            onMouseEnter={(e) => (e.target.style.color = "#2C4A35")}
            onMouseLeave={(e) =>
              (e.target.style.color =
                location.pathname === "/insights" ? "#2C4A35" : "#8A8078")
            }
          >
            Insights
          </Link>

          <Link
            to="/exercises"
            className="text-sm transition-colors hidden sm:block"
            style={navLinkStyle("/exercises")}
            onMouseEnter={(e) => (e.target.style.color = "#2C4A35")}
            onMouseLeave={(e) =>
              (e.target.style.color =
                location.pathname === "/exercises" ? "#2C4A35" : "#8A8078")
            }
          >
            Exercises
          </Link>

          <span
            className="text-sm hidden sm:block"
            style={{ color: "#8A8078" }}
          >
            {user?.name?.split(" ")[0]}
          </span>

          <Link
            to="/journal/new"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{ backgroundColor: "#2C4A35", color: "#FFFFFF" }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#3D5A47")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#2C4A35")}
          >
            + New Entry
          </Link>

          <button
            onClick={handleLogout}
            className="text-sm transition-colors"
            style={{ color: "#B0A8A0" }}
            onMouseEnter={(e) => (e.target.style.color = "#2C4A35")}
            onMouseLeave={(e) => (e.target.style.color = "#B0A8A0")}
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar2;
