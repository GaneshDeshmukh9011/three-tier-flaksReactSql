import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    if (user?.is_admin) {
      // Admin sees all blogs
      API.get("/blog/blogs").then(res => setBlogs(res.data));
    } else {
      // Normal users see only their blogs
      API.get(`/blog/myblogs/${user.id}`).then(res => setBlogs(res.data));
    }
  }, []);

  const deleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    await API.delete(`/blog/delete/${id}`, { params: { user_id: user.id } });
    setBlogs(blogs.filter(b => b.id !== id));
  };

  return (
    <div>
      <h2>{user.username}'s Blogs</h2>
      <Link to="/add" className="btn btn-primary mt-3">Add Blog</Link>

      {blogs.map(b => (
        <div className="card mt-3" key={b.id}>
          <div className="card-body">
            <h4>{b.title}</h4>
            <p><strong>Author:</strong> {b.author}</p>
            <Link to={`/edit/${b.id}`} className="btn btn-warning me-2">Edit</Link>
            {(user?.is_admin || b.author === user.username) && (
              <button className="btn btn-danger" onClick={() => deleteBlog(b.id)}>Delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
