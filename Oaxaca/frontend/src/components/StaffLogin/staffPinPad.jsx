// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
//import "./PinPad.css";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import { Button, Box, Typography, Paper } from "@mui/material";



const PinPad = () => {
    const [pin, setPin] = useState("");
    const [role, setRole] = useState(null);
    const navigate = useNavigate();
    
    const buttonStyles = {
      margin: "10px",
      padding: "10px 20px",
      borderRadius: "8px",
      textTransform: "none",
    };


const handleButtonClick = (value) => {
    if(value === "enter") {
        handleLogin();
    } else if (value === "clear") {
        setPin("");
    } else {

        setPin((prevPin) => prevPin + value);

    }
};

const handleLogin = async () => {
  try {
          const response = await axios.post("http://localhost:8080/api/pin/check", pin, {
              headers: {"Content-Type": "text/plain"},
          });

          console.log("Backend Response:", response.data);
          if (response.data === "Invalid PIN") {
              alert("Invalid PIN. Please try again.");
          } else {
              setRole(response.data);
              redirectToDashboard(response.data);
          }
      } catch (error) {
          console.error("Error communicating with the backend:", error);
          alert("An error occurred while validating the PIN. Please try again.");
      } finally {
          setPin(""); // Clear the PIN
      }
};

const redirectToDashboard = (role) => {
  if (role == "Kitchen") {
    navigate("/KitchenStaff");
  } else if (role == "Waiter") {
    navigate("/waiter");
  } else if (role == "Manager") { //Used to implement manager - can uncomment after merge.
    navigate("/manager");
  } else {
    alert("Invalid Role");
  }
}

return (
  <Box 
    sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1D3557 0%, #457B9D 100%)', 
      display: 'flex', // Use flex to center everything
      justifyContent: 'center', // Center horizontally
      alignItems: 'center', // Center vertically
      px: 2
    }}
  >
  <Paper
      elevation={8}
      sx={{
          p: 4,
          borderRadius: 4,
          background: '#F1FAEE',
          border: '3px solid #F7B801',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          maxWidth: '450px',
          width: '100%',
      }}
  >

    <Typography variant="h3" gutterBottom sx={{ textAlign: 'center', marginBottom: '20px' }}>
      Staff Login
    </Typography>
        <div className="pin-display" style={{ marginTop: '20px', textAlign: 'center', fontSize: '24px', fontFamily: 'monospace', fontWeight: 'bold' }}>
            {pin.replace(/./g, "*")}
        </div>
        <Box display="grid" gridTemplateColumns="repeat(3, 1fr)" gap="10px">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "*", 0, "#"].map((number) => (
                <button 
                    key = {number}
                    variant="contained"
                    color="primary"
                    style={{
                        ...buttonStyles,
                        backgroundColor: "#1976d2",
                        color: "white",
                      }}
                    onClick={() => handleButtonClick(number.toString())}
                >
                    {number}
                </button>
            ))}
        </Box>
        
        <Box display="flex" justifyContent="space-between" marginTop="20px">
                <Button
                  variant="outlined"
                  color="secondary"
                  style={{
                      ...buttonStyles,
                      backgroundColor: "#1976d2",
                      color: "white",
                      width: '100%',
                        }}
                  onClick={() => handleButtonClick("clear")}
                >
                  Clear
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  style={{
                      ...buttonStyles,
                      backgroundColor: "#1976d2",
                      color: "white",
                      width: '100%',
                        }}
                  onClick={() => handleButtonClick("enter")}
                >
                  Enter
                </Button>
              </Box>
    </Paper>
    </Box>
);
};


export default PinPad;

