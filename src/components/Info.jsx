import React, { useEffect, useState, useMemo } from "react";
import "./Info.css";
import { Link } from "react-router-dom";
import { topicsData } from "./topics.jsx";

function Info() {
  const [activeTag, setActiveTag] = useState('all');

  // Tüm etiketleri toplayıp benzersiz hale getirelim
  const allTags = useMemo(() => ['all', ...new Set(Object.values(topicsData).flatMap(topic => topic.tags))], []);

  useEffect(() => {
    const revealElements = () => {
      const elements = document.querySelectorAll(".topic-card");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", revealElements);
    revealElements();
    return () => window.removeEventListener("scroll", revealElements);
  }, [activeTag]); // Filtre değiştiğinde animasyonları tekrar tetikle

  const filteredTopics = useMemo(() => {
    if (activeTag === 'all') {
      return Object.values(topicsData);
    }
    return Object.values(topicsData).filter(topic => topic.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <div className="info-page-container">
      <div className="info-header">
        <h1>Teknoloji Kütüphanesi</h1>
        <p>Yazılım, donanım ve tasarım dünyasındaki temel kavramları keşfedin.</p>
        <div className="tag-filters">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`tag-filter-btn ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag === 'all' ? 'Tümü' : tag}
            </button>
          ))}
        </div>
      </div>

      <div className="topics-grid">
        {filteredTopics.map(topic => (
          <Link to={`/info/${topic.id}`} className="topic-link" key={topic.id}>
            <div className="topic-card">
              <div className="topic-icon">{topic.icon}</div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <div className="topic-card-footer">
                <span>Ek Bilgi</span>
                <span className="arrow-icon">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Info;