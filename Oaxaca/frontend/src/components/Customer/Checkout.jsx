import React from "react";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Checkout</h1>
            <p>Payment processing will be implemented here.</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default Checkout;
