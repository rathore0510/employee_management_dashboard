import axios from "axios";

export const apiClient = axios.create({
    baseURL: "https://dummyjson.com"
});

apiClient.interceptors.request.use((config) => {
    config.headers["Content-Type"] = "application/json";
    return config;
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            console.error(
                "API Error:",
                error.response.status,
                error.response.data
            );
        } else {
            console.error("Network Error:", error.message);
        }

        return Promise.reject(error);
    }
);
