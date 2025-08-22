import { NavLink } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../App";
import { useContext, useEffect, useState } from "react";
import axios from "axios";

function Navbar() {
  const { isAuth } = useContext<IAuthContext>(AuthContext);
  const [profilePic, setProfilePic] = useState<string | null>(null);

  useEffect(() => {
    if (isAuth) {
      const accessToken = localStorage.getItem("accessToken");
      axios
        .get("http://localhost:3000/users/profile/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
        .then((response) => {
          setProfilePic(response.data.profilePicture);
        });
    }
  }, [isAuth]);

  const logoutHandler = () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/";
  };

  return (
    <nav className="nav-header">
      <div className="nav-container">
        <div className="nav-logo">Quizerr</div>

        <div className="nav-center">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About Us
          </NavLink>
          {isAuth && (
            <>
              <NavLink to="/profile" className="nav-link">
                Profile
              </NavLink>
              <NavLink to="/questionset/list" className="nav-link">
                Question Set
              </NavLink>
            </>
          )}
        </div>

        <div className="nav-right">
          {isAuth ? (
            <div className="user-section">
              {profilePic && (
                <img
                  src={`http://localhost:3000/${profilePic}`}
                  alt="Profile"
                  className="profile-pic"
                />
              )}
              <button onClick={logoutHandler} className="logout-button">
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-center">
              <NavLink to="/register" className="nav-link">
                Register
              </NavLink>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
