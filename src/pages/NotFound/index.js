import { Link } from "react-router-dom";
import "./index.css";

const NotFound = () => {
  return (
    <div style={{ padding: 40 }} className="notfound-page">
      <div className="con">
        <h1>404</h1>
        <p>Page not found</p>

        <Link to="/">Back to dashboard</Link>
      </div>
    </div>
  );
};

export default NotFound;
