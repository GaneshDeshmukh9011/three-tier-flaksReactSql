import { Link } from "react-router-dom";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">BlogApp</Link>

      <div className="ms-auto">
        {!user ? (
          <>
            <Link className="btn btn-outline-light mx-2" to="/login">Login</Link>
            <Link className="btn btn-light" to="/signup">Signup</Link>
          </>
        ) : (
          <>
            <Link className="btn btn-light mx-2" to="/profile">Profile</Link>
            <button className="btn btn-danger" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
