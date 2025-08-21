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
      <div className="nav-logo">Quizerr</div>
      <NavLink to="/" className="nav-link">
        Home
      </NavLink>
      <NavLink to="/about" className="nav-link">
        About Us
      </NavLink>
      {isAuth ? (
        <>
          <NavLink to="/profile" className="nav-link">
            Profile
          </NavLink>
          <NavLink to="/questionset/list" className="nav-link">
            Question Set
          </NavLink>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            {profilePic && (
              <img
                src={`http://localhost:3000/${profilePic}`}
                alt="Avatar"
                style={{ width: "40px", height: "40px", borderRadius: "50%" }}
              />
            )}
            <button onClick={logoutHandler} className="logout-button">
              Logout
            </button>
          </div>
        </>
      ) : (
        <>
          <NavLink to="/register" className="nav-link">
            Register
          </NavLink>
          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default Navbar;
