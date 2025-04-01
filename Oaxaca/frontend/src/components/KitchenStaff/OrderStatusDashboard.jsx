import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Collapse,
  List,
  ListItem,
  ListItemText,
  Divider,
  TextField,
  InputAdornment,
  CircularProgress,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material';
import {
  Receipt as ReceiptIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Search as SearchIcon,
  Info as InfoIcon,
  AccessTime as AccessTimeIcon,
  Refresh as RefreshIcon,
  TableRestaurant as TableIcon
} from '@mui/icons-material';
import KitchenOrderNotifications from'./KitchenOrderNotifications';
import WorkLog from './WorkLog';
import TimeTracker from './TimeTracker';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

// Helper functions moved outside of components for reuse
// Function to get color based on order status
const getStatusColor = (status) => {
  switch (status) {
    case 'PENDING':
      return '#ff9800';
    case 'CONFIRMED':
      return '#2196f3';
    case 'IN_PROGRESS':
      return '#9c27b0';
    case 'READY':
      return '#4caf50';
    case 'DELIVERED':
      return '#009688';
    case 'CANCELLED':
      return '#f44336';
    default:
      return '#9e9e9e';
  }
};

const getMessage = ({status}) => {
  
  switch (status) {
    case 'PENDING':
      return 'Order is pending';
    case 'CONFIRMED':
      return 'Order is confirmed';
    case 'IN_PROGRESS':
      return 'Order is in progress';
    case 'READY':
      return 'Order ready to serve';
    case 'DELIVERED':
      return 'Order ready to be delivered';
    case 'CANCELLED':
      return 'Order cancelled';
  }
};

// Function to format date
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

// Function to calculate total price of order
const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

// Row component for expandable order details
const OrderRow = ({ order, onViewDetails }) => {
  const [open, setOpen] = useState(false);

// Formats time in the following time HH:MM:SS  
const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', second: '2-digit'});
}
  
  return (
    <>
      <TableRow hover>
        <TableCell>
          <IconButton
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell>{order.id}</TableCell>
        <TableCell>{order.tableNumber}</TableCell>
        <TableCell>
          <Chip 
            label={order.status}
            size="small"
            sx={{ 
              bgcolor: getStatusColor(order.status),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        </TableCell>
        <TableCell>{formatDate(order.createdAt)}</TableCell>
        <TableCell align="right">${calculateTotal(order.items).toFixed(2)}</TableCell>
        <TableCell align="right">
          <Tooltip title="View Order Details">
            <IconButton 
              size="small" 
              onClick={() => onViewDetails(order)}
              color="primary"
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Order Items
              </Typography>
              <List dense>
                {order.items.map((item, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemText
                        primary={item.name}
                        secondary={
                          <Typography variant="body2" color="text.secondary">
                            Quantity: {item.quantity} × ${item.price.toFixed(2)}
                          </Typography>
  }
                      />
                      <Typography variant="body2">
                        ${(item.quantity * item.price).toFixed(2)}
                      </Typography>
                    </ListItem>
                    {index < order.items.length - 1 && <Divider component="li" />}
                  </React.Fragment>
                ))}
              </List>
              <Box sx ={{width:'100%',my: 2}}>
                   <Divider sx = {{borderBottom: '1px dashed black',width: '100%',borderColor: '#000'}}/>
                   <Typography variant="body2">
                      {/*<br />[{formatTime(order.createdAt)}] Order placed by Customer 
  
                      <br />Order is {order.status.toLowerCase()}
                      <WorkLog order={order} />
                              */}
                      <br />[{formatTime(order.createdAt)}] Order placed by Customer         
                      {/*<br />[08:51:04] Customer placed Order */}
                      <br /> [{formatTime(order.createdAt)}] Order is pending confirmation by Waiter
                      <br />[08:51:23] Order is confirmed
                      <br />[08:51:43] Order is in_progress
                      <br />[08:52:13] Order is ready
                             
                      </Typography>

              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const OrderStatusDashboard = ({ orders, compact = false, isLoading = false, status}) => {
  const [page, setPage] = useState(0);
  const [tracker, setTracker] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(compact ? 5 : 10);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [statusHistory, setStatusHistory] = useState(['Pending']); // Store history of statuses
  const [stages, setStages] = useState([]);
  const [order, setOrder] = useState({ status: "" });

    const updateOrderStatus = (status) => {
      setOrder({ status });
    };
 
  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  
  const updateStage = (newStage) => {
      setStages((prevStages) => [...prevStages, `You're on stage ${newStage}`]);
    };
  
  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  
  // Function to handle viewing order details
  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setDetailsDialogOpen(true);
  };
  
  // Function to close details dialog
  const handleCloseDetailsDialog = () => {
    setDetailsDialogOpen(false);
  };
  
  // Filter orders based on search term
  const filteredOrders = orders.filter(order => 
    order.id.toString().includes(searchTerm) || 
    order.tableNumber.toString().includes(searchTerm) ||
    order.status.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Count orders by status
  const orderCounts = {
    PENDING: orders.filter(order => order.status === 'PENDING').length,
    CONFIRMED: orders.filter(order => order.status === 'CONFIRMED').length,
    IN_PROGRESS: orders.filter(order => order.status === 'IN_PROGRESS').length,
    READY: orders.filter(order => order.status === 'READY').length,
    DELIVERED: orders.filter(order => order.status === 'DELIVERED').length,
    CANCELLED: orders.filter(order => order.status === 'CANCELLED').length
  };

  return (
    <Paper 
      elevation={compact ? 1 : 3} 
      sx={{ 
        p: compact ? 2 : 3,
        height: compact ? 'auto' : '100%',
        overflow: 'auto'
      }}
    >
    <div>
      {/* Order Status Logs */}
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
        Order Status Tracker
      </Typography>
      <Box sx={{ mb: 2 }}>
        {tracker.map((log, index) => (
          <Typography key={index} variant="body2">
            {log}
          </Typography>
        ))}
      </Box>
    </div>

          
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography 
          variant={compact ? "h6" : "h5"} 
          sx={{ 
            color: colors.dark,
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <ReceiptIcon sx={{ mr: 1 }} />
          Order Status
        </Typography>
        
        {isLoading && (
          <CircularProgress size={24} sx={{ ml: 2 }} />
        )}
      </Box>
      
      {!compact && (
        <Box sx={{ display: 'flex', mb: 2, gap: 1, flexWrap: 'wrap' }}>
          <Chip 
            label={`Pending: ${orderCounts.PENDING}`}
            size="small"
            sx={{ 
              bgcolor: getStatusColor('PENDING'),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
          <Chip 
            label={`Confirmed: ${orderCounts.CONFIRMED}`}
            size="small"
            sx={{ 
              bgcolor: getStatusColor('CONFIRMED'),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
          <Chip 
            label={`In Progress: ${orderCounts.IN_PROGRESS}`}
            size="small"
            sx={{ 
              bgcolor: getStatusColor('IN_PROGRESS'),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
          <Chip 
            label={`Ready: ${orderCounts.READY}`}
            size="small"
            sx={{ 
              bgcolor: getStatusColor('READY'),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
          <Chip 
            label={`Delivered: ${orderCounts.DELIVERED}`}
            size="small"
            sx={{ 
              bgcolor: getStatusColor('DELIVERED'),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
          <Chip 
            label={`Cancelled: ${orderCounts.CANCELLED}`}
            size="small"
            sx={{ 
              bgcolor: getStatusColor('CANCELLED'),
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        </Box>
      )}
      
      {!compact && (
        <Box sx={{ mb: 2 }}>
          <TextField
            placeholder="Search by order ID, table, or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      )}
      
      <TableContainer>
        <Table size={compact ? "small" : "medium"}>
          <TableHead>
            <TableRow>
              <TableCell style={{ width: '48px' }} />
              <TableCell>Order ID</TableCell>
              <TableCell>Table</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredOrders.length > 0 ? (
              filteredOrders
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((order) => (
                  <>
                  <OrderRow 
                    key={order.id} 
                    order={order} 
                    onViewDetails={handleViewDetails}
                  />
                  {/*<TableRow>
                    <TableCell colSpan={6}>
                      <OrderStatusLogger order={order} />
                    </TableCell>
                  </TableRow> */}
                  </>
                ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Typography sx={{ py: 2 }}>
                    {searchTerm 
                      ? 'No orders match your search criteria' 
                      : 'No orders available'}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
      {!compact && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredOrders.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
      
      {/* Order Details Dialog */}
      <Dialog 
        open={detailsDialogOpen} 
        onClose={handleCloseDetailsDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <ReceiptIcon sx={{ mr: 1 }} />
            Order Details
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedOrder && (
            <>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Order #{selectedOrder.id}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Chip 
                    label={`Table ${selectedOrder.tableNumber}`}
                    size="small"
                    icon={<TableIcon />}
                  />
                  <Chip 
                    label={selectedOrder.status}
                    size="small"
                    sx={{ 
                      bgcolor: getStatusColor(selectedOrder.status),
                      color: 'white'
                    }}
                  />
                  <Chip 
                    label={formatDate(selectedOrder.createdAt)}
                    size="small"
                    icon={<AccessTimeIcon />}
                  />
                </Box>
              </Box>
              
              <Typography variant="h6" gutterBottom>
                Items
              </Typography>
              <List>
                {selectedOrder.items.map((item, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemText
                        primary={item.name}
                        secondary={
                          <Typography variant="body2" color="text.secondary">
                            {item.description}
                          </Typography>
                        }
                      />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {item.quantity} × ${item.price.toFixed(2)}
                        </Typography>
                        <Typography variant="body1" align="right">
                          ${(item.quantity * item.price).toFixed(2)}
                        </Typography>
                        </Box>
                    </ListItem>
                    {index < selectedOrder.items.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, pt: 2, borderTop: '1px solid rgba(0, 0, 0, 0.12)' }}>
                <Typography variant="subtitle1">Total</Typography>
                <Typography variant="subtitle1">
                  ${calculateTotal(selectedOrder.items).toFixed(2)}
                </Typography>
              </Box>
              {selectedOrder.specialInstructions && (
                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(0, 0, 0, 0.12)' }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Special Instructions
                  </Typography>
                  <Typography variant="body2">
                    {selectedOrder.specialInstructions}
                  </Typography>
                </Box>
              )}
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDetailsDialog}>Close</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default OrderStatusDashboard; 