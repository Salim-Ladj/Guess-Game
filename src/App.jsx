import React, { useState } from 'react';
import IntroScreen from './Components/intro-screen.jsx';
import CardScreen from './Components/CardScreen.jsx';
import ResultScreen from './Components/ResultScreen.jsx';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('intro'); // intro → cards → result
  const [userNumber, setUserNumber] = useState(0);
  const cardValues = [1, 2, 4, 8, 16, 32, 64]; // Binary trick

  const handleStart = () => setCurrentScreen('cards');
  const handleCardSelect = (value) => {
    setUserNumber(prev => prev + value);
  };
  const handleRestart = () => {
    setUserNumber(0);
    setCurrentScreen('intro');
  };

  return (
    <div className="App">
      {currentScreen === 'intro' && <IntroScreen onStart={handleStart} />}
      {currentScreen === 'cards' && (
        <CardScreen 
          cardValues={cardValues} 
          onComplete={() => setCurrentScreen('result')} 
          onSelect={handleCardSelect}
        />
      )}
      {currentScreen === 'result' && (
        <ResultScreen number={userNumber} onRestart={handleRestart} />
      )}
    </div>
  );
};

export default App;