// frontend/src/pages/RegisterPage.js
import { useState } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import API from "../api/axios";
import "../style.css";

const RegisterPage = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const { data } = await API.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      setSuccess("✅ Registration successful! Redirecting...");
      setTimeout(() => navigate("/home"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div>
      <header>
        <div className="logo">☕ Coffee Shop Blog</div>
        <nav>
          <ul className="nav-menu">
            <li><NavLink to="/home">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li><NavLink to="/register">Register</NavLink></li>
          </ul>
        </nav>
      </header>

      <main className="register-page">
        <h2>Create Your Coffee Account</h2>
        <p>Join our coffee community to share brews, café stories, and brewing tips!</p>

        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password (min 6 chars)"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
          />
          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </main>

      <footer>
        <p>Contact: coffee@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 Coffee Shop Blog</p>
      </footer>
    </div>
  );
};

export default RegisterPage;