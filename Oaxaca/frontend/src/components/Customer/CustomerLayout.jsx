import React, { useState, useEffect } from 'react';
import { 
  Box, 
  AppBar, 
  Toolbar, 
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Container,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { 
  Menu as MenuIcon,
  RestaurantMenu as RestaurantMenuIcon,
  Receipt as ReceiptIcon,
  History as HistoryIcon,
  ExitToApp as ExitToAppIcon,
  Help as HelpIcon 
} from '@mui/icons-material';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import axios from 'axios';

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',      // Vibrant red
  secondary: '#457B9D',    // Blue
  light: '#F1FAEE',        // Off white
  dark: '#1D3557',         // Dark blue
  accent: '#F7B801'        // Vibrant yellow
};

const CustomerLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState('');
  const [showHelpMessage, setShowHelpMessage] = useState(false);
  const [error, setError] = useState(null);

  // Check if table number is stored
  useEffect(() => {
    const storedTableNumber = localStorage.getItem('tableNumber');
    if (storedTableNumber) {
      setTableNumber(storedTableNumber);
    } else if (location.pathname !== '/customer' && location.pathname !== '/customer/') {
      // If no table number and not on the entry page, redirect to entry
      navigate('/customer');
    }
  }, [location.pathname, navigate]);

  // Get current page title
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/menu')) return 'Menu';
    if (path.includes('/order-confirmation')) return 'Order Confirmation';
    if (path.includes('/order-history')) return 'Order History';
    if (path.includes('/table')) return 'Table View';
    return 'Oaxaca';
  };

  // Check if we should show the app bar
  const shouldShowNavigation = () => {
    return tableNumber && location.pathname !== '/customer' && location.pathname !== '/customer/';
  };

  // Request waiter help
  const requestHelp = async () => {
    try {
      await axios.post('/api/help-requests', { tableNumber });
      setShowHelpMessage(true);
    } catch (err) {
      console.error('Error requesting help:', err);
      setError('Failed to request help. Please try again.');
    }
  };

  // Exit table/session
  const exitTable = () => {
    localStorage.removeItem('tableNumber');
    navigate('/customer');
  };

  // Toggle drawer
  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  // Navigation items
  const navItems = [
    { text: 'Menu', icon: <RestaurantMenuIcon />, path: '/customer/menu' },
    { text: 'Order History', icon: <HistoryIcon />, path: '/customer/order-history' },
    { text: 'Request Help', icon: <HelpIcon />, action: requestHelp },
    { text: 'Exit Table', icon: <ExitToAppIcon />, action: exitTable }
  ];

  // Drawer content
  const drawerContent = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <Box sx={{ p: 2, bgcolor: colors.dark, color: colors.light }}>
        <Typography variant="h6" component="div">
          Oaxaca Restaurant
        </Typography>
        {tableNumber && (
          <Typography variant="body2">
            Table {tableNumber}
          </Typography>
        )}
      </Box>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem 
            button 
            key={item.text}
            onClick={item.action || (() => navigate(item.path))}
            sx={{
              bgcolor: location.pathname === item.path ? 'rgba(230, 57, 70, 0.1)' : 'transparent',
              color: location.pathname === item.path ? colors.primary : 'inherit',
            }}
          >
            <ListItemIcon sx={{ 
              color: location.pathname === item.path ? colors.primary : 'inherit'
            }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      bgcolor: '#fafafa',
      pb: 4
    }}>
      {shouldShowNavigation() && (
        <AppBar position="sticky" sx={{ bgcolor: colors.dark }}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={toggleDrawer(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              {getPageTitle()}
            </Typography>
            
            {/* Only show these on larger screens */}
            {!isMobile && (
              <Box>
                <Button 
                  color="inherit" 
                  startIcon={<RestaurantMenuIcon />}
                  onClick={() => navigate('/customer/menu')}
                  sx={{ mr: 1 }}
                >
                  Menu
                </Button>
                <Button 
                  color="inherit" 
                  startIcon={<HistoryIcon />}
                  onClick={() => navigate('/customer/order-history')}
                  sx={{ mr: 1 }}
                >
                  Orders
                </Button>
                <Button 
                  color="inherit" 
                  startIcon={<HelpIcon />}
                  onClick={requestHelp}
                >
                  Help
                </Button>
              </Box>
            )}
          </Toolbar>
        </AppBar>
      )}
      
      {/* Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {drawerContent}
      </Drawer>
      
      {/* Main content */}
      <Box>
        <Outlet />
      </Box>
      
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
  );
};

export default CustomerLayout; 