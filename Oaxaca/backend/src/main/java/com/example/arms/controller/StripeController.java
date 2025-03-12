package com.example.arms.controller;

import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;
import javax.management.RuntimeErrorException;



@RestController
@RequestMapping("/api/payment")
public class StripeController {

    @PostMapping("/create-payment-intent")
    public Map<String, Object> createPaymentIntent(@RequestBody Map<String, Object> data) {
        try {
            long amount = ((Number) data.get("amount")).longValue();
            PaymentIntentCreateParams params = PaymentIntentCreateParams.builder().setAmount(amount).setCurrency("gbp").build();
            PaymentIntent intent = PaymentIntent.create(params);

            Map<String, Object> response = new HashMap<>();
            response.put("clientSecret", intent.getClientSecret());
            return response;
        
        } catch (Exception e) {
            throw new RuntimeException("Payment failed: ", e);
        }
    }   

}
