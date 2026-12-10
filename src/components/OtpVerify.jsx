
import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const OtpVerify = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");

    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        if (!email) {
            alert("Email not found. Please login again.");
            navigate("/sendOtp");
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:3000/email/verify-otp",
                { email, otp }
            );

            console.log("Response:", res.data);

            alert("Login Successfully!");

            navigate("/products", { replace: true });

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "OTP verification failed"
            );
        }
    };

    return (
        <div>
            <form onSubmit={handleVerifyOtp}>

                <h2>OTP Verification</h2>

                <h3>Email:</h3>
                <input
                    type="email"
                    value={email}
                    readOnly
                />

                <h3>Enter OTP:</h3>
                <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    required
                />

                <button type="submit">
                    Verify OTP
                </button>

            </form>
        </div>
    );
};

export default OtpVerify;
