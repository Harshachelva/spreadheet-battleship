import React from 'react';
import GameBoard from './components/GameBoard';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Battleship Game</h1>
      <div className="game-container">
        <GameBoard />
      </div>
    </div>
  );
}
export default App
