// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
//import "./PinPad.css";
import axios from "axios";
import {useNavigate} from "react-router-dom";


const PinPad = () => {
    const [pin, setPin] = useState("");
    const [role, setRole] = useState(null);
    const navigate = useNavigate();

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
  } /*else if (role == "Manager") { //Used to implement manager - can uncomment after merge.
    naviagte("/manager");
  } */ else {
    alert("Invalid Role");
  }
}

return (
    <div className="container-fluid pinpad-container">

        <h1>Staff Login</h1>
        <div className="pin-display">{pin.replace(/./g, "*")}</div>
        <div className="pinpad-buttons">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "*", 0, "#"].map((number) => (
                <button 
                    key = {number}
                    onClick={() => handleButtonClick(number.toString())}
                >
                    {number}
                </button>
            ))}
        </div>
        
        <div className="pinpadCE-buttons">
            <buttonCE onClick={() => handleButtonClick("clear")}>Clear</buttonCE>
            <buttonCE onClick={() => handleButtonClick("enter")}>Enter</buttonCE>
        </div>
    </div>
);
};


export default PinPad;

