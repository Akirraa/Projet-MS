import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:9090', // Gateway URL
});

// No JWT interceptors needed - system is open

export default api;
