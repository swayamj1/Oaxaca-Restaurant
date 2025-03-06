import React, { useState } from "react";
import { Button, Box, Typography } from "@mui/material";
import KitchenOrderNotifications from "./KitchenOrderNotifications";

const KitchenStaffUI = () => {
  // Define styles for buttons
  const buttonStyles = {
    margin: "10px",
    padding: "10px 20px",
    borderRadius: "8px",
    textTransform: "none",
  };

  // State to track the active section
  const [activeSection, setActiveSection] = useState("Tables");

  // Handle navigation between sections
  const handleNavigate = (section) => {
    setActiveSection(section);
  };

  return (
    <Box sx={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Kitchen Staff Dashboard
      </Typography>

      {/* Navigation Buttons */}
      <Box sx={{ marginBottom: "20px", display: "flex", gap: "10px" }}>

      <Button
          variant="contained"
          color="primary"
          style={buttonStyles}
          onClick={() => handleNavigate("Confirm Orders")}
       >
         Confirm Orders
      </Button>
        <Button
          variant="contained"
          color="primary"
          style={buttonStyles}
          onClick={() => handleNavigate("Track Orders")}
        >
          Track Orders
        </Button>

        <Button
          variant="contained"
          color="primary"
          style={buttonStyles}
          onClick={() => handleNavigate("Notifications")}
        >
          Notifications
        </Button>

        <Button
          variant="contained"
          color="primary"
          style={buttonStyles}
          onClick={() => handleNavigate("Order Notifications")}
        >
          Order Notifications
        </Button>
      
      </Box>

      {activeSection === "Confirm Orders" && (
              <Box>
                <Typography variant="h6">Confirm Orders</Typography>
              </Box>
            )}

      {activeSection === "Track Orders" && (
        <Box>
          <Typography variant="h6">Track Orders</Typography>
        </Box>
      )}

      {activeSection === "Notifications" && (
        <Box>
          <Typography variant="h6">Notifications</Typography>
        </Box>
      )}

      {activeSection === "Order Notifications" && <KitchenOrderNotifications />}
    </Box>
  );
};

  export default KitchenStaffUI;
