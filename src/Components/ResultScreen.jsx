import React from 'react';
import './ResultScreen.css';

const ResultScreen = ({ number, onRestart }) => {
  return (
    <div className="result-screen">
      <h2>Your number is...</h2>
      <div className="magic-number">{number}</div>
      <button onClick={onRestart}>Play Again</button>
    </div>
  );
};

export default ResultScreen;