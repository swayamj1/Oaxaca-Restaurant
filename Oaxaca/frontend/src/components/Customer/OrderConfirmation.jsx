import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Paper, 
  Divider, 
  Button, 
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Chip,
  Grid,
  Snackbar,
  Alert,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  CheckCircle as CheckCircleIcon,
  ArrowBack as ArrowBackIcon,
  AccessTime as AccessTimeIcon,
  HourglassEmpty as PendingIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [estimatedTime, setEstimatedTime] = useState(null);
  const [tableNumber, setTableNumber] = useState('');
  const [showHelpMessage, setShowHelpMessage] = useState(false);
  const [orderId, setOrderId] = useState(null);

  // Check if table number is stored
  useEffect(() => {
    const storedTableNumber = localStorage.getItem('tableNumber');
    if (!storedTableNumber) {
      navigate('/customer');
    } else {
      setTableNumber(storedTableNumber);
    }
  }, [navigate]);

  // Get order ID from location state or fetch most recent order
  useEffect(() => {
    const fetchOrderData = async () => {
      try {
        let fetchedOrderId;
        
        // If order ID is passed via location state
        if (location.state && location.state.orderId) {
          fetchedOrderId = location.state.orderId;
        } else {
          // Otherwise fetch most recent order for the table
          console.log(`Fetching recent order for table ${tableNumber}`);
          const recentOrderResponse = await axios.get(`http://localhost:8080/api/orders/table/${tableNumber}/recent`);
          if (recentOrderResponse.data) {
            fetchedOrderId = recentOrderResponse.data.orderId;
            console.log(`Found recent order with ID: ${fetchedOrderId}`);
          } else {
            throw new Error('No recent order found');
          }
        }
        
        setOrderId(fetchedOrderId);
        
        // Fetch order details
        console.log(`Fetching details for order ${fetchedOrderId}`);
        const orderResponse = await axios.get(`http://localhost:8080/api/orders/${fetchedOrderId}`);
        setOrder(orderResponse.data);
        
        // Set estimated time (20-30 minutes from now)
        const now = new Date();
        const minTime = new Date(now.getTime() + 20 * 60000);
        const maxTime = new Date(now.getTime() + 30 * 60000);
        setEstimatedTime({ min: minTime, max: maxTime });
        
        setLoading(false);
        setRefreshing(false);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Unable to load order details. Please try again.');
        setLoading(false);
        setRefreshing(false);
      }
    };

    if (tableNumber) {
      fetchOrderData();
    }
  }, [location.state, tableNumber, navigate, refreshing]);

  // Request waiter help
  const requestHelp = async () => {
    try {
      console.log(`Requesting help for table ${tableNumber}`);
      await axios.post('http://localhost:8080/api/help-requests', { 
        tableNumber,
        requestType: 'Assistance'
      });
      setShowHelpMessage(true);
    } catch (err) {
      console.error('Error requesting help:', err);
      setError('Failed to request help. Please try again.');
    }
  };

  // Return to menu
  const backToMenu = () => {
    navigate('/customer/menu');
  };

  // Refresh order status
  const refreshOrderStatus = () => {
    setRefreshing(true);
  };

  // Get status chip based on order status
  const getStatusChip = (status) => {
    if (!status) return null;
    
    const statusMap = {
      'PENDING': { icon: <PendingIcon />, label: 'Order Pending', color: colors.accent },
      'CONFIRMED': { icon: <CheckCircleIcon />, label: 'Order Confirmed', color: colors.secondary },
      'IN_PROGRESS': { icon: <AccessTimeIcon />, label: 'In Progress', color: '#FF9800' },
      'READY': { icon: <CheckCircleIcon />, label: 'Ready to Serve', color: '#4CAF50' },
      'DELIVERED': { icon: <CheckCircleIcon />, label: 'Delivered', color: '#4CAF50' },
      'CANCELLED': { icon: <PendingIcon />, label: 'Cancelled', color: '#F44336' }
    };
    
    const statusInfo = statusMap[status] || { icon: <PendingIcon />, label: status, color: colors.accent };
    
    return (
      <Chip
        icon={statusInfo.icon}
        label={statusInfo.label}
        sx={{
          bgcolor: statusInfo.color,
          color: 'white',
          fontWeight: 'bold',
          fontSize: '0.875rem',
          py: 0.5,
        }}
      />
    );
  };

  // Add these functions near the top of the component, after other utility functions
  const calculateSubtotal = (order) => {
    if (!order || !order.items || order.items.length === 0) return '0.00';
    
    const subtotal = order.items.reduce((sum, item) => {
      // Try to use item.totalPrice first, then fall back to price * quantity
      const itemTotal = item.totalPrice || (item.price * item.quantity) || 0;
      return sum + itemTotal;
    }, 0);
    
    return subtotal.toFixed(2);
  };

  const calculateServiceFee = (order) => {
    // Service fee is typically 10% of subtotal
    const subtotal = parseFloat(calculateSubtotal(order));
    const serviceFee = subtotal * 0.1;
    return serviceFee.toFixed(2);
  };

  const calculateTotal = (order) => {
    if (order?.totalPrice && order.totalPrice > 0) {
      return order.totalPrice.toFixed(2);
    }
    
    const subtotal = parseFloat(calculateSubtotal(order));
    const serviceFee = parseFloat(calculateServiceFee(order));
    return (subtotal + serviceFee).toFixed(2);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Box sx={{ pt: 5, pb: 8, textAlign: 'center' }}>
          <Typography variant="h5" color="error" gutterBottom>
            {error}
          </Typography>
          <Button 
            variant="contained" 
            onClick={backToMenu}
            startIcon={<ArrowBackIcon />}
            sx={{ 
              mt: 3,
              bgcolor: colors.primary,
              '&:hover': {
                bgcolor: '#c52a36',
              },
            }}
          >
            Back to Menu
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ pt: 3, pb: 8 }}>
        {/* Header with confirmation icon */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <CheckCircleIcon 
            sx={{ 
              fontSize: 80, 
              color: colors.accent,
              mb: 2
            }}
          />
          <Typography 
            variant="h4" 
            component="h1"
            sx={{ 
              color: colors.dark, 
              fontWeight: 'bold' 
            }}
          >
            Order Confirmed!
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Table {tableNumber} • Order #{order?.orderId || ''}
          </Typography>
        </Box>

        {/* Order details card */}
        <Paper 
          elevation={3}
          sx={{ 
            p: 3, 
            mb: 4,
            borderRadius: 2,
            bgcolor: colors.light,
          }}
        >
          {/* Order status with refresh button */}
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {getStatusChip(order?.status)}
            <Tooltip title="Refresh order status">
              <IconButton 
                onClick={refreshOrderStatus} 
                disabled={refreshing}
                sx={{ color: colors.secondary }}
              >
                {refreshing ? <CircularProgress size={24} /> : <RefreshIcon />}
              </IconButton>
            </Tooltip>
          </Box>
          
          {/* Estimated time */}
          {estimatedTime && (
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  fontWeight: 'bold',
                  color: colors.dark,
                  mb: 0.5
                }}
              >
                <AccessTimeIcon sx={{ mr: 1 }} />
                Estimated Wait Time
              </Typography>
              <Typography variant="body1">
                Your food will be ready in approximately 20-30 minutes.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {estimatedTime.min.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {estimatedTime.max.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Typography>
            </Box>
          )}
          
          <Divider sx={{ my: 2 }} />
          
          {/* Order items */}
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 'bold',
              color: colors.dark,
              mb: 1.5
            }}
          >
            Order Summary
          </Typography>
          
          <List sx={{ mb: 2, width: '100%' }} disablePadding>
            {order?.items?.map((item, index) => (
              <ListItem 
                key={index}
                disablePadding
                sx={{ 
                  py: 1,
                  borderBottom: index < order.items.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none'
                }}
              >
                <ListItemText
                  primary={`${item.quantity}x ${item.menuItem ? item.menuItem.name : 'Unknown Item'}`}
                  secondary={item.specialRequests ? `Note: ${item.specialRequests}` : null}
                />
                <Typography sx={{ fontWeight: 'medium' }}>
                  £{(item.price * item.quantity).toFixed(2)}
                </Typography>
              </ListItem>
            ))}
          </List>
          
          <Divider sx={{ my: 2 }} />
          
          {/* Total */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>Subtotal</Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              £{calculateSubtotal(order)}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="body2" color="text.secondary">Service Fee</Typography>
            <Typography variant="body2" color="text.secondary">
              £{calculateServiceFee(order)}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Total</Typography>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              £{calculateTotal(order)}
            </Typography>
          </Box>
        </Paper>
        
        {/* Action buttons */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Button 
              fullWidth
              variant="outlined" 
              onClick={requestHelp}
              sx={{ 
                py: 1.5,
                borderColor: colors.secondary,
                color: colors.secondary,
                '&:hover': {
                  borderColor: colors.secondary,
                  backgroundColor: 'rgba(69, 123, 157, 0.1)',
                },
              }}
            >
              Request Help
            </Button>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button 
              fullWidth
              variant="contained" 
              onClick={backToMenu}
              startIcon={<ArrowBackIcon />}
              sx={{ 
                py: 1.5,
                bgcolor: colors.primary,
                '&:hover': {
                  bgcolor: '#c52a36',
                },
              }}
            >
              Back to Menu
            </Button>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button 
              fullWidth
              variant="contained" 
              onClick={() => navigate("/customer/checkout")}
              sx={{ 
                py: 1.5,
                bgcolor: colors.success,
                '&:hover': {
                  bgcolor: '#218838',
                },
              }}
            >
              Proceed to Checkout
            </Button>
          </Grid>
        </Grid>
        
        {/* Help request snackbar */}
        <Snackbar
          open={showHelpMessage}
          autoHideDuration={6000}
          onClose={() => setShowHelpMessage(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert 
            onClose={() => setShowHelpMessage(false)} 
            severity="success" 
            sx={{ width: '100%' }}
          >
            Help request sent! A waiter will be with you shortly.
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
};

export default OrderConfirmation; 