import React, { useState } from 'react';
import './CardScreen.css';

const CardScreen = ({ cardValues, onComplete, onSelect }) => {
  const [currentCard, setCurrentCard] = useState(0);

  const handleYes = () => {
    onSelect(cardValues[currentCard]);
    nextCard();
  };

  const nextCard = () => {
    if (currentCard < cardValues.length - 1) {
      setCurrentCard(currentCard + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="card-screen">
      <h2>Is your number on this card?</h2>
      <div className="card-numbers">
        {/* Render numbers for the current card (hardcoded or dynamic) */}
        {[1, 3, 5, 7, 9, 11, /* ... */].map(num => (
          <span key={num}>{num}</span>
        ))}
      </div>
      <div className="buttons">
        <button onClick={handleYes}>Yes</button>
        <button onClick={nextCard}>No</button>
      </div>
    </div>
  );
};

export default CardScreen;