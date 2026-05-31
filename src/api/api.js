import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.10.5:5000/api', // replace with your API base URL
  timeout: 10000,
});

export default api;
