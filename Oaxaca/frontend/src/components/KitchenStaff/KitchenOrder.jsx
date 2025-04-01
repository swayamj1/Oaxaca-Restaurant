import React, { useState, useEffect, useCallback } from 'react';
import { AccessTime as AccessTimeIcon, RestaurantMenu as MenuIcon } from '@mui/icons-material';
import axios from 'axios';
import {
  Box, Typography, Card, CardContent, Grid,
   Alert, Snackbar,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
  LinearProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Tooltip
} from '@mui/material';
import {
  Search as SearchIcon,
  Inventory as InventoryIcon,
  Warning as WarningIcon,
  FilterList as FilterListIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';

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

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:8080/api/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
      setSnackbar({ open: true, message: `Order #${orderId} marked as ${newStatus}`, severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Failed to update order status.', severity: 'error' });
    }
  }

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

 //
 
  
  
  
   return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <MenuIcon /> Order Notifications
      </Typography>

      {orders.length === 0 ? (
        <Alert severity="info">No orders for the kitchen.</Alert>
      ) : (
        <Grid container spacing={3}>
          {orders.map(order => (
            <Grid item xs={12} md={6} lg={4} key={order.orderId}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6">Order #{order.orderId}</Typography>
                  <Chip icon={<AccessTimeIcon />} label={order.status.replace('_', ' ')} sx={{ mb: 2 }} />
                  <Typography variant="body1">Table: {order.tableNumber}</Typography>
                  <ul>
                    {order.items.map((item, index) => (
                      <li key={index}>{item.quantity}x {item.menuItem?.name}</li>
                    ))}
                  </ul>
                  {order.status === 'CONFIRMED' && (
                    <Button variant="contained" color="primary" fullWidth onClick={() => handleUpdateStatus(order.orderId, 'IN_PROGRESS')}>
                      Confirm Availability
                    </Button>
                  )}
                  {order.status === 'IN_PROGRESS' && (
                    <Button variant="contained" color="success" fullWidth onClick={() => handleUpdateStatus(order.orderId, 'READY')}>
                      Mark as Ready
                    </Button>
                  )}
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