import axios from "axios"

const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  baseURL:"https://ecommerce-backend-1-sx4f.onrender.com/api",
  headers: {
    "Content-Type": "application/json"
  }
})

export default api