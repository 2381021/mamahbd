// src/App.jsx
import React, { useState } from 'react';
import MemoryCard from './components/MemoryCard';
import { memories } from './data';
import './App.css'; 

const App = () => {
  const [currentView, setCurrentView] = useState('welcome');
  const [isTransitioning, setIsTransitioning] = useState(false); // New state for transition animation

  const startTransition = () => {
    // 1. Set the transition class to start the zoomOutFade animation
    setIsTransitioning(true);
    
    // 2. Wait for the animation duration (1 second)
    setTimeout(() => {
      // 3. Change the view state after the animation finishes
      setCurrentView('story');
      setIsTransitioning(false); 
    }, 1000); 
  };

  // --- Welcome Screen Component ---
  const WelcomeScreen = ({ startTransition, isTransitioning }) => ( 
    // Apply 'leaving' class during transition
    <div className={`welcome-screen ${isTransitioning ? 'leaving' : ''}`}> 
      <h2 className="welcome-header">Happy Birthday, Mom!</h2>
      <p className="welcome-message">We've gathered a few memories and compliments for you. Click the button to open your gift!</p>
      <button 
        className="start-button" 
        onClick={startTransition} 
        disabled={isTransitioning}
      >
        Open Your Surprise! 🎁
      </button>
      <p className="hint">P.S. Click the cards to read the messages!</p>
    </div>
  );

  // --- Story Container Component ---
  const StoryContainer = () => (
    <div className="story-container">
      <h2 className="story-header">Six Reasons We Love You</h2>
      <div className="card-grid">
        {memories.map((memory) => (
          <MemoryCard
            key={memory.id}
            title={memory.title}
            message={memory.message}
            icon={memory.icon}
            image={memory.image} 
          />
        ))}
      </div>
      <p className="story-footer">Made with love by your favorite family.</p>
    </div>
  );

  // --- Main App Render ---
  return (
    <div className="app-main-container">
      {currentView === 'welcome' && (
        <WelcomeScreen startTransition={startTransition} isTransitioning={isTransitioning} />
      )}
      {currentView === 'story' && <StoryContainer />}
    </div>
  );
};

export default App;