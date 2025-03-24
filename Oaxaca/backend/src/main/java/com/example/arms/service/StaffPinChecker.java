package com.example.arms.service;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.InputStream;
import org.springframework.stereotype.Service;

@Service
public class StaffPinChecker {

    // Changed file path to reference resources folder correctly
    private static final String STAFF_PIN_FILE_PATH = "staffPins.txt"; // File in resources folder

    public String pinCheck(String pin) {
        System.out.println("Reading PINs from file: " + STAFF_PIN_FILE_PATH);

        // Changed to use ClassLoader to load the file as a resource
        try (InputStream inputStream = getClass().getClassLoader().getResourceAsStream(STAFF_PIN_FILE_PATH);
             BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream))) {

            if (inputStream == null) {  // Added null check for file presence
                System.out.println("File not found in resources folder");
                return null;
            }

            String line;
            while ((line = reader.readLine()) != null) {
                String[] split = line.split(",");
                if (split.length != 2) {
                    continue; // Skip invalid lines
                }
                String staffPin = split[0].trim();
                String staffRole = split[1].trim();

                if (staffPin.equals(pin)) {
                    return staffRole; // Found a matching PIN, return the role
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }

        return null; // PIN not found in the file
    }
}


