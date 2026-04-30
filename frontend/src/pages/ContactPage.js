import React, { useState, useEffect } from "react";
import "../style.css";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() && email.trim() && message.trim()) {
      setMsg("✅ Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setMsg("❌ Please complete all fields.");
      alert("Error: Please fill in all required fields before submitting.");
    }
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div>
      <header>
      </header>

      <main className="contact-form">
        <h2>Get in Touch</h2>
        <p>Want to share your favorite brew, ask a question, or talk about coffee journeys? Fill out the form below!</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Your Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <p style={{ color: msg.includes("successfully") ? "green" : "red" }}>
            {msg}
          </p>

          <input type="submit" value="Send Message" id="newcolor" />
        </form>
      </main>

      <section className="resources">
        <h2>Coffee Resources</h2>
        <table>
          <thead>
            <tr>
              <th>Resource Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Perfect Daily Grind</td>
              <td>Articles and guides on specialty coffee culture.</td>
            </tr>
            <tr>
              <td>Sprudge</td>
              <td>Global coffee news, café features, and brewing tips.</td>
            </tr>
            <tr>
              <td>Home Grounds</td>
              <td>Brewing tutorials, gear reviews, and coffee recipes.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="map">
        <h2>Find Us</h2>
        <iframe
          src="https://maps.google.com/maps?q=Starbucks%20Reserve%20Roastery%20Seattle&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="300"
          title="map"
        />
      </section>

      <section className="external-links">
        <h2>Explore More</h2>
        <ul>
          <li><a href="https://www.perfectdailygrind.com/" target="_blank" rel="noreferrer">Perfect Daily Grind</a></li>
          <li><a href="https://sprudge.com/" target="_blank" rel="noreferrer">Sprudge</a></li>
          <li><a href="https://www.homegrounds.co/" target="_blank" rel="noreferrer">Home Grounds</a></li>
        </ul>
      </section>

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

export default ContactPage;