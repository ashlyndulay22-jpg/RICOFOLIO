import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import "../style.css";

function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch posts from backend
  useEffect(() => {
    API.get("/posts")
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, []);

  // Apply theme
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  if (loading) return <p>Loading coffee posts...</p>;

  return (
    <div>
      <header>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1 style={{ textAlign: "center" }}>Welcome to the Café</h1>
          <p style={{ textAlign: "center" }}>
            Sharing coffee stories, brewing tips, and café inspiration
          </p>
        </div>
      </section>

      <main>
        <div className="preview-container">
          <div className="preview">
            <h2>About My Coffee Journey</h2>
            <p>Discover how I fell in love with coffee culture.</p>
            <Link to="/about">Read More →</Link>
          </div>

          <div className="preview">
            <h2>Connect & Share</h2>
            <p>Find useful coffee resources and ways to reach out.</p>
            <Link to="/contact">Explore →</Link>
          </div>

          <div className="preview">
            <h2>Join the Community</h2>
            <p>Sign up to share your favorite brews and café stories.</p>
            <Link to="/register">Register →</Link>
          </div>
        </div>

        <section className="highlights">
          <h2>Coffee Highlights</h2>
          <ul>
            <li>Espresso and latte art guides</li>
            <li>Cold brew and pour‑over tutorials</li>
            <li>Café spotlights and barista interviews</li>
            <li>Tips for brewing at home</li>
          </ul>
        </section>

        <div className="home-page">
          <h2>Latest Posts</h2>
          {posts.length === 0 ? (
            <div className="posts-grid">
              {/* Sample coffee cards */}
              <div className="post-card">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
                  alt="Espresso"
                />
                <h3>Espresso Basics</h3>
                <p>Exploring the art of pulling the perfect shot.</p>
                <small>By Rico · April 5, 2026</small>
              </div>

              <div className="post-card">
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
                  alt="Latte Art"
                />
                <h3>Latte Art Culture</h3>
                <p>How baristas turn coffee into creative canvases.</p>
                <small>By Rico · April 1, 2026</small>
              </div>

              <div className="post-card">
                <img
                  src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9"
                  alt="Pour Over"
                />
                <h3>Home Brewing Tips</h3>
                <p>Simple ways to elevate your daily coffee ritual.</p>
                <small>By Rico · April 15, 2026</small>
              </div>
            </div>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <div key={post._id} className="post-card">
                  {post.image && (
                    <img
                      src={`http://localhost:5000/uploads/${post.image}`}
                      alt={post.title}
                    />
                  )}
                  <h3>
                    <Link to={`/posts/${post._id}`}>{post.title}</Link>
                  </h3>
                  <p>{post.body.substring(0, 120)}...</p>
                  <small>
                    By {post.author?.name} ·{" "}
                    {new Date(post.createdAt).toLocaleDateString()}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <footer>
        <p>Contact: coffee@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 Coffee Shop Blog</p>
      </footer>
    </div>
  );
}

export default HomePage;