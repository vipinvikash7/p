import React, { useState, useEffect } from 'react';
import PlantForm from './components/PlantForm';
import PlantList from './components/PlantList';
import * as api from './services/api';

function App() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);

  useEffect(() => {
    fetchPlants();
  }, []);

  const fetchPlants = async () => {
    try {
      const response = await api.getPlants();
      setPlants(response.data || []);
    } catch (error) {
      setPlants([]);
    }
  };

  const handleAddPlant = async (plantData) => {
    try {
      await api.addPlant(plantData);
      fetchPlants();
    } catch (error) {
      // Handle error silently
    }
  };

  const handleEditPlant = (plant) => {
    setSelectedPlant(plant);
  };

  const handleDeletePlant = async (id) => {
    try {
      await api.deletePlant(id);
      fetchPlants();
    } catch (error) {
      // Handle error silently
    }
  };

  return (
    <div>
      <h1>Plant Care Scheduler</h1>
      <PlantForm onSubmit={handleAddPlant} selectedPlant={selectedPlant} />
      <PlantList plants={plants} onEdit={handleEditPlant} onDelete={handleDeletePlant} />
    </div>
  );
}

export default App;