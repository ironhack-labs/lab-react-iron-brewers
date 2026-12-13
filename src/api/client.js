import axios from "axios";

const api = axios.create({
    baseURL: "https://beers-api.edu.ironhack.com/beers"
})

export default api