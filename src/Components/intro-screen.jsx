import React from 'react';
import './IntroScreen.css';

const IntroScreen = ({ onStart }) => {
  return (
    <div className="intro-container">
      <h1>Magic Number Mind Reader</h1>
      <p>Think of a number... I’ll guess it in seconds!</p>
      <button onClick={onStart} className="start-button">
        Start the Magic →
      </button>
    </div>
  );
};

export default IntroScreen;