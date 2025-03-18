import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import "/Checkout.css"; 

console.log("Stripe Public Key:", import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
console.log("Environment Variables:", import.meta.env); // debug log

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements) { 
            console.error("Stripe.js has not loaded yet.");
            return;
        }    

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: "http://localhost:5173/customer/order-confirmation" // Redirect after payment
            }
        });

        if (error) {
            console.error("Payment error:", error.message);
        } else {
            console.log("Payment successful:", paymentIntent);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="payment-form">
            <PaymentElement />
            <button type="submit" className="submit-button" disabled={!stripe}>Pay</button>
        </form>
    );
};

const Checkout = () => {
    const [clientSecret, setClientSecret] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/api/payment/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: 5000 }) // Amount in cents (5000 = $50)
        })
            .then((res) => res.json())
            .then((data) => {
                console.log("Client Secret received:", data.clientSecret);
                if (data.clientSecret) {
                    setClientSecret(data.clientSecret);
                } else {
                    console.error("No clientSecret received!", data);
                }
            })
            .catch((err) => console.error("Error fetching client secret:", err));
    }, []);

    const options = clientSecret ? { clientSecret } : null;

    return (
        <div className="checkout-container">
            <h1 className="checkout-title">Checkout</h1>
            {clientSecret ? (
                <Elements stripe={stripePromise} options={options}>
                    <CheckoutForm />
                </Elements>
            ) : (
                <p>Loading payment options...</p>
            )}
        </div>
    );
};

export default Checkout;
