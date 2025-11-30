import { useState } from "react";
import API from "../api";

export default function Signup() {
  const [email, setE] = useState("");
  const [username, setU] = useState("");
  const [password, setP] = useState("");

  const signup = async () => {
    await API.post("/auth/signup", { email, username, password });
    window.location.href = "/login";
  };

  return (
    <div className="col-md-4 mx-auto">
      <h2>Signup</h2>

      <input className="form-control mt-3" placeholder="Email" onChange={(e) => setE(e.target.value)} />
      <input className="form-control mt-3" placeholder="Username" onChange={(e) => setU(e.target.value)} />
      <input className="form-control mt-3" type="password" placeholder="Password" onChange={(e) => setP(e.target.value)} />

      <button className="btn btn-success mt-3 w-100" onClick={signup}>
        Signup
      </button>
    </div>
  );
}
