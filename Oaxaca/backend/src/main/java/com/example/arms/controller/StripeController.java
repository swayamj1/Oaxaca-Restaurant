package com.example.arms.controller;
import com.stripe.Stripe;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;
import org.springframework.beans.factory.annotation.Value;
import jakarta.annotation.PostConstruct;

/**
 * REST Controller for handling Stripe payment-related operations.
 * 
 * This controller provides an endpoint for creating Stripe payment intents,
 * facilitating secure payment processing within the application.
 */
@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "*")
public class StripeController {
    /**
     * Stripe secret key retrieved from application configuration.
     * Used to authenticate API requests to Stripe.
     */
    @Value("${stripe.secret.key}")
    private String stripeSecretKey;

    /**
     * Initializes the Stripe API key after the bean is constructed.
     * 
     * This method is called automatically after dependency injection,
     * setting up the Stripe API with the configured secret key.
     */
    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeSecretKey;
    }

    /**
     * Creates a Stripe Payment Intent for processing a payment.
     * 
     * This endpoint generates a payment intent with the specified amount
     * and returns a client secret for frontend payment confirmation.
     *
     * @param data A map containing payment information, including the amount
     * @return A map containing the client secret for the payment intent
     * @throws RuntimeException if payment intent creation fails
     */
    @PostMapping("/create-payment-intent")
    public Map<String, Object> createPaymentIntent(@RequestBody Map<String, Object> data) {
        try {
            long amount = ((Number) data.get("amount")).longValue();
            PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(amount)
                .setCurrency("gbp")
                .build();
            PaymentIntent intent = PaymentIntent.create(params);
            
            Map<String, Object> response = new HashMap<>();
            response.put("clientSecret", intent.getClientSecret());
            return response;
        } catch (Exception e) {
            throw new RuntimeException("Payment failed: ", e);
        }
    }
}