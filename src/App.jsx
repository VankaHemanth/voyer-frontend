
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import SideBar from "./components/SideBar";
import AllProducts from "./components/AllProducts";
import SendOtp from "./components/sendOtp";
import OtpVerify from "./components/OtpVerify";

const App = () => {
    return (
        <>
            <Routes>

                <Route path="/" element={<Navigate to="/sendOtp" />} />

                <Route path="/sendOtp" element={<SendOtp />} />

                <Route path="/verifyOtp" element={<OtpVerify />} />

                <Route
                    path="/dashboard"
                    element={
                        <>
                            <SideBar />
                            <h1>Welcome to Dashboard</h1>
                        </>
                    }
                />

                <Route
                    path="/products"
                    element={
                        <>
                            <SideBar />
                            <AllProducts />
                        </>
                    }
                />

            </Routes>
        </>
    );
};

export default App;
