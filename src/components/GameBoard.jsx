import React, { useState, useEffect } from 'react';
import { SHIPS } from '../constants/ships';
import ShipSelection from './ShipSelection';
import '../styles/GameBoard.css';

const GameBoard = () => {
  const rows = 10;
  const cols = 10;

  // Initialize empty board
  const createEmptyBoard = () => {
    return Array(rows).fill(null).map(() => 
      Array(cols).fill(null).map(() => ({
        hasShip: false,
        shipType: null,
        isHit: false,
        isMiss: false
      }))
    );
  };

  const [board, setBoard] = useState(createEmptyBoard());
  const [selectedShip, setSelectedShip] = useState(null);
  const [placedShips, setPlacedShips] = useState([]);
  const [isPlacing, setIsPlacing] = useState(true);
  const [isVertical, setIsVertical] = useState(false);
  const [previewCells, setPreviewCells] = useState([]);  // Track cells being previewed

  const getCellClassName = (cell, row, col) => {
    let className = 'cell';
    if (cell.isHit && cell.hasShip) className += ' hit';
    else if (cell.isHit) className += ' miss';
    else if (cell.hasShip && isPlacing) className += ' ship';
    
    // Add preview class if cell is in preview
    if (isPlacing && previewCells.some(([r, c]) => r === row && c === col)) {
      className += canPlaceShip(row, col, selectedShip) ? ' preview-valid' : ' preview-invalid';
    }
    return className;
  };

  const canPlaceShip = (row, col, shipType) => {
    const ship = SHIPS[shipType];
    if (!ship) return false;

    // Check if ship fits on board based on orientation
    if (isVertical) {
      if (row + ship.size > rows) return false;
    } else {
      if (col + ship.size > cols) return false;
    }

    // Check if any of the cells are occupied
    for (let i = 0; i < ship.size; i++) {
      const checkRow = isVertical ? row + i : row;
      const checkCol = isVertical ? col : col + i;
      if (checkRow >= rows || checkCol >= cols || board[checkRow][checkCol].hasShip) return false;
    }

    return true;
  };

  const placeShip = (row, col) => {
    if (!selectedShip || !canPlaceShip(row, col, selectedShip)) return;

    const newBoard = [...board];
    const ship = SHIPS[selectedShip];

    // Place the ship based on orientation
    for (let i = 0; i < ship.size; i++) {
      const placeRow = isVertical ? row + i : row;
      const placeCol = isVertical ? col : col + i;
      newBoard[placeRow][placeCol] = {
        ...newBoard[placeRow][placeCol],
        hasShip: true,
        shipType: selectedShip
      };
    }

    setBoard(newBoard);
    setPlacedShips([...placedShips, selectedShip]);
    setSelectedShip(null);
  };

  const generatePreviewCells = (row, col) => {
    if (!selectedShip) return [];
    
    const ship = SHIPS[selectedShip];
    const cells = [];
    
    for (let i = 0; i < ship.size; i++) {
      const previewRow = isVertical ? row + i : row;
      const previewCol = isVertical ? col : col + i;
      cells.push([previewRow, previewCol]);
    }
    
    return cells;
  };

  const handleCellMouseEnter = (row, col) => {
    if (isPlacing && selectedShip) {
      setPreviewCells(generatePreviewCells(row, col));
    }
  };

  const handleCellMouseLeave = () => {
    setPreviewCells([]);
  };

  const handleCellClick = (row, col) => {
    if (isPlacing) {
      placeShip(row, col);
      setPreviewCells([]); // Clear preview after placement
    } else {
      // Attack phase
      const newBoard = [...board];
      const cell = newBoard[row][col];
      
      if (!cell.isHit) {
        cell.isHit = true;
        setBoard(newBoard);
      }
    }
  };

  const handleShipSelect = (shipType) => {
    setSelectedShip(shipType);
  };

  const startGame = () => {
    setIsPlacing(false);
  };

  const renderCell = (row, col) => {
    const cellId = `${row}-${col}`;
    const cell = board[row][col];
    
    return (
      <div 
        key={cellId}
        className={getCellClassName(cell, row, col)}
        data-row={row}
        data-col={col}
        onClick={() => handleCellClick(row, col)}
        onMouseEnter={() => handleCellMouseEnter(row, col)}
        onMouseLeave={handleCellMouseLeave}
      />
    );
  };

  const renderGrid = () => {
    const grid = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        grid.push(renderCell(row, col));
      }
    }
    return grid;
  };

  return (
    <div className="game-container">
      {isPlacing && (
        <ShipSelection 
          selectedShip={selectedShip}
          onShipSelect={handleShipSelect}
          placedShips={placedShips}
          isVertical={isVertical}
        />
      )}
      <div className="game-board">
        {renderGrid()}
      </div>
      {isPlacing && placedShips.length === Object.keys(SHIPS).length && (
        <button className="start-game-button" onClick={startGame}>
          Start Game
        </button>
      )}
    </div>
  );
};

export default GameBoard;