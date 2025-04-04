import React, { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, Chip, CircularProgress, Alert, Snackbar, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination, IconButton, Collapse, List, ListItem, ListItemText, Divider, TextField, InputAdornment, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { AccessTime as AccessTimeIcon, RestaurantMenu as MenuIcon, Receipt as ReceiptIcon, KeyboardArrowDown as KeyboardArrowDownIcon, KeyboardArrowUp as KeyboardArrowUpIcon, Search as SearchIcon, Info as InfoIcon, Refresh as RefreshIcon, TableRestaurant as TableIcon } from '@mui/icons-material';
import axios from 'axios';
import formatTime from './OrderStatusDashboard';
import OrderStatusDashboard from './OrderStatusDashboard';
import createdAt from './OrderStatusDashboard';



/**
 * KitchenOrderTracker handles the display and management of kitchen orders.
 * It fetches orders, displays them, and allows kitchen staff to update order statuses.
 *
 * @component
 * @returns {JSX.Element} The Kitchen Order Tracker component.
 */
const KitchenOrderTracker = () => {
  /** 
   * @state @state {Array} orders - Stores kitchen orders that are either CONFIRMED or IN_PROGRESS
   * @state {boolean} loading - Indicates whether the orders are being loaded.
   * @state {string|null} error - Stores any error message if fetching orders fails.
   * @state {Object} snackbar - Manages the snackbar notifications.
   */
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [buttonClicks, setButtonClicks] = useState({});

  /**
   * Fetches orders from the API and filters out kitchen-relevant orders.
   * Updates the state accordingly.
   *
   * @function fetchOrders
   * @async
   */
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/orders');
      // Filters CONFIRMED,CANCELLED or IN_PROGRESS
      const kitchenOrders = response.data.filter(order => ['CONFIRMED', 'IN_PROGRESS', 'CANCELLED'].includes(order.status));
      setOrders(kitchenOrders);
      setLoading(false);
    } catch (err) {
      setError('Failed to load orders. Please try again.');
      setLoading(false);
    }
  }, []);

  /**
   * Fetches orders on component mount and sets up interval to refresh every 30 seconds.
   */
  useEffect(() => {
    fetchOrders();
    const intervalId = setInterval(fetchOrders, 30000);
    return () => clearInterval(intervalId);
  }, [fetchOrders]);

  /**
   * Updates the status of an order and refetches the orders to reflect changes.
   *
   * @param {number} orderId - The ID of the order to update.
   * @param {string} newStatus - The new status to be set ('IN_PROGRESS' or 'READY').
   * @async
   */
  
  
    useEffect(() => {
      const buttonClickHistory = JSON.parse(localStorage.getItem('buttonClicks'));
      if (buttonClickHistory == true) {
        setButtonClicks(buttonClickHistory);
      }
    }, []);

    
    /**
     * Provides timestamps and order status updates to Kitchen Staff.
     * 
     * @param {number} orderId - ID of the order that is being tracked
     * @param {newStatus} newStatus - New status for the order
     */
    const updateTracker = (orderId, newStatus) => {
      const currentTime = new Date().toLocaleTimeString();
     
      const newClick = `${currentTime} Order is ${newStatus.toLowerCase()}`;      

      // Uses local storage to store data for tracker
      const storedClicks = JSON.parse(localStorage.getItem('buttonClicks')) || {};

      // Update timestamp of specific order (associated with orderId) 
      const updatedClicks = {
        ...storedClicks,
        [orderId]: [...(storedClicks[orderId] || []), newClick],
      };

      setButtonClicks(updatedClicks);
      
      // Store only this order's updated timestamps
      localStorage.setItem('buttonClicks', JSON.stringify(updatedClicks));
    };
    
    /**
     * Updates order.status to the new status and makes a HTTP call to OrderController
     * 
     * @param {number} orderId - ID of the order that the status needs to be updated for 
     * @param {newStatus} newStatus - The new status of the order
     * @async
     */
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      //Call to the OrderController to update the order status
      await axios.put(`http://localhost:8080/api/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
      
      //Send a notification showing the order status update 
      setSnackbar({ open: true, message: `Order #${orderId} marked as ${newStatus}`, severity: 'success' });
      
      // Call the handleCancellation function if the order.status variable is updated to CANCELLED
      if (newStatus == 'CANCELLED'){
        handleCanellation(orderId);
      }
      
      // Update tracker 
      updateTracker(orderId, newStatus);
    } catch (err) {
      setSnackbar({ open: true, message: 'Failed to update order status.', severity: 'error' });
    }
  }

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
      
  /**
   * Updates status to cancelled and sends appropriate notification
   * 
   * @param orderId - ID of order that needs cancelling
   * @param newStatus 
   */
  const handleCanellation = async (orderId, newStatus) => {
    try{
      
      //Call to OrderController to update status to cancelled
      await axios.put('http://localhost:8080/api/orders/${orderId}/cancel', { status: newStatus });
      fetchOrders();
      
      //Send notification to Kitchen Staff if the order was successfully cancelled
      setSnackbar({ open: true, message: `Order #${orderId} marked as ${newStatus}`, severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Order Cancellation complete', severity: 'success' });
    }
  };
  
  /**
   * Formats time in the following format HH:MM:SS
   * 
   * @param dateString - timestamp 
   */
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', second: '2-digit'});
  };    
 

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
                  <Typography variant="h6">Order #{order.orderId}
                  </Typography>
                  <Chip icon={<AccessTimeIcon />} label={order.status.replace('_', ' ')} sx={{ mb: 2 }} />
                  <Typography variant="body1">Table: {order.tableNumber}</Typography>                
                  <Typography variant="h6">
                  
                  {/* Tracker - prints out the timestamp and the corresponding order status update*/}
                  </Typography>
                  <ul>
                    {order.items.map((item, index) => (
                      <li key={index}>{item.quantity}x {item.menuItem?.name}</li>
                    ))}
                  </ul>
                  <Box>
                  <Typography variant ="h8" color="black">
                  <br />{formatTime(order.createdAt)} Customer has made the order
                  <br /><br />{formatTime(order.createdAt)} Confirmation is pending
                  </Typography>
                  <Typography variant="h8" color="black">
                    {buttonClicks[order.orderId] && buttonClicks[order.orderId].map((clickMessage, index) => (          
                      <p key={index}>{clickMessage}</p>        
                    ))}
                    {/* Contains buttons and corresponding method calls */}
                  </Typography>
                  </Box>
                  {order.status === 'CONFIRMED' && (
                    <Box sx ={{display: 'flex', gap: 1, mt:2}}>
                    
                    <Button variant="contained" color="success" fullWidth onClick={() => handleUpdateStatus(order.orderId, 'IN_PROGRESS')}> 
                      Confirm Availability
                    </Button>
                    <Button variant="contained" color="error" fullWidth onClick={() => handleUpdateStatus(order.orderId, 'CANCELLED')}>
                      Cancel Order
                    </Button>
                    </Box>
                  )}
                  {order.status === 'IN_PROGRESS' && (
                    <Button variant="contained" color="success" fullWidth onClick={() => handleUpdateStatus(order.orderId, 'READY')}                  
                       >
                      Mark as Ready
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
            
          ))}
        </Grid>
      )}
      {/* Handles the visibility of the snackbar messages*/}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default KitchenOrderTracker;

{/* Reference: HIRA THAKURHIRA THAKUR - Difference between json.stringify and json.parse, Stack Overflow. Available at: https://stackoverflow.com/questions/17785592/difference-between-json-stringify-and-json-parse (Accessed: 02 April 2025). */}
{/* Reference: W3schools (n.d). JSON.stringify().[online] www.w3schools.com. Available at: https://www.w3schools.com/js/js_json_stringify.asp.[DATA ACCESSED: 02/04/25*/}
