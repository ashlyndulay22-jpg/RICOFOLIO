// frontend/src/pages/SplashPage.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style.css";

function SplashPage() {
  const [dots, setDots] = useState("");
  const [fade, setFade] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    let dotCount = 0;

    const dotInterval = setInterval(() => {
      dotCount = (dotCount + 1) % 4;
      setDots(".".repeat(dotCount));
    }, 500);

    const timer = setTimeout(() => {
      clearInterval(dotInterval);
      setFade(true);

      setTimeout(() => {
        setShowContent(true);
      }, 500);
    }, 3000);

    return () => {
      clearInterval(dotInterval);
      clearTimeout(timer);
    };
  }, []);

  if (!showContent) {
    return (
      <div className={`loader-container ${fade ? "fade-out" : ""}`}>
        <div className="logo">☕</div>
        <h1>Coffee Shop Blog</h1>
        <div className="spinner"></div>
        <div className="loading-text">
          Brewing fresh stories<span className="dots">{dots}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="splash-page">
      <h1>Welcome to the Café</h1>
      <p>
        A cozy coffee blog where members share brewing tips, café journeys,
        latte art inspiration, and community stories over a cup of coffee.
      </p>
      <div className="splash-actions">
        <Link to="/home" className="btn-primary">Browse Posts</Link>
        {!user && (
          <>
            <Link to="/register" className="btn-secondary">Create Account</Link>
            <Link to="/login" className="btn-secondary">Login</Link>
          </>
        )}
        {user && (
          <Link to="/create-post" className="btn-secondary">Share a Coffee Story</Link>
        )}
      </div>
    </div>
  );
}

export default SplashPage;