import React from 'react';
import { SHIPS } from '../constants/ships';
import '../styles/ShipSelection.css';

const ShipSelection = ({ selectedShip, onShipSelect, placedShips }) => {
  return (
    <div className="ship-selection">
      <h3>Place your ships</h3>
      <div className="ships-list">
        {Object.entries(SHIPS).map(([shipKey, ship]) => {
          const isPlaced = placedShips.includes(shipKey);
          return (
            <button
              key={shipKey}
              className={`ship-button ${selectedShip === shipKey ? 'selected' : ''} ${isPlaced ? 'placed' : ''}`}
              onClick={() => !isPlaced && onShipSelect(shipKey)}
              disabled={isPlaced}
            >
              {ship.name} ({ship.size})
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ShipSelection;