package com.example.arms.service;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.InputStream;
import org.springframework.stereotype.Service;

@Service
public class StaffPinChecker {

    private static final String STAFF_PIN_FILE_PATH = "staffPins.txt"; // File in resources folder

    public String[] pinCheck(String pin) {
        System.out.println("Reading PINs from file: " + STAFF_PIN_FILE_PATH);
        try (InputStream inputStream = getClass().getClassLoader().getResourceAsStream(STAFF_PIN_FILE_PATH);
             BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream))) {

            if (inputStream == null) {  // Added null check for file presence
                System.out.println("File not found in resources folder");
                return null;
            }

            String line;
            while ((line = reader.readLine()) != null) {
                String[] split = line.split(",");
                if (split.length != 3) {
                    continue; // Skip invalid lines in folder.
                }
                String staffPin = split[0].trim();
                String staffRole = split[1].trim();
                String staffName = split[2].trim();
                
                String[] staffDetails = {staffRole, staffName}; //Role and name as an array.

                if (staffPin.equals(pin)) {
                    return staffDetails; // Found a matching PIN, returns the role (Kitchen, Waiter, Manager) and name.
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }

        return null; // PIN not found in the file.
    }
}


