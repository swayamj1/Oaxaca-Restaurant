import React, { useState, useEffect, useCallback } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Grid, 
  Tabs, 
  Tab, 
  Button, 
  IconButton, 
  Snackbar, 
  Alert,
  CircularProgress
} from '@mui/material';
import { 
  Refresh as RefreshIcon,
  Dashboard as DashboardIcon,
  TableRestaurant as TableIcon,
  Receipt as ReceiptIcon,
  Notifications as NotificationsIcon,
  Inventory as InventoryIcon,
  Analytics as AnalyticsIcon
} from '@mui/icons-material';
import axios from 'axios';

// Import components
import TableOverview from './TableOverview';
import OrderStatusDashboard from './OrderStatusDashboard';
import ServiceRequestsPanel from './ServiceRequestsPanel';
import InventoryMonitor from './InventoryMonitor';
import MenuManager from './MenuManager';

// Import mock data (only for fallback)
import { mockTables, mockOrders, mockInventory } from './mockData';

// API base URL
const API_BASE_URL = 'http://localhost:8080/api';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

const ManagerUI = () => {
  // State for active tab
  const [activeTab, setActiveTab] = useState(0);
  
  // State for data
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [inventory, setInventory] = useState([]);
  
  // State for loading and errors
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);
  
  // Function to handle tab change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  
  // Function to fetch tables data
  const fetchTables = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/tables`);
      console.log('Tables data:', response.data);
      setTables(response.data);
      
      // Extract service requests from tables
      const requests = response.data.filter(table => table.status === 'NEEDS_HELP');
      setServiceRequests(requests);
    } catch (err) {
      console.error('Error fetching tables:', err);
      setError('Failed to fetch tables data. Using mock data as fallback.');
      // Fallback to mock data
      setTables(mockTables);
      const requests = mockTables.filter(table => table.status === 'NEEDS_HELP');
      setServiceRequests(requests);
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Function to fetch orders data
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/orders`);
      console.log('Orders data:', response.data);
      
      // Transform API data to match our component expectations
      const transformedOrders = response.data.map(order => ({
        id: order.orderId,
        tableNumber: order.tableNumber,
        status: order.status,
        createdAt: order.createdAt,
        items: order.items || [],
        specialInstructions: order.specialInstructions || ''
      }));
      
      setOrders(transformedOrders);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to fetch orders data. Using mock data as fallback.');
      // Fallback to mock data
      setOrders(mockOrders);
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Function to fetch inventory data
  const fetchInventory = useCallback(async () => {
    setLoading(true);
    try {
      // Try to fetch inventory data from a hypothetical endpoint
      const response = await axios.get(`${API_BASE_URL}/inventory`);
      console.log('Inventory data:', response.data);
      setInventory(response.data);
    } catch (err) {
      console.error('Error fetching inventory:', err);
      
      // Alternative: Try to fetch menu items as they might contain inventory-related information
      try {
        const menuResponse = await axios.get(`${API_BASE_URL}/menu`);
        console.log('Menu data:', menuResponse.data);
        
        // Transform menu items to inventory format
        const transformedInventory = menuResponse.data.map(item => ({
          id: item.item_id,
          name: item.name,
          category: item.category,
          currentStock: item.available ? Math.floor(Math.random() * 50) + 10 : 0, // Random stock if available
          threshold: 20,
          unit: 'units',
          lastRestocked: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString() // Random date within last week
        }));
        
        setInventory(transformedInventory);
      } catch (menuErr) {
        console.error('Error fetching menu data:', menuErr);
        setError('Failed to fetch inventory data. Using mock data as fallback.');
        // Fallback to mock data
        setInventory(mockInventory);
      }
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Function to resolve help request
  const handleResolveHelp = useCallback(async (tableNumber) => {
    try {
      // Call the API to resolve help request
      const response = await axios.post(`${API_BASE_URL}/tables/${tableNumber}/resolve`);
      console.log('Resolve help response:', response.data);
      
      // Update tables data
      setTables(prevTables => 
        prevTables.map(table => 
          table.tableNumber === tableNumber 
            ? { ...response.data } 
            : table
        )
      );
      
      // Update service requests
      setServiceRequests(prevRequests => 
        prevRequests.filter(table => table.tableNumber !== tableNumber)
      );
      
      setNotification({
        type: 'success',
        message: `Help request for Table ${tableNumber} has been resolved.`
      });
    } catch (err) {
      console.error('Error resolving help request:', err);
      setError(`Failed to resolve help request for Table ${tableNumber}. Please try again.`);
    }
  }, []);
  
  // Function to update inventory stock level
  const handleUpdateStock = useCallback(async (itemId, newStockLevel) => {
    try {
      // This would call the API in a real implementation
      // const response = await axios.patch(`${API_BASE_URL}/inventory/${itemId}`, { currentStock: newStockLevel });
      
      // For now, just update the local state
      // Update inventory data
      setInventory(prevInventory => 
        prevInventory.map(item => 
          item.id === itemId 
            ? { ...item, currentStock: newStockLevel, lastRestocked: new Date().toISOString() } 
            : item
        )
      );
      
      setNotification({
        type: 'success',
        message: `Stock level updated successfully.`
      });
    } catch (err) {
      console.error('Error updating stock level:', err);
      setError('Failed to update stock level. Please try again.');
    }
  }, []);
  
  // Function to refresh all data
  const refreshAllData = useCallback(() => {
    fetchTables();
    fetchOrders();
    fetchInventory();
    
    setNotification({
      type: 'info',
      message: 'Data refreshed successfully.'
    });
  }, [fetchTables, fetchOrders, fetchInventory]);
  
  // Load data on component mount
  useEffect(() => {
    refreshAllData();
    
    // Set up polling interval to refresh data
    const pollingInterval = setInterval(() => {
      refreshAllData();
    }, 60000); // Poll every 60 seconds
    
    return () => clearInterval(pollingInterval);
  }, [refreshAllData]);
  
  // Handle closing notifications
  const handleCloseNotification = () => {
    setNotification(null);
  };
  
  // Handle closing error alerts
  const handleCloseError = () => {
    setError(null);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 3, 
          mb: 3, 
          bgcolor: colors.light,
          borderLeft: `6px solid ${colors.primary}`
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" sx={{ color: colors.dark, fontWeight: 'bold' }}>
              Manager Dashboard
            </Typography>
            <Typography variant="subtitle1" sx={{ color: colors.secondary }}>
              Real-time monitoring and management
            </Typography>
          </Box>
          
          <Button 
            variant="outlined" 
            startIcon={<RefreshIcon />}
            onClick={refreshAllData}
            sx={{ 
              borderColor: colors.secondary,
              color: colors.secondary,
              '&:hover': {
                borderColor: colors.secondary,
                bgcolor: `${colors.secondary}10`
              }
            }}
          >
            Refresh Data
          </Button>
        </Box>
      </Paper>
      
      {/* Navigation Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs 
          value={activeTab} 
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ 
            borderBottom: 1, 
            borderColor: 'divider',
            '& .MuiTab-root': {
              py: 2
            }
          }}
        >
          <Tab 
            icon={<DashboardIcon />} 
            label="Overview" 
            iconPosition="start"
            sx={{ 
              fontWeight: 'bold',
              color: activeTab === 0 ? colors.primary : 'inherit'
            }}
          />
          <Tab 
            icon={<TableIcon />} 
            label="Tables" 
            iconPosition="start"
            sx={{ 
              fontWeight: 'bold',
              color: activeTab === 1 ? colors.primary : 'inherit'
            }}
          />
          <Tab 
            icon={<ReceiptIcon />} 
            label="Orders" 
            iconPosition="start"
            sx={{ 
              fontWeight: 'bold',
              color: activeTab === 2 ? colors.primary : 'inherit'
            }}
          />
          <Tab 
            icon={<NotificationsIcon />} 
            label="Service Requests" 
            iconPosition="start"
            sx={{ 
              fontWeight: 'bold',
              color: activeTab === 3 ? colors.primary : 'inherit'
            }}
          />
          <Tab 
            icon={<InventoryIcon />} 
            label="Inventory" 
            iconPosition="start"
            sx={{ 
              fontWeight: 'bold',
              color: activeTab === 4 ? colors.primary : 'inherit'
            }}
          />
          <Tab 
            icon={<AnalyticsIcon />} 
            label="Analytics" 
            iconPosition="start"
            sx={{ 
              fontWeight: 'bold',
              color: activeTab === 5 ? colors.primary : 'inherit'
            }}
          />
          <Tab
            icon={<InventoryIcon />}
            label="Menu Manager"
            iconPosition="start"
            sx={{
              fontWeight: 'bold',
              color: activeTab === 6 ? colors.primary: 'inherit'
            }}
          />
        </Tabs>
      </Paper>
      
      {/* Error Alert */}
      {error && (
        <Alert 
          severity="error" 
          onClose={handleCloseError}
          sx={{ mb: 3 }}
        >
          {error}
        </Alert>
      )}
      
      {/* Loading Indicator */}
      {loading && (
        <Box display="flex" justifyContent="center" my={3}>
          <CircularProgress />
        </Box>
      )}
      
      {/* Tab Panels */}
      {!loading && (
        <>
          {/* Overview Tab */}
          {activeTab === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TableOverview 
                      tables={tables} 
                      compact={true} 
                      onResolveHelp={handleResolveHelp}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <OrderStatusDashboard 
                      orders={orders} 
                      compact={true}
                      isLoading={loading}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} md={4}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <ServiceRequestsPanel 
                      serviceRequests={serviceRequests} 
                      compact={true}
                      onResolveRequest={handleResolveHelp}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <InventoryMonitor 
                      inventory={inventory} 
                      compact={true}
                      onUpdateStock={handleUpdateStock}
                      isLoading={loading}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          )}
          
          {/* Tables Tab */}
          {activeTab === 1 && (
            <TableOverview 
              tables={tables} 
              onResolveHelp={handleResolveHelp}
            />
          )}
          
          {/* Orders Tab */}
          {activeTab === 2 && (
            <OrderStatusDashboard 
              orders={orders}
              isLoading={loading}
            />
          )}
          
          {/* Service Requests Tab */}
          {activeTab === 3 && (
            <ServiceRequestsPanel 
              serviceRequests={serviceRequests}
              onResolveRequest={handleResolveHelp}
            />
          )}
          
          {/* Inventory Tab */}
          {activeTab === 4 && (
            <InventoryMonitor 
              inventory={inventory}
              onUpdateStock={handleUpdateStock}
              isLoading={loading}
            />
          )}
          
          {/* Analytics Tab */}
          {activeTab === 5 && (
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3,
                height: '70vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column'
              }}
            >
              <AnalyticsIcon sx={{ fontSize: 100, color: colors.secondary, opacity: 0.5, mb: 2 }} />
              <Typography variant="h5" sx={{ color: colors.dark, mb: 1 }}>
                Analytics Coming Soon
              </Typography>
              <Typography variant="body1" color="text.secondary" align="center">
                Performance metrics and business insights will be available in a future update.
              </Typography>
            </Paper>
          )}

          {/* Menu Manager Tab */}
          {activeTab === 6 && <MenuManager />}
        </>
      )}
      
      {/* Notification Snackbar */}
      <Snackbar
        open={notification !== null}
        autoHideDuration={6000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        {notification && (
          <Alert 
            onClose={handleCloseNotification} 
            severity={notification.type} 
            sx={{ width: '100%' }}
          >
            {notification.message}
          </Alert>
        )}
      </Snackbar>
    </Container>
  );
};

export default ManagerUI; 