
import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="landing">
            <h1>Welcome to Small Basket</h1>

            <p>
                Fresh vegetables, fruits and groceries
                delivered to your doorstep.
            </p>

            <button onClick={() => navigate("/sendOtp")}>
                Get Started
            </button>

            <button onClick={() => navigate("/products")}>
                Explore Products
            </button>
        </div>
    );
};

export default Landing;
