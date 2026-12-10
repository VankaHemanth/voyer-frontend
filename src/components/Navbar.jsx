
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

    const [cartCount, setCartCount] = useState(0);

    const HandleCartCount = () => {

        if (cartCount < 5) {
            setCartCount(cartCount + 1);
        } else {
            alert("Cart is Full");
        }
    };

    return (
        <div className="navSection">

            <div className="title">
                <Link to="/">Small Basket</Link>
            </div>

            <div className="search">
                <input
                    type="text"
                    placeholder="Search Products"
                />

                <button>Search</button>
            </div>

            <div className="cart" onClick={HandleCartCount}>
                Cart ({cartCount})
            </div>

            <div className="auth">
                <Link to="/sendOtp">Login</Link>
            </div>

        </div>
    );
};

export default Navbar;
