import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main",
});

export default axiosInstance;