import React, { useEffect, useState } from "react";
import axios from 'axios';
import { 
    Grid, 
    Card, 
    CardContent, 
    Typography, 
    IconButton,
    Box,
    Button,
  } from '@mui/material';
  import { 
    TableRestaurant as TableIcon,
    NotificationsActive as HelpIcon,
    CheckCircle as ResolveIcon,
    ExitToApp as FreeIcon,
    Person as OccupyIcon,
  } from '@mui/icons-material';

function NotificationPanel () {
    const [readyOrders, setReadyOrders] = useState([]);

    useEffect(() => {
        const fetchReadyOrders = async () => {
            try {
                const response = await axios.get("http://localhost:8080/api/orders/ready");
                setReadyOrders(response.data);
            }catch (error) {
                console.error("Error fetching ready orders:", error);
            }
        };

        fetchReadyOrders();
        const interval = setInterval(fetchReadyOrders, 10000); //checks for ready orders every 10 secs
        return () => clearInterval(interval); //cleanup
    }, []);

    //POST request (marking order as delivered)
    const handleDeliveredOrders = async (orderId) => {
        try {
            await axios.post('http://localhost8080/api/orders/${orderId}/delivered');
            setReadyOrders(readyOrders.filter(order => orderId.id !== orderId));
        }catch (error) {
            console.error("Error marking order as picked up:", error);
        }
    };

    //display:
    

}

export default NotificationPanel;
