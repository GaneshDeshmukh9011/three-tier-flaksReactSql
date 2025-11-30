import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    API.get("/blog/blogs").then(res => setBlogs(res.data));
  }, []);

  const deleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    await API.delete(`/blog/delete/${id}`, { params: { user_id: user.id } });
    setBlogs(blogs.filter(b => b.id !== id));
  };

  return (
    <>
      <h2>All Blogs</h2>

      <div className="row">
        {blogs.map(b => (
          <div className="col-md-4" key={b.id}>
            <div className="card mt-3">
              <div className="card-body">
                <h4>{b.title}</h4>
                <p><strong>Genre:</strong> {b.genre}</p>
                <p><strong>Author:</strong> {b.author}</p>

                <Link to={`/blog/${b.id}`} className="btn btn-dark me-2">Read</Link>

                {/* Show Edit/Delete only if admin or own blog */}
                {(user?.is_admin || b.author === user.username) && (
                  <>
                    <Link to={`/edit/${b.id}`} className="btn btn-warning me-2">Edit</Link>
                    <button className="btn btn-danger" onClick={() => deleteBlog(b.id)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
