import React, { useState, useEffect } from "react";
import "./Nav.css";
import { Link } from "react-router-dom";

function Nav() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("tr");

  const toggleTheme = () => setDarkMode(prev => !prev);

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    changeLanguage(lang);
  };

  return (
    <div className={`navx ${darkMode ? "dark" : ""}`}>
      <Link to="/home">Ana Sayfa</Link>
      <Link to="/info">Bilgi</Link>
      <Link to="/about">Hakkında</Link>
      <Link to="/contact">İletişim</Link>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px" }}>
        <select value={language} onChange={handleLanguageChange}>
          <option value="tr">Türkçe</option>
          <option value="en">English</option>
          <option value="ru">Русский</option>
        </select>
        <button className="dark-toggle" onClick={toggleTheme}>
          {darkMode ? "Açık" : "Koyu"}
        </button>
      </div>
    </div>
  );
}

export default Nav;
