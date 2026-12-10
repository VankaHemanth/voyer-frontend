
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import AllProducts from "./components/AllProducts";
import SendOtp from "./components/sendOtp";
import OtpVerify from "./components/OtpVerify";

const App = () => {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Navigate to="/sendOtp" />} />

                <Route path="/sendOtp" element={<SendOtp />} />

                <Route path="/verifyOtp" element={<OtpVerify />} />

                <Route path="/products" element={<AllProducts />} />
            </Routes>
        </>
    );
};

export default App;
