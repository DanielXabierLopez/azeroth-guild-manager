import axios from "axios";

const api = axios.create({
  baseURL:
    "https://azeroth-guild-manager.onrender.com",
});

export default api;