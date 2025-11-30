import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    API.get(`/blog/blog/${id}`).then(res => setBlog(res.data));
  }, []);

  if (!blog) return <p>Loading...</p>;

  return (
    <div>
      <h2>{blog.title}</h2>
      <p className="text-muted">By {blog.author}</p>
      <p className="mt-4">{blog.content}</p>
    </div>
  );
}
