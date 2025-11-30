import { useState } from "react";
import API from "../api";

export default function Login() {
  const [username, setU] = useState("");
  const [password, setP] = useState("");

  const login = async () => {
    const res = await API.post("/auth/login", { username, password });
    localStorage.setItem("user", JSON.stringify(res.data.user));
    window.location.href = "/";
  };

  return (
    <div className="col-md-4 mx-auto">
      <h2>Login</h2>

      <input
        className="form-control mt-3"
        placeholder="Username"
        onChange={(e) => setU(e.target.value)}
      />

      <input
        type="password"
        className="form-control mt-3"
        placeholder="Password"
        onChange={(e) => setP(e.target.value)}
      />

      <button className="btn btn-primary mt-3 w-100" onClick={login}>
        Login
      </button>
    </div>
  );
}
