import React, { useState } from "react";
import MenuManager from "./MenuManager";
import { Button, Box, Typography } from "@mui/material";
import TableManager from "./TableManager";

const WaiterUI = () => {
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
        Waiter Dashboard
      </Typography>

      {/* Navigation Buttons */}
      <Box sx={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <Button
          variant="contained"
          color="primary"
          style={buttonStyles}
          onClick={() => handleNavigate("Tables")}
        >
          Manage Tables
        </Button>

        <Button
          variant="contained"
          color="primary"
          style={buttonStyles}
          onClick={() => handleNavigate("Update Menu")}
        >
          Update Menu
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
      </Box>

      {/* render based on active section */}
      {activeSection === "Tables" && <TableManager />}
      
      {activeSection === "Update Menu" && <MenuManager />}

      {activeSection === "Track Orders" && (
        <Box>
          <Typography variant="h6">Track Orders Section</Typography>
          {/* content for Track Orders go here */}
        </Box>
      )}

      {activeSection === "Notifications" && (
        <Box>
          <Typography variant="h6">Notifications Section</Typography>
          {/* content for Notifications go here */}
        </Box>
      )}
    </Box>
  );
};

export default WaiterUI;
