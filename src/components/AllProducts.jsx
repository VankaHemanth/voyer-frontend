
import React, { useState, useEffect } from "react";
import { getProducts } from "../../repo/api_path.js";
import "../../product.css";

const AllProducts = () => {

    const [products, setProducts] = useState([]);

    const productHandler = async () => {

        try {
            const res = await getProducts();

            console.log("Product data:", res.data);

            const productList = Array.isArray(res.data)
                ? res.data
                : res.data.products || [];

            setProducts(productList);

        } catch (error) {

            console.log(
                "Error:",
                error.response?.data || error.message
            );
        }
    };

    useEffect(() => {
        productHandler();
    }, []);

    return (
        <div className="productsContainer">

            <h2>All Products</h2>

            <div className="productsGrid">

                {products.map((product) => (

                    <div key={product._id} className="proSection">

                        <img
                            src={product.image}
                            alt={product.name}
                            className="productImage"
                            onError={(e) => {
                                e.target.style.display = "none";
                            }}
                        />

                        <h3>{product.name}</h3>

                        <p>{product.description}</p>

                        <p>Price: ₹{product.price}</p>

                        <button className="cartBtn">
                            Add to Cart
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default AllProducts;
