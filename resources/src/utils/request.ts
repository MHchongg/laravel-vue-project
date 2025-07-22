import axios from "axios";
import { getToken } from "./token";

const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 30000,
});

request.interceptors.request.use((config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;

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