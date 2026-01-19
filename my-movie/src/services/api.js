import axios from "axios";


export const api = axios.create({
    baseURL : "https://backendapi-cwp7.onrender.com/api"
});