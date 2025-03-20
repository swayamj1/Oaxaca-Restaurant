import React, { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, Chip, CircularProgress, Alert, Snackbar } from '@mui/material';
import { AccessTime as AccessTimeIcon, Battery0Bar, RestaurantMenu as MenuIcon } from '@mui/icons-material';
import axios from 'axios';

const KitchenOrderTracker = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/orders');
      const kitchenOrders = response.data.filter(order => ['CONFIRMED', 'IN_PROGRESS'].includes(order.status));
      setOrders(kitchenOrders);
      setLoading(false);
    } catch (err) {
      setError('Failed to load orders. Please try again.');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
    const intervalId = setInterval(fetchOrders, 30000);
    return () => clearInterval(intervalId);
  }, [fetchOrders]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        Order Dashboard
      </Typography>

      {orders.length === 0 ? (
        <Alert severity="info">No orders for the kitchen.</Alert>
      ) : (
        <Grid container spacing={3}>
          {orders.map(order => (
            <Grid item xs={16} md={6} lg={4} key={order.orderId}>
              <Card elevation={2} sx ={{border: '2px solid black'}}>
                <CardContent sx = {{alignItems: 'center'}}>
                  <Typography variant="h6">Order #{order.orderId}</Typography>
                  <Chip icon={<AccessTimeIcon />} label={order.status.replace('_', ' ')} sx={{display:'flex',  justifyContent:'flex-end', justifySelf: "end"}} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
    
    
  );
  
  
  

};

export default KitchenOrderTracker;
