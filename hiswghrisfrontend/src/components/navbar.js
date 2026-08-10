import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // <-- important
import hiswgCss from "../css/hiswg.module.css";
import HISwgImage from "../Image/hiswg.jpg";

function Navbar() {
  const [role, setRole] = useState("");

  useEffect(() => {
    const userRole = localStorage.getItem("role");
    if (userRole) setRole(userRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <nav className={hiswgCss.navContainer}>
      <img src={HISwgImage} alt="HISWG" className={hiswgCss.ImageNav} />

      <Link to="/home" className={hiswgCss.navItems}>
        Home
      </Link>
      <Link to="/about" className={hiswgCss.navItems}>
        About HISWG
      </Link>
      <Link to="/hiswgmembers" className={hiswgCss.navItems}>
        HISWG members
      </Link>
      {/* <Link to="/dashboard" className={hiswgCss.navItems}>
        Dashboard
      </Link> */}

      <div className={hiswgCss.navRight}>
        {role && (
          <span className={hiswgCss.userRole}>
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </span>
        )}
        <button onClick={handleLogout} className={hiswgCss.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
