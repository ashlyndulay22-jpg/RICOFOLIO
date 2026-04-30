import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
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

  if (loading) return <p>Loading reading posts...</p>;

  return (
    <div>
      <header>
        <div className="logo">📚 Reading Blog</div>
        <nav>
          <ul className="nav-menu">
            <li>
              <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/register" className={({ isActive }) => isActive ? "active" : ""}>
                Register
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1 style={{ textAlign: "center" }}>Welcome to the Library</h1>
          <p style={{ textAlign: "center" }}>
            Sharing book reviews, reading journeys, and literary inspiration
          </p>
        </div>
      </section>

      <main>
        <div className="preview-container">
          <div className="preview">
            <h2>About My Journey</h2>
            <p>Discover how I fell in love with reading and literature.</p>
            <Link to="/about">Read More →</Link>
          </div>

          <div className="preview">
            <h2>Connect & Share</h2>
            <p>Find useful resources and ways to reach out.</p>
            <Link to="/contact">Explore →</Link>
          </div>

          <div className="preview">
            <h2>Join the Community</h2>
            <p>Sign up to share your favorite books and ideas.</p>
            <Link to="/register">Register →</Link>
          </div>
        </div>

        <section className="highlights">
          <h2>Reading Highlights</h2>
          <ul>
            <li>Classic literature reviews</li>
            <li>Modern novels and trending titles</li>
            <li>Author spotlights and interviews</li>
            <li>Tips for building a reading habit</li>
          </ul>
        </section>

        <div className="home-page">
          <h2>Latest Posts</h2>
          {posts.length === 0 ? (
            <div className="posts-grid">
              {/* Sample reading cards */}
              <div className="post-card">
                <img
                  src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
                  alt="Bookshelf"
                />
                <h3>Classic Novel Review</h3>
                <p>Exploring timeless themes in world literature.</p>
                <small>By Jade · April 5, 2026</small>
              </div>

              <div className="post-card">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
                  alt="Reading"
                />
                <h3>Modern Reading Culture</h3>
                <p>How digital platforms are reshaping the way we read.</p>
                <small>By Jade · April 1, 2026</small>
              </div>

              <div className="post-card">
                <img
                  src="https://images.unsplash.com/photo-1528209392022-6c4f7f1f1f4a"
                  alt="Library"
                />
                <h3>Tips for Daily Reading</h3>
                <p>Simple ways to make reading a daily habit.</p>
                <small>By Jade · April 15, 2026</small>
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
        <p>Contact: email@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 Reading Blog</p>
      </footer>
    </div>
  );
}

export default HomePage;
