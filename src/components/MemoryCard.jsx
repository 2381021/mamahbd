// src/components/MemoryCard.jsx
import React, { useState } from 'react';

const MemoryCard = ({ title, message, icon, image }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="card-scene">
      <div 
        className={`memory-card ${isFlipped ? 'is-flipped' : ''}`} 
        onClick={flipCard}
      >
        {/* Card Front */}
        <div className="card-face card-face-front">
          <div className="image-container">
            <img src={image} alt={title} className="card-image" />
          </div>
          <span className="card-icon">{icon}</span>
          <h3 className="card-title">{title}</h3>
          <p className="click-prompt">Click to reveal!</p>
        </div>

        {/* Card Back */}
        <div className="card-face card-face-back">
          <p className="card-message">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default MemoryCard;