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
import RestaurantIcon from "@mui/icons-material/Restaurant";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

function KitchenNotificationPanel () {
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
            await axios.post('http://localhost:8080/api/orders/${orderId}/delivered');
            setReadyOrders(readyOrders.filter(order => order.order_id !== orderId));
        }catch (error) {
            console.error("Error marking order as picked up:", error);
        }
    };

    //display:
    return (
        <Box sx={{ padding: "20px" }}>
          <Typography variant="h5" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <RestaurantIcon />
            Ready Orders
          </Typography>
    
          <Grid container spacing={3}>
            {readyOrders.map((order) => (
              <Grid item xs={12} sm={6} md={4} key={order.order_id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" component="div" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <RestaurantIcon />
                      Order #{order.order_id}
                    </Typography>
                    <Typography color="text.secondary">
                      Table: {order.tableNumber}
                    </Typography>
                    <Typography sx={{ my: 1 }}>
                      Items: {order.items.join(", ")}
                    </Typography>
                    <Box sx={{ mt: 2, display: "flex", gap: "0.5rem" }}>
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<CheckCircleIcon />}
                        onClick={() => handleDeliveredOrders(order.id)}
                        size="small"
                      >
                        Mark as Delivered
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      );
    

}

export default KitchenNotificationPanel;
