import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Card, CardContent, Grid, Typography } from "@mui/material";

function KitchenOrderNotifications() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get("http://localhost:8080/api/orders");
        setOrders(response.data.filter(order => order.order_status === "PREPARING"));
      } catch (error) {
        console.error("Error fetching kitchen orders:", error);
      }
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const markOrderAsReady = async (orderId) => {
    try {
      await axios.put(`http://localhost:8080/api/orders/${orderId}/status`, { status: "READY" });
      setOrders(orders.filter(order => order.order_id !== orderId));
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  return (
    <Grid container spacing={3}>
      {orders.map(order => (
        <Grid item xs={12} sm={6} md={4} key={order.order_id}>
          <Card>
            <CardContent>
              <Typography variant="h6">Order #{order.order_id}</Typography>
              <Typography>Table: {order.table_number}</Typography>
              <Typography>Items: {order.items.join(", ")}</Typography>
              <Button 
                variant="contained" 
                color="primary" 
                onClick={() => markOrderAsReady(order.order_id)}
              >
                Mark as Ready
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default KitchenOrderNotifications;
