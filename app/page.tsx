"use client";
import { useState, useEffect } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => {
        setPosts(data.slice(0, 10));
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", color: "#f0f4f8", fontFamily: "Inter, sans-serif", padding: "2rem" }}>

      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontFamily: "var(--font-oswald)", fontSize: "2.5rem", color: "#00c9ff", marginBottom: "1rem" }}>
          CBM Radio Platform
        </h1>
        <p style={{ color: "#8899aa", fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Welcome to the CBM Radio Platform — your home for music, news, and culture in Uganda.
        </p>
        <button style={{ padding: "0.75rem 2rem", borderRadius: "999px", border: "2px solid #00c9ff", background: "transparent", color: "#00c9ff", fontSize: "1rem", cursor: "pointer" }}
          onClick={() => alert("Welcome to CBM Radio!")}>
          Get Started
        </button>
      </div>

      {/* API DATA */}
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "var(--font-oswald)", fontSize: "1.5rem", marginBottom: "1.5rem", color: "#f0f4f8" }}>
          Latest Posts from API
        </h2>

        {loading ? (
          <p style={{ color: "#8899aa" }}>Loading data from API...</p>
        ) : (
          posts.map(post => (
            <div key={post.id} style={{ background: "#1e2a38", border: "1px solid #ffffff0d", borderRadius: 12, padding: "1.25rem", marginBottom: "1rem" }}>
              <div style={{ fontSize: "0.75rem", color: "#00c9ff", marginBottom: "0.5rem" }}>POST #{post.id}</div>
              <div style={{ fontFamily: "var(--font-oswald)", fontSize: "1rem", marginBottom: "0.5rem", textTransform: "capitalize" }}>{post.title}</div>
              <div style={{ fontSize: "0.85rem", color: "#8899aa" }}>{post.body}</div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}