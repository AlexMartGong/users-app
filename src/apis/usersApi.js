import axios from "axios";

const usersApi = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api/users`,
    timeout: 10000, // 10 segundos de timeout
});

// Interceptor para agregar el token de autorización
usersApi.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem('token');
        if (token) {
            config.headers.Authorization = token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar respuestas
usersApi.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Manejo básico de errores
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export default usersApi;