// utils/api.ts
import axios from 'axios';

const API_BASE = 'http://localhost:8001/admin';

export const api = axios.create({
  baseURL: API_BASE,
});

export const getAllFollowUps = () => api.get('/getAllFollowUps');
export const getAllPledges = () => api.get('/getAllPledges');

//export const getAllPledges = () => api.get('/getAllPledges');
