import axios from "axios";

// json-server'ın çalıştığı adres
const api = axios.create({
  baseURL: "http://localhost:3001",
});

export default api;
