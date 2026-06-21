import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import "./index.css";
import { loginUrl } from "../../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");

  const navigate = useNavigate();

  const token = Cookies.get("jwt_token");

  if (token !== undefined) {
    return <Navigate to="/" />;
  }

  const onLogin = async (e) => {
    e.preventDefault();

    const user = {
      email,
      password: pwd,
    };

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    };

    const res = await fetch(loginUrl, options);
    const data = await res.json();

    if (res.ok) {
      Cookies.set("jwt_token", data.data.token);
      navigate("/");
    } else {
      setErr(data.message);
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={onLogin}>
        <h1 className="logo">Go Business</h1>

        <p className="tag">Sign in to open your referral dashboard.</p>

        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="text"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="pwd">Password</label>

        <input
          id="pwd"
          type="password"
          placeholder="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />

        <button className="btn" type="submit">
          Sign in
        </button>

        {err !== "" && <p className="err">{err}</p>}
      </form>
    </div>
  );
};

export default Login;
