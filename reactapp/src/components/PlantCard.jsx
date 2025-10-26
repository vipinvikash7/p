import React from 'react';

const PlantCard = ({ plant, onEdit, onDelete }) => {
  return (
    <div>
      <h3>{plant.name}</h3>
      <p>Watering: {plant.wateringFrequency}</p>
      <p>Last watered: {plant.lastWateredDate}</p>
      <button onClick={() => onEdit(plant)}>Edit</button>
      <button onClick={() => onDelete(plant.id)}>Delete</button>
    </div>
  );
};

export default PlantCard;