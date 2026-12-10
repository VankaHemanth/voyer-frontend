
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const SendOtp = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const navigate = useNavigate();

    const emailHandler = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/email/send-otp",
                { name, email }
            );

            console.log(res.data);

            alert("OTP sent successfully");

            navigate("/verifyOtp", {
                state: { email: email }
            });

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert(
                error.response?.data?.message || "OTP not sent"
            );
        }
    };

    return (
        <div>
            <form className="sendOtp" onSubmit={emailHandler}>

                <h2>Email Login</h2>

                <h3>Name:</h3>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                />

                <h3>Email:</h3>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <button type="submit">
                    Send OTP
                </button>

            </form>
        </div>
    );
};

export default SendOtp;
