import React, { useState, useEffect } from 'react';

const PlantForm = ({ onSubmit, selectedPlant }) => {
  const [formData, setFormData] = useState({
    name: '',
    wateringFrequency: '',
    lastWateredDate: ''
  });

  useEffect(() => {
    if (selectedPlant) {
      setFormData({
        name: selectedPlant.name,
        wateringFrequency: selectedPlant.wateringFrequency,
        lastWateredDate: selectedPlant.lastWateredDate
      });
    }
  }, [selectedPlant]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: '', wateringFrequency: '', lastWateredDate: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Plant Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Watering Frequency"
        value={formData.wateringFrequency}
        onChange={(e) => setFormData({ ...formData, wateringFrequency: e.target.value })}
      />
      <input
        type="date"
        value={formData.lastWateredDate}
        onChange={(e) => setFormData({ ...formData, lastWateredDate: e.target.value })}
      />
      <button type="submit">Add Plant</button>
    </form>
  );
};

export default PlantForm;