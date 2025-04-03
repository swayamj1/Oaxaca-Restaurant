package com.example.arms.controller;

import com.example.arms.service.StaffPinChecker;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@CrossOrigin(origins = "*")


@RestController
@RequestMapping("/api/pin")
public class PinController {
  
  private StaffPinChecker staffPinChecker;
  
  @Autowired
  public PinController(StaffPinChecker staffPinChecker) {
    this.staffPinChecker = staffPinChecker;
  }
  
  @PostMapping("/check")
  public String checkPin(@RequestBody String pin) {
    System.out.println("Received PIN " + pin);
      String[] details = staffPinChecker.pinCheck(pin.trim());
      String role = details[0];
      if (role != null) {
          return role; // Return the staff role if PIN is valid
      } else {
          return "Invalid PIN"; // Return an error message if PIN is invalid
      }
  }
  
}

