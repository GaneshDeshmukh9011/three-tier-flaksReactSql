import { useState } from "react";
import API from "../api";

export default function AddBlog() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [title, setT] = useState("");
  const [genre, setG] = useState("");
  const [content, setC] = useState("");

  const add = async () => {
    await API.post("/blog/add", {
      title,
      genre,
      content,
      author_id: user.id
    });
    window.location.href = "/profile";
  };

  return (
    <div className="col-md-6 mx-auto">
      <h2>Add Blog</h2>

      <input className="form-control mt-3" placeholder="Title" onChange={(e) => setT(e.target.value)} />
      <input className="form-control mt-3" placeholder="Genre" onChange={(e) => setG(e.target.value)} />
      <textarea className="form-control mt-3" rows="5" placeholder="Content" onChange={(e) => setC(e.target.value)} />

      <button className="btn btn-success w-100 mt-3" onClick={add}>Add Blog</button>
    </div>
  );
}
