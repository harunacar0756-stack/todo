import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import './TopicDetail.css';
import { topicsData } from './topics.jsx';
import TopicDetailSkeleton from './TopicDetailSkeleton';

function TopicDetail() {
  const { topicId } = useParams();
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Konuyu ID'ye göre bulalım. Bu, URL'deki 'siber-guvenlik' ile verideki 'siber-guvenlik' id'sini eşleştirir.
  const topic = Object.values(topicsData).find(t => t.id === topicId);

  useEffect(() => {
    // Veri yükleme simülasyonu
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      // Veri yüklendikten sonra animasyonu başlat
      setTimeout(() => setIsLoaded(true), 50); 
    }, 1000); // 1 saniye bekle

    // Component unmount olduğunda (sayfadan ayrıldığında) state'i sıfırlayalım.
    return () => {
      clearTimeout(loadingTimer);
      setIsLoaded(false);
      setIsLoading(true);
    };
  }, [location.key]);

  if (isLoading) {
    return <TopicDetailSkeleton />;
  }

  if (!topic) {
    return <div>Konu bulunamadı!</div>;
  }

  const currentPageUrl = window.location.href;
  const shareText = `Şu konuya bir göz at: ${topic.title}`;

  return (
    <div className="topic-detail-container">
      <img 
        src={topic.imageUrl} 
        alt={topic.title} 
        className={`topic-detail-image ${isLoaded ? 'visible' : ''}`} 
      />
      <div className="topic-detail-content">
        <h1 className={isLoaded ? 'visible' : ''} style={{ transitionDelay: '100ms' }}>{topic.title}</h1>
        <div className={`topic-meta ${isLoaded ? 'visible' : ''}`} style={{ transitionDelay: '125ms' }}>
          <span>Yazar: {topic.author}</span>
          <span>Tarih: {topic.date}</span>
        </div>
        
        {/* Yapısal içerik dizisini map ile render edelim */}
        {topic.content.map((item, index) => {
          const Tag = item.type; // h2 veya p
          return (
            <Tag 
              key={index} 
              className={isLoaded ? 'visible' : ''}
              style={{ transitionDelay: `${150 + index * 75}ms` }}
            >{item.text}</Tag>
          );
        })}

        <div className={`share-buttons ${isLoaded ? 'visible' : ''}`} style={{ transitionDelay: `${150 + topic.content.length * 75}ms` }}>
          <strong>Bu konuyu paylaş:</strong>
          <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentPageUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" className="share-link twitter">
            Twitter
          </a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentPageUrl)}`} target="_blank" rel="noopener noreferrer" className="share-link facebook">
            Facebook
          </a>
        </div>

        <Link to="/info" className={`back-link ${isLoaded ? 'visible' : ''}`} style={{ transitionDelay: `${200 + topic.content.length * 75}ms` }}>‹ Geri Dön</Link>
      </div>
    </div>
  );
}

export default TopicDetail;