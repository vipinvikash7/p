import React from 'react';
import PlantCard from './PlantCard';

const PlantList = ({ plants, onEdit, onDelete }) => {
  return (
    <div>
      {plants.map(plant => (
        <PlantCard 
          key={plant.id} 
          plant={plant} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default PlantList;