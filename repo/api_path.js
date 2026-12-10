import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000"
});

export default API;



// Product API
export const getProducts = () => API.get("/api/products");

// Admin API
export const adminRegister = (data) =>
    API.post("/api/admin/register", data);

// Email API
export const sendOTP = (data) =>
    API.post("/email/send-otp", data);

// Cart API
export const addToCart = (productId, quantity, token) =>
    API.post(
        "/api/cart/add-to-cart",
        { productId, quantity },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

export const getCartItems = (token) =>
    API.get("/api/cart", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });