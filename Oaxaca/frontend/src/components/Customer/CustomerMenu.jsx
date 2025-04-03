import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  Tabs,
  Tab,
  IconButton,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { 
  Restaurant as MenuIcon,
  ShoppingCart as CartIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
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

// Placeholder image for menu items
const placeholderImage = 'https://via.placeholder.com/300x200?text=Oaxaca';

const CustomerMenu = () => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [tableNumber, setTableNumber] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [helpRequested, setHelpRequested] = useState(false);

  // Check if table number is stored
  useEffect(() => {
    const storedTableNumber = localStorage.getItem('tableNumber');
    if (!storedTableNumber) {
      navigate('/customer');
    } else {
      setTableNumber(storedTableNumber);
    }
  }, [navigate]);

  // Fetch menu items
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/menu');
        const updatedMenu = response.data.map(item => ({
          ...item,
          image: item.image_url // Each item gets its own unique image URL
        }));
        setMenuItems(updatedMenu);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching menu items:', err);
        setError('Failed to load menu items. Please try again.');
        setLoading(false);
      }
    };
  
    fetchMenuItems();
  }, []);

  // Get unique categories from menu items
  const categories = ['all', ...new Set(menuItems.map(item => item.category.toLowerCase()))];

  // Filter menu items by category
  const filteredItems = currentCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category.toLowerCase() === currentCategory);

  // Add item to cart
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.item_id === item.item_id);
    
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.item_id === item.item_id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 } 
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    setSuccessMessage(`${item.name} added to order`);
    setShowSuccess(true);
  };

  // Update item quantity in cart
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.item_id !== itemId));
    } else {
      setCart(cart.map(item => 
        item.item_id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Submit order
  const submitOrder = async () => {
    try {
      const orderData = {
        tableNumber: parseInt(tableNumber),
        items: cart.map(item => ({
          id: item.item_id,  // Changed from itemId to id to match backend expectations
          quantity: item.quantity
        }))
      };
      
      console.log('Submitting order data:', JSON.stringify(orderData));
      const response = await axios.post('http://localhost:8080/api/orders', orderData);
      console.log('Order submission response:', response.data);
      
      // Get the order ID from the response
      const orderId = response.data.orderId;
      
      setCart([]);
      setShowCart(false);
      setSuccessMessage('Order submitted successfully!');
      setShowSuccess(true);
      
      // Wait a moment to show the success message before redirecting
      setTimeout(() => {
        // Redirect to order confirmation page with the order ID
        navigate('/customer/order-confirmation', { state: { orderId } });
      }, 1500);
    } catch (err) {
      console.error('Error submitting order:', err);
      setError('Failed to submit order. Please try again.');
      setShowError(true);
    }
  };

  /**
   * Request help from a waiter
   */
  const requestHelp = async () => {
    try {
      console.log(`Sending help request for table ${tableNumber}`);
      
      // Send a help request to the server
      const response = await axios.post('http://localhost:8080/api/help-requests', { 
        tableNumber: parseInt(tableNumber),
        requestType: 'Assistance'
      });
      
      console.log('Help request response:', response.data);
      
      // Check if the request was successful
      if (response.data && response.data.success) {
        setHelpRequested(true);
        setSuccessMessage('Help is on the way! A waiter will be with you shortly.');
        setShowSuccess(true);
      } else {
        // Handle error response with success=false
        throw new Error(response.data?.message || 'Unknown error');
      }
    } catch (err) {
      console.error('Error requesting help:', err);
      setError(`Failed to request help: ${err.message || 'Unknown error'}`);
      setShowError(true);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ pt: 3, pb: 6 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography 
            variant="h4" 
            component="h1"
            sx={{ 
              color: colors.dark, 
              fontWeight: 'bold' 
            }}
          >
            Oaxaca Menu
          </Typography>
          
          <Box>
            {/* Help button */}
            <Button
              variant="outlined"
              startIcon={<HelpIcon />}
              onClick={requestHelp}
              disabled={helpRequested}
              sx={{ 
                mr: 2,
                borderColor: colors.secondary,
                color: colors.secondary,
                '&:hover': {
                  borderColor: colors.secondary,
                  backgroundColor: 'rgba(69, 123, 157, 0.1)',
                },
              }}
            >
              {helpRequested ? 'Help Coming' : 'Request Help'}
            </Button>
            
            {/* Cart button */}
            <IconButton
              color="primary"
              onClick={() => setShowCart(true)}
              sx={{ 
                color: colors.primary,
                bgcolor: 'rgba(230, 57, 70, 0.1)',
                '&:hover': {
                  bgcolor: 'rgba(230, 57, 70, 0.2)',
                },
              }}
            >
              <Badge badgeContent={cart.reduce((total, item) => total + item.quantity, 0)} color="primary">
                <CartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Box>

        {/* Table number display */}
        <Typography 
          variant="subtitle1"
          sx={{ 
            mb: 3,
            color: colors.secondary
          }}
        >
          Table {tableNumber}
        </Typography>

        {/* Category tabs */}
        <Tabs
          value={currentCategory}
          onChange={(_, newValue) => setCurrentCategory(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{ 
            mb: 4,
            '& .MuiTab-root': {
              textTransform: 'capitalize',
              fontWeight: 'medium',
              color: colors.dark,
            },
            '& .Mui-selected': {
              color: colors.primary,
              fontWeight: 'bold',
            },
            '& .MuiTabs-indicator': {
              backgroundColor: colors.primary,
            },
          }}
        >
          {categories.map((category) => (
            <Tab 
              key={category} 
              label={category === 'all' ? 'All Items' : category} 
              value={category}
            />
          ))}
        </Tabs>

        {/* Menu items grid */}
        <Grid container spacing={3}>
          {filteredItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.item_id}>
              <Card 
                elevation={2}
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  borderRadius: 2,
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="140"
                  image={item.imageUrl || placeholderImage}
                  alt={item.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {item.description}
                  </Typography>
                  <Typography variant="h6" sx={{ color: colors.dark, fontWeight: 'bold', mb: 1 }}>
                    £{item.price.toFixed(2)}
                  </Typography>
                  
                  {/* Dietary info */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                    {item.vegetarian && (
                      <Chip 
                        label="Vegetarian" 
                        size="small" 
                        sx={{ bgcolor: '#4caf50', color: 'white', fontSize: '0.7rem' }}
                      />
                    )}
                    {item.glutenFree && (
                      <Chip 
                        label="Gluten Free" 
                        size="small" 
                        sx={{ bgcolor: '#ff9800', color: 'white', fontSize: '0.7rem' }}
                      />
                    )}
                  </Box>
                  
                  {/* Allergens */}
                  {item.allergensList && item.allergensList.length > 0 && item.allergensList[0] !== 'None' && (
                    <Typography variant="caption" color="text.secondary">
                      <strong>Contains:</strong> {item.allergensList.join(', ')}
                    </Typography>
                  )}
                </CardContent>
                <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
                  <Button 
                    variant="contained" 
                    startIcon={<AddIcon />}
                    onClick={() => addToCart(item)}
                    sx={{ 
                      bgcolor: colors.primary,
                      '&:hover': {
                        bgcolor: '#c52a36',
                      },
                    }}
                  >
                    Add to Order
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Floating cart button for mobile */}
        {cart.length > 0 && (
          <Fab
            color="primary"
            aria-label="cart"
            sx={{ 
              position: 'fixed', 
              bottom: 16, 
              right: 16,
              bgcolor: colors.primary,
              '&:hover': {
                bgcolor: '#c52a36',
              },
              display: { sm: 'none' }
            }}
            onClick={() => setShowCart(true)}
          >
            <Badge badgeContent={cart.reduce((total, item) => total + item.quantity, 0)} color="secondary">
              <CartIcon />
            </Badge>
          </Fab>
        )}

        {/* Cart dialog */}
        <Dialog
          open={showCart}
          onClose={() => setShowCart(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle sx={{ bgcolor: colors.light, color: colors.dark, fontWeight: 'bold', pb: 1 }}>
            Your Order
          </DialogTitle>
          <DialogContent sx={{ bgcolor: colors.light, pt: 2 }}>
            {cart.length === 0 ? (
              <Typography variant="body1" sx={{ textAlign: 'center', py: 3 }}>
                Your basket is empty. Add some delicious items!
              </Typography>
            ) : (
              <>
                {cart.map((item) => (
                  <Box 
                    key={item.item_id} 
                    sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      py: 1,
                      borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
                    }}
                  >
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        £{item.price.toFixed(2)} each
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton 
                        size="small" 
                        onClick={() => updateQuantity(item.item_id, item.quantity - 1)}
                        sx={{ color: colors.primary }}
                      >
                        <RemoveIcon fontSize="small" />
                      </IconButton>
                      <Typography sx={{ mx: 1, minWidth: '24px', textAlign: 'center' }}>
                        {item.quantity}
                      </Typography>
                      <IconButton 
                        size="small" 
                        onClick={() => updateQuantity(item.item_id, item.quantity + 1)}
                        sx={{ color: colors.primary }}
                      >
                        <AddIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                ))}
                
                <Box sx={{ mt: 3, mb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: colors.dark }}>
                    Total: £{totalPrice.toFixed(2)}
                  </Typography>
                </Box>
              </>
            )}
          </DialogContent>
          <DialogActions sx={{ bgcolor: colors.light, px: 3, pb: 3 }}>
            <Button 
              onClick={() => setShowCart(false)}
              sx={{ color: colors.secondary }}
            >
              Keep Browsing
            </Button>
            <Button 
              variant="contained" 
              onClick={submitOrder} 
              disabled={cart.length === 0}
              sx={{ 
                bgcolor: colors.primary,
                '&:hover': {
                  bgcolor: '#c52a36',
                },
              }}
            >
              Place Order
            </Button>
          </DialogActions>
        </Dialog>

        {/* Success/error notifications */}
        <Snackbar
          open={showSuccess}
          autoHideDuration={4000}
          onClose={() => setShowSuccess(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert 
            onClose={() => setShowSuccess(false)} 
            severity="success" 
            sx={{ width: '100%' }}
          >
            {successMessage}
          </Alert>
        </Snackbar>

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

export default CustomerMenu; 