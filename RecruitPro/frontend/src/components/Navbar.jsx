import logo from "../assets/logo1.png";
import "./Navbar.css";

import { useNavigate, Link } from "react-router-dom";

function Navbar({ openLogin, openRegister }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="nav">

      {/* LOGO + NAME */}
      <div className="logoContainer">
        <img src={logo} alt="logo" className="logoImg" />
        <h2 className="logoText">RecruitPro</h2>
      </div>

      {/* LINKS */}
      <div className="links">
  <Link to="/">Home</Link>
  <Link to="/jobs">Jobs</Link>
  <Link to="/companies">Companies</Link>
  <Link to="/about">About</Link>
</div>

      {/* BUTTONS */}
      <div className="buttons">
        {user ? (
          <>
            <span className="userName">Hi, {user.name}</span>

            <button className="logoutBtn" onClick={handleLogout}>
              ⎋ Logout
            </button>
          </>
        ) : (
          <>
            <button className="login" onClick={openLogin}>
              Login
            </button>

            <button className="register" onClick={openRegister}>
              Register
            </button>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;