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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Badge,
  IconButton,
  Snackbar,
  Alert
} from '@mui/material';
import { 
  ExpandMore as ExpandMoreIcon,
  ArrowBack as ArrowBackIcon,
  Receipt as ReceiptIcon,
  AccessTime as AccessTimeIcon,
  Help as HelpIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

const OrderHistory = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const [tableNumber, setTableNumber] = useState('');
  const [showHelpMessage, setShowHelpMessage] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showError, setShowError] = useState(false);

  // Check if table number is stored
  useEffect(() => {
    const storedTableNumber = localStorage.getItem('tableNumber');
    if (!storedTableNumber) {
      navigate('/customer');
    } else {
      setTableNumber(storedTableNumber);
    }
  }, [navigate]);

  // Fetch order history
  useEffect(() => {
    const fetchOrderHistory = async () => {
      try {
        setLoading(true);
        
        // First check if this table is still occupied by the same customer session
        const tableResponse = await axios.get(`http://localhost:8080/api/tables/${tableNumber}`);
        const tableData = tableResponse.data;
        
        // Get the timestamp when this customer occupied the table
        const occupiedTimestamp = localStorage.getItem('tableOccupiedAt');
        
        console.log('Table status:', tableData.status);
        console.log('Table last change time:', tableData.lastStatusChangeTime);
        console.log('Customer occupied at:', occupiedTimestamp);
        
        // If no occupation timestamp exists, this is likely a new session
        if (!occupiedTimestamp) {
          console.log('No occupation timestamp found, clearing order history');
          setOrders([]);
          setLoading(false);
          return;
        }
        
        // Otherwise fetch and show order history as normal
        const response = await axios.get(`http://localhost:8080/api/orders/table/${tableNumber}`);
        console.log('All orders for table:', response.data);
        
        // Filter orders to only show those created after this customer occupied the table
        const customerOccupiedAt = new Date(occupiedTimestamp);
        const filteredOrders = response.data.filter(order => {
          if (!order.createdAt) {
            console.log('Order missing createdAt timestamp:', order);
            return false;
          }
          const orderDate = new Date(order.createdAt);
          console.log(`Order ${order.orderId} created at ${orderDate}, comparing with ${customerOccupiedAt}`);
          return orderDate >= customerOccupiedAt;
        });
        
        console.log('Filtered orders:', filteredOrders.length, 'out of', response.data.length);
        setOrders(filteredOrders);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching order history:', err);
        setError('Unable to load order history. Please try again.');
        setLoading(false);
      }
    };

    if (tableNumber) {
      fetchOrderHistory();
    }
  }, [tableNumber]);

  // Handle accordion expansion
  const handleAccordionChange = (panel) => (_, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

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
      setShowError(true);
    }
  };

  // Return to menu
  const backToMenu = () => {
    navigate('/customer/menu');
  };
  
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get status chip color
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return '#4caf50'; // Green
      case 'in progress':
        return colors.accent; // Yellow
      case 'pending':
        return '#ff9800'; // Orange
      case 'cancelled':
        return '#f44336'; // Red
      default:
        return colors.secondary; // Blue
    }
  };

  // Add these functions near the top of the component, after other utility functions
  const calculateItemTotal = (item) => {
    if (!item) return '0.00';
    return ((item.totalPrice || (item.price * item.quantity)) || 0).toFixed(2);
  };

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

  return (
    <Container maxWidth="md">
      <Box sx={{ pt: 3, pb: 8 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography 
              variant="h4" 
              component="h1"
              sx={{ 
                color: colors.dark, 
                fontWeight: 'bold' 
              }}
            >
              Order History
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Table {tableNumber}
            </Typography>
          </Box>
          
          <IconButton
            onClick={requestHelp}
            sx={{ 
              color: colors.secondary,
              bgcolor: 'rgba(69, 123, 157, 0.1)',
              '&:hover': {
                bgcolor: 'rgba(69, 123, 157, 0.2)',
              },
            }}
          >
            <HelpIcon />
          </IconButton>
        </Box>

        {/* Order history list */}
        {orders.length === 0 ? (
          <Paper 
            elevation={2}
            sx={{ 
              p: 4, 
              textAlign: 'center',
              borderRadius: 2,
              bgcolor: colors.light,
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, color: colors.dark }}>
              No orders found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              You haven't placed any orders yet.
            </Typography>
            <Button 
              variant="contained" 
              onClick={backToMenu}
              startIcon={<ArrowBackIcon />}
              sx={{ 
                bgcolor: colors.primary,
                '&:hover': {
                  bgcolor: '#c52a36',
                },
              }}
            >
              Browse Menu
            </Button>
          </Paper>
        ) : (
          <>
            <List sx={{ mb: 4 }}>
              {orders.map((order) => (
                <Paper
                  key={order.orderId}
                  elevation={2}
                  sx={{ 
                    mb: 2,
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <Accordion
                    expanded={expanded === `order-${order.orderId}`}
                    onChange={handleAccordionChange(`order-${order.orderId}`)}
                    disableGutters
                    elevation={0}
                    sx={{
                      '&:before': {
                        display: 'none',
                      },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      sx={{ 
                        px: 3,
                        py: 2,
                        bgcolor: colors.light,
                      }}
                    >
                      <Box sx={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                        <Badge
                          badgeContent={order.items?.length || 0}
                          color="primary"
                          sx={{ mr: 2 }}
                        >
                          <ReceiptIcon sx={{ color: colors.dark }} />
                        </Badge>
                        
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            Order #{order.orderId}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {formatDate(order.orderDate)}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Chip
                            label={order.status || "Pending"}
                            size="small"
                            sx={{
                              bgcolor: getStatusColor(order.status || "pending"),
                              color: 'white',
                              fontWeight: 'medium',
                              mr: 2,
                            }}
                          />
                          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            £{calculateTotal(order)}
                          </Typography>
                        </Box>
                      </Box>
                    </AccordionSummary>
                    
                    <AccordionDetails sx={{ px: 3, py: 2 }}>
                      <Divider sx={{ mb: 2 }} />
                      
                      <List disablePadding>
                        {order.items.map((item, itemIndex) => (
                          <ListItem key={itemIndex} sx={{ py: 0.5 }}>
                            <ListItemText
                              primary={
                                <Typography variant="body1">
                                  {item.quantity}x {item.menuItem ? item.menuItem.name : 'Unknown Item'}
                                </Typography>
                              }
                              secondary={
                                item.specialInstructions && (
                                  <Typography variant="caption" color="text.secondary">
                                    Note: {item.specialInstructions}
                                  </Typography>
                                )
                              }
                            />
                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                              £{calculateItemTotal(item)}
                            </Typography>
                          </ListItem>
                        ))}
                      </List>
                      
                      <Divider sx={{ my: 2 }} />
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Subtotal</Typography>
                        <Typography variant="body2">
                          £{calculateSubtotal(order)}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">Service Fee</Typography>
                        <Typography variant="body2" color="text.secondary">
                          £{calculateServiceFee(order)}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Total</Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                          £{calculateTotal(order)}
                        </Typography>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                </Paper>
              ))}
            </List>
            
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
          </>
        )}
        
        {/* Help request confirmation */}
        <Snackbar
          open={showHelpMessage}
          autoHideDuration={4000}
          onClose={() => setShowHelpMessage(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert 
            onClose={() => setShowHelpMessage(false)} 
            severity="success" 
            sx={{ width: '100%' }}
          >
            Help request submitted. A waiter will be with you shortly.
          </Alert>
        </Snackbar>
        
        {/* Error message */}
        {error && (
          <Snackbar
            open={!!error}
            autoHideDuration={6000}
            onClose={() => setError(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          >
            <Alert 
              onClose={() => setError(null)} 
              severity="error" 
              sx={{ width: '100%' }}
            >
              {error}
            </Alert>
          </Snackbar>
        )}
      </Box>
    </Container>
  );
};

export default OrderHistory; 