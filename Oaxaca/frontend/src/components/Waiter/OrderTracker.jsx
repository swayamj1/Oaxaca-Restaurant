import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
  Alert,
  Snackbar
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  AccessTime as AccessTimeIcon,
  RestaurantMenu as MenuIcon,
  LocalDining as DiningIcon
} from '@mui/icons-material';
import axios from 'axios';

const OrderTracker = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [selectedTableNumber, setSelectedTableNumber] = useState(null);

  // Fetch all orders
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/orders');
      // Sort orders by creation date (newest first) and filter out completed/cancelled orders if needed
      const sortedOrders = response.data.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
      setOrders(sortedOrders);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders. Please try again.');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
    
    // Set up polling to refresh orders every 30 seconds
    const intervalId = setInterval(() => {
      fetchOrders();
    }, 30000);
    
    return () => clearInterval(intervalId);
  }, [fetchOrders]);

  // Handle order status update
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:8080/api/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
      setSnackbar({
        open: true,
        message: `Order #${orderId} status updated to ${newStatus}`,
        severity: 'success'
      });
    } catch (err) {
      console.error('Error updating order status:', err);
      setSnackbar({
        open: true,
        message: `Failed to update order status: ${err.message || 'Unknown error'}`,
        severity: 'error'
      });
    }
  };

  // Handle order cancellation
  const handleCancelOrder = async (orderId) => {
    try {
      await axios.put(`http://localhost:8080/api/orders/${orderId}/cancel`);
      fetchOrders();
      setSnackbar({
        open: true,
        message: `Order #${orderId} has been cancelled`,
        severity: 'success'
      });
    } catch (err) {
      console.error('Error cancelling order:', err);
      setSnackbar({
        open: true,
        message: `Failed to cancel order: ${err.message || 'Unknown error'}`,
        severity: 'error'
      });
    }
  };

  // Handle flush order history for a table
  const handleFlushOrderHistory = async (tableNumber) => {
    try {
      const response = await axios.post(`http://localhost:8080/api/orders/table/${tableNumber}/flush`);
      fetchOrders();
      setSnackbar({
        open: true,
        message: response.data.message || `Order history for Table ${tableNumber} has been deleted`,
        severity: 'success'
      });
    } catch (err) {
      console.error('Error flushing order history:', err);
      setSnackbar({
        open: true,
        message: `Failed to delete order history: ${err.message || 'Unknown error'}`,
        severity: 'error'
      });
    }
  };

  // Open confirmation dialog
  const openConfirmDialog = (order, action) => {
    setSelectedOrder(order);
    setConfirmAction(action);
    setConfirmDialogOpen(true);
  };

  // Open flush confirmation dialog
  const openFlushConfirmDialog = (tableNumber) => {
    setSelectedTableNumber(tableNumber);
    setConfirmAction('flush');
    setConfirmDialogOpen(true);
  };

  // Handle confirmation dialog close
  const handleConfirmDialogClose = (confirmed) => {
    setConfirmDialogOpen(false);
    
    if (confirmed) {
      if (confirmAction === 'accept' && selectedOrder) {
        handleUpdateStatus(selectedOrder.orderId, 'CONFIRMED');
      } else if (confirmAction === 'cancel' && selectedOrder) {
        handleCancelOrder(selectedOrder.orderId);
      } else if (confirmAction === 'flush' && selectedTableNumber) {
        handleFlushOrderHistory(selectedTableNumber);
      }
    }
  };

  // Get status chip based on order status
  const getStatusChip = (status) => {
    if (!status) return null;
    
    const statusMap = {
      'PENDING': { icon: <AccessTimeIcon />, label: 'Pending', color: '#FF9800', bgcolor: '#FFF3E0' },
      'CONFIRMED': { icon: <CheckCircleIcon />, label: 'Confirmed', color: '#4CAF50', bgcolor: '#E8F5E9' },
      'IN_PROGRESS': { icon: <DiningIcon />, label: 'In Progress', color: '#2196F3', bgcolor: '#E3F2FD' },
      'READY': { icon: <CheckCircleIcon />, label: 'Ready', color: '#4CAF50', bgcolor: '#E8F5E9' },
      'DELIVERED': { icon: <CheckCircleIcon />, label: 'Delivered', color: '#4CAF50', bgcolor: '#E8F5E9' },
      'CANCELLED': { icon: <CancelIcon />, label: 'Cancelled', color: '#F44336', bgcolor: '#FFEBEE' }
    };
    
    const statusInfo = statusMap[status] || { icon: <AccessTimeIcon />, label: status, color: '#757575', bgcolor: '#F5F5F5' };
    
    return (
      <Chip
        icon={statusInfo.icon}
        label={statusInfo.label}
        sx={{
          color: statusInfo.color,
          bgcolor: statusInfo.bgcolor,
          fontWeight: 'medium',
          '& .MuiChip-icon': {
            color: statusInfo.color
          }
        }}
      />
    );
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Add this function near the top of the component, after the other utility functions
  const calculateOrderTotal = (order) => {
    // If order has a valid totalPrice, use it
    if (order.totalPrice && order.totalPrice > 0) {
      console.log(`Using order.totalPrice: ${order.totalPrice}`);
      return order.totalPrice.toFixed(2);
    }
    
    // Otherwise calculate from items
    if (order.items && order.items.length > 0) {
      console.log('Calculating from items:', order.items);
      
      // First try using the totalPrice property of each item
      const total = order.items.reduce((sum, item) => {
        // Try to use item.totalPrice first, then fall back to price * quantity
        const itemTotal = item.totalPrice || (item.price * item.quantity) || 0;
        console.log(`Item: ${item.menuItem?.name}, Price: ${item.price}, Quantity: ${item.quantity}, Total: ${itemTotal}`);
        return sum + itemTotal;
      }, 0);
      
      console.log(`Calculated total: ${total}`);
      return total.toFixed(2);
    }
    
    return '0.00';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
        <Button 
          variant="contained" 
          onClick={fetchOrders}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <MenuIcon />
        Order Management
      </Typography>

      {/* Add a section for table-specific actions */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>Table Actions</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {/* Get unique table numbers from orders */}
          {[...new Set(orders.map(order => order.tableNumber))].map(tableNumber => (
            <Button
              key={tableNumber}
              variant="outlined"
              color="error"
              onClick={() => openFlushConfirmDialog(tableNumber)}
              startIcon={<CancelIcon />}
            >
              Delete Table {tableNumber} History
            </Button>
          ))}
        </Box>
      </Box>

      {orders.length === 0 ? (
        <Alert severity="info">No orders found</Alert>
      ) : (
        <Grid container spacing={3}>
          {orders.map((order) => (
            <Grid item xs={12} md={6} lg={4} key={order.orderId}>
              <Card 
                elevation={2}
                sx={{ 
                  height: '100%',
                  borderLeft: `4px solid ${
                    order.status === 'PENDING' ? '#FF9800' :
                    order.status === 'CONFIRMED' ? '#4CAF50' :
                    order.status === 'IN_PROGRESS' ? '#2196F3' :
                    order.status === 'READY' ? '#4CAF50' :
                    order.status === 'DELIVERED' ? '#4CAF50' :
                    order.status === 'CANCELLED' ? '#F44336' : '#757575'
                  }`
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      Order #{order.orderId}
                    </Typography>
                    {getStatusChip(order.status)}
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Table: {order.tableNumber}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Placed: {formatDate(order.createdAt)}
                  </Typography>
                  
                  <Divider sx={{ my: 1.5 }} />
                  
                  <Typography variant="subtitle2" sx={{ mt: 1.5, mb: 1 }}>
                    Items:
                  </Typography>
                  
                  <List dense disablePadding>
                    {order.items && order.items.map((item, index) => (
                      <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                        <ListItemText 
                          primary={`${item.quantity}x ${item.menuItem ? item.menuItem.name : 'Unknown Item'}`}
                          secondary={item.specialInstructions ? `Note: ${item.specialInstructions}` : null}
                        />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Divider sx={{ my: 1.5 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Total:
                    </Typography>
                    <Typography variant="subtitle1" fontWeight="bold">
                      £{calculateOrderTotal(order)}
                    </Typography>
                  </Box>
                  
                  {/* Action buttons based on order status */}
                  {order.status === 'PENDING' && (
                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                      <Button 
                        variant="contained" 
                        color="success"
                        fullWidth
                        onClick={() => openConfirmDialog(order, 'accept')}
                      >
                        Accept
                      </Button>
                      <Button 
                        variant="outlined" 
                        color="error"
                        fullWidth
                        onClick={() => openConfirmDialog(order, 'cancel')}
                      >
                        Cancel
                      </Button>
                    </Box>
                  )}
                  
                  {order.status === 'CONFIRMED' && (
                    <Button 
                      variant="contained" 
                      color="primary"
                      fullWidth
                      sx={{ mt: 2 }}
                      onClick={() => handleUpdateStatus(order.orderId, 'IN_PROGRESS')}
                    >
                      Mark In Progress
                    </Button>
                  )}
                  
                  {order.status === 'IN_PROGRESS' && (
                    <Button 
                      variant="contained" 
                      color="success"
                      fullWidth
                      sx={{ mt: 2 }}
                      onClick={() => handleUpdateStatus(order.orderId, 'READY')}
                    >
                      Mark Ready
                    </Button>
                  )}
                  
                  {order.status === 'READY' && (
                    <Button 
                      variant="contained" 
                      color="success"
                      fullWidth
                      sx={{ mt: 2 }}
                      onClick={() => handleUpdateStatus(order.orderId, 'DELIVERED')}
                    >
                      Mark Delivered
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      
      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialogOpen}
        onClose={() => handleConfirmDialogClose(false)}
      >
        <DialogTitle>
          {confirmAction === 'accept' ? 'Accept Order' : 
           confirmAction === 'cancel' ? 'Cancel Order' : 
           'Delete Order History'}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {confirmAction === 'accept' 
              ? `Are you sure you want to accept Order #${selectedOrder?.orderId}?`
              : confirmAction === 'cancel'
              ? `Are you sure you want to cancel Order #${selectedOrder?.orderId}? This action cannot be undone.`
              : `Are you sure you want to delete all order history for Table ${selectedTableNumber}? This will permanently remove all orders and cannot be undone.`
            }
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleConfirmDialogClose(false)}>
            No
          </Button>
          <Button 
            onClick={() => handleConfirmDialogClose(true)} 
            color={confirmAction === 'accept' ? 'success' : 'error'}
            variant="contained"
            autoFocus
          >
            Yes
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default OrderTracker; 