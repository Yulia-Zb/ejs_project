import axios from "axios";
import "dotenv/config";

const API_KEY = process.env.API_KEY;

export const axiosInstance = axios.create({
    baseURL: "https://api.thedogapi.com/v1",
    headers: {
        accept: "application/json",
        "x-api-key": API_KEY,
    }
})