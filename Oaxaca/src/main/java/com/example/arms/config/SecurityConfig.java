package com.example.arms.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.Customizer;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())  // Disable CSRF for now (development only)
            .cors(Customizer.withDefaults())  // Enable CORS
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/**", "/ws/**", "/h2-console/**").permitAll()  // Allow all requests for now
                .anyRequest().authenticated()
            )
            .headers(headers -> headers.frameOptions().disable());  // For H2 console

        return http.build();
    }
} 