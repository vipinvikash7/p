import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const getPlants = () => axios.get(`${API_BASE_URL}/plants`);
export const addPlant = (plant) => axios.post(`${API_BASE_URL}/plants`, plant);
export const updatePlant = (id, plant) => axios.put(`${API_BASE_URL}/plants/${id}`, plant);
export const deletePlant = (id) => axios.delete(`${API_BASE_URL}/plants/${id}`);