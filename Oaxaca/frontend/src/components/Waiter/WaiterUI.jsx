// WaiterUI.jsx
import React, { useState, useEffect } from "react";
import { Button, Box, Typography, Badge } from "@mui/material";
import TableManager from "./TableManager";
import MenuManager from "./MenuManager";
import OrderTracker from "./OrderTracker";
import NotificationCenter from "./NotificationCenter";
import SuggestionScreen from "./SuggestionScreen";
import axios from "axios";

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
  // State to track help requests count for badge
  const [helpRequestsCount, setHelpRequestsCount] = useState(0);
  // NEW: State to store which order ID we want to suggest items for
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    const fetchHelpRequests = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/tables");
        const tablesNeedingHelp = response.data.filter(
          (table) => table.status === "NEEDS_HELP"
        );
        setHelpRequestsCount(tablesNeedingHelp.length);
      } catch (error) {
        console.error("Error fetching help requests:", error);
      }
    };

    fetchHelpRequests();

    // Poll for help requests every 10 seconds
    const intervalId = setInterval(() => {
      fetchHelpRequests();
    }, 10000);

    return () => clearInterval(intervalId);
  }, []);

  // Handle navigation between sections
  const handleNavigate = (section) => {
    setActiveSection(section);
  };

  // Callback to open the SuggestionScreen for a specific order ID
  const handleOpenSuggestions = (orderId) => {
    setSelectedOrderId(orderId);
    setActiveSection("Suggest Items");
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
          <Badge badgeContent={helpRequestsCount} color="error" sx={{ mr: 1 }}>
            Notifications
          </Badge>
        </Button>
      </Box>

      {/* Render based on active section */}
      {activeSection === "Tables" && <TableManager />}
      {activeSection === "Update Menu" && <MenuManager />}
      {activeSection === "Track Orders" && (
        // Pass the callback down so OrderTracker can trigger the SuggestionScreen
        <OrderTracker onSuggestItems={handleOpenSuggestions} />
      )}
      {activeSection === "Notifications" && <NotificationCenter />}

      {/* Conditionally render SuggestionScreen */}
      {activeSection === "Suggest Items" && selectedOrderId && (
        <SuggestionScreen
          orderId={selectedOrderId}
          // On "Back", return to the Track Orders view
          onBack={() => handleNavigate("Track Orders")}
        />
      )}
    </Box>
  );
};

export default WaiterUI;
