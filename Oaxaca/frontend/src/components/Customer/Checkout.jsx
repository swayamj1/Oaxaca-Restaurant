import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import "/Checkout.css"; 

console.log("Stripe Public Key:", import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
console.log("Environment Variables:", import.meta.env); // debug log

/** 
 * Load the Stripe object using the public key from environment variables. 
 * This promise will be passed to the Elements provider. 
 */
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

/**
 * CheckoutForm manages the payment form submission to Stripe.
 * Uses Stripe.js and Elements to confirm a payment.
 *
 * @component
 * @returns {JSX.Element} The payment form for Stripe checkout.
 */
const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();

    /**
     * Handles the payment form submission.
     * Prevents default form behavior and attempts to confirm payment via Stripe API.
     *
     * @param {Event} event - The form submission event.
     * @async
     */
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

/**
 * Checkout component handles initializing Stripe and managing the payment process.
 * Fetches a client secret from the backend and provides the payment form.
 *
 * @component
 * @returns {JSX.Element} The checkout page with Stripe Elements.
 */
const Checkout = () => {
    /** @state {string} clientSecret - The client secret required for Stripe transactions */
    const [clientSecret, setClientSecret] = useState("");

    /**
     * Fetches the client secret from backend when the component mounts.
     * The client secret is required to process payments through Stripe.
     */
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
