import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css"; 

function Home() {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState("");
  const fullText = "Teknoloji Dünyasını Keşfetmeye Hazır mısınız? 🚀";

  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeoutId = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [typedText, fullText]);

  return (
    <div className="hero-container">
      <h1>
        {typedText}
        <span className="typing-cursor"></span>
      </h1>
      <div className="hero-buttons">
        <button className="hero-btn primary" onClick={() => navigate("/info")}>
          İçerikleri Gör
        </button>
        <button className="hero-btn secondary" onClick={() => navigate("/about")}>
          Hakkımda
        </button>
      </div>
    </div>
  );
}

export default Home;
