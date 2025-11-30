import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

export default function EditBlog() {
  const { id } = useParams();

  const [title, setT] = useState("");
  const [genre, setG] = useState("");
  const [content, setC] = useState("");

  useEffect(() => {
    API.get(`/blog/blog/${id}`).then(res => {
      setT(res.data.title);
      setG(res.data.genre);
      setC(res.data.content);
    });
  }, []);

  const update = async () => {
    await API.put(`/blog/edit/${id}`, { title, genre, content, user_id: user.id });
    window.location.href = "/profile";
  };

  return (
    <div className="col-md-6 mx-auto">
      <h2>Edit Blog</h2>

      <input className="form-control mt-3" value={title} onChange={(e) => setT(e.target.value)} />
      <input className="form-control mt-3" value={genre} onChange={(e) => setG(e.target.value)} />
      <textarea className="form-control mt-3" rows="5" value={content} onChange={(e) => setC(e.target.value)} />

      <button className="btn btn-warning w-100 mt-3" onClick={update}>Update Blog</button>
    </div>
  );
}
