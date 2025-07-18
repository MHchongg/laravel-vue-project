import axios from "axios";

const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 30000,
});

request.interceptors.request.use((config) => {
    return config;
}, (error) => {
    throw error;
});

request.interceptors.response.use((response) => {
    return response.data;
}, (error) => {
    console.error(error);
    throw error;
})

export default request;