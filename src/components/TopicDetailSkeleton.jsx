import React from 'react';
import Skeleton from 'react-loading-skeleton';
import './TopicDetail.css';

function TopicDetailSkeleton() {
  return (
    <div className="topic-detail-container">
      <Skeleton height={400} style={{ borderRadius: '15px', marginBottom: '30px' }} />
      <div className="topic-detail-content">
        <h1><Skeleton width="70%" /></h1>
        <h2><Skeleton width="50%" /></h2>
        <p><Skeleton count={3} /></p>
        <h2><Skeleton width="40%" /></h2>
        <p><Skeleton count={2} /></p>
      </div>
    </div>
  );
}

export default TopicDetailSkeleton;