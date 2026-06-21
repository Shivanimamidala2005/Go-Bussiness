import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import "./index.css";

const Navbar = () => {
  const navigate = useNavigate();

  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <Link to="/" className="brand">
        Go Business
      </Link>

      <div className="nav-right">
        <button to="/" className="tryforfree-btn">
          Try for free
        </button>

        <button className="logout-btn" type="button" onClick={onLogout}>
          Log out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
