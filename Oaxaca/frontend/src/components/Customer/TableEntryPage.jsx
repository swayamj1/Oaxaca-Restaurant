import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Paper, 
  Container,
  Alert,
  Snackbar,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';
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

const TableEntryPage = () => {
  const [tableNumber, setTableNumber] = useState('');
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);
  const [success, setSuccess] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch all tables when component mounts
    const fetchTables = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8080/api/tables');
        setTables(response.data);
        
        // For debugging
        console.log('Available tables:', response.data);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tables:', error);
        setError('Failed to load tables. Please try again later.');
        setShowError(true);
        setLoading(false);
      }
    };

    fetchTables();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!tableNumber) {
      setError('Please select a table');
      setShowError(true);
      return;
    }

    try {
      // Find the selected table
      const selected = tables.find(table => table.tableNumber === parseInt(tableNumber));
      
      if (!selected) {
        setError('Invalid table selection');
        setShowError(true);
        return;
      }
      
      // Check if table is already occupied
      if (selected.status !== 'FREE') {
        // Allow customers to join an existing table session without changing its status
        console.log(`Table ${selected.tableNumber} is already occupied, joining existing session`);
        
        // Store table number in session/local storage
        localStorage.setItem('tableNumber', selected.tableNumber);
        
        // Navigate to menu page
        navigate('/customer/menu');
        return;
      }
      
      // If table is free, proceed with occupation
      await occupyTable(selected);
      
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred. Please try again');
      setShowError(true);
    }
  };

  // Function to handle table occupation
  const occupyTable = async (table) => {
    try {
      // Mark table as occupied
      const response = await axios.post(`http://localhost:8080/api/tables/${table.tableNumber}/occupy`);
      
      console.log('Occupy table response:', response.data);
      
      // Check if occupation was successful
      if (response.data && response.data.success === false) {
        setError(response.data.message || 'Failed to occupy table');
        setShowError(true);
        return;
      }
      
      // Display success message
      setSuccess(`Table ${table.tableNumber} occupied successfully!`);
      setShowSuccess(true);
      
      // Store table number in session/local storage
      localStorage.setItem('tableNumber', table.tableNumber);
      
      // Store the timestamp when this table was occupied
      localStorage.setItem('tableOccupiedAt', new Date().toISOString());
      
      // Navigate to menu page after a short delay to show the success message
      setTimeout(() => {
        navigate('/customer/menu');
      }, 1000);
      
    } catch (error) {
      console.error('Error occupying table:', error);
      
      // Extract error message from the response if available
      const errorMessage = error.response?.data?.message || 'Failed to occupy table. Please try again';
      setError(errorMessage);
      setShowError(true);
    }
  };

  // Handle confirmation dialog close
  const handleConfirmDialogClose = (confirmed) => {
    setConfirmDialogOpen(false);
    
    if (confirmed && selectedTable) {
      occupyTable(selectedTable);
    }
  };

  // Get table status display text and color
  const getTableStatusDisplay = (status) => {
    switch(status) {
      case 'FREE':
        return { text: 'Available', color: 'success.main' };
      case 'OCCUPIED':
        return { text: 'Occupied', color: 'warning.main' };
      case 'NEEDS_HELP':
        return { text: 'Needs Assistance', color: 'error.main' };
      default:
        return { text: status, color: 'text.secondary' };
    }
  };

  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1D3557 0%, #457B9D 100%)', 
        py: 4
      }}
    >
      <Container maxWidth="md">
        <Grid container spacing={4} alignItems="center">
          {/* Left side - welcome text and form */}
          <Grid item xs={12} md={6}>
            <Box sx={{
              color: colors.light,
              textAlign: { xs: 'center', md: 'left' },
              mb: { xs: 4, md: 0 }
            }}>
              <Typography 
                variant="h2" 
                component="h1" 
                sx={{ 
                  fontWeight: 'bold',
                  mb: 2,
                  fontSize: { xs: '2.5rem', md: '3.5rem' }
                }}
              >
                ¡Bienvenidos!
              </Typography>
              
              <Typography 
                variant="h4" 
                sx={{ 
                  mb: 3,
                  color: colors.accent
                }}
              >
                Oaxaca Restaurant
              </Typography>
              
              <Typography variant="h6" sx={{ mb: 4 }}>
                Authentic Mexican cuisine with a modern twist
              </Typography>
              
              <Divider sx={{ 
                bgcolor: 'rgba(255,255,255,0.2)', 
                my: 3,
                display: { xs: 'none', md: 'block' }
              }} />
              
              <Typography variant="body1" sx={{ 
                mb: 2,
                fontStyle: 'italic'
              }}>
                "The flavors of Mexico, the comfort of home"
              </Typography>
            </Box>
          </Grid>
          
          {/* Right side - form */}
          <Grid item xs={12} md={6}>
            <Paper 
              elevation={8} 
              sx={{ 
                p: 4, 
                borderRadius: 4,
                background: colors.light,
                border: `3px solid ${colors.accent}`,
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                maxWidth: '450px',
                mx: 'auto'
              }}
            >
              <Box sx={{ 
                textAlign: 'center',
                mb: 3
              }}>
                <Typography 
                  variant="h5" 
                  component="h2" 
                  sx={{ 
                    color: colors.dark, 
                    fontWeight: 'bold',
                    mb: 1
                  }}
                >
                  Select Your Table
                </Typography>
                
                <Typography variant="body1" color="text.secondary">
                  Please select your table number to begin your dining experience
                </Typography>
              </Box>
              
              <Box 
                component="form" 
                onSubmit={handleSubmit} 
                sx={{ width: '100%' }}
              >
                {loading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    <CircularProgress />
                  </Box>
                ) : (
                  <FormControl fullWidth margin="normal" sx={{ mb: 3 }}>
                    <InputLabel id="table-select-label">Table Number</InputLabel>
                    <Select
                      labelId="table-select-label"
                      id="table-select"
                      value={tableNumber}
                      label="Table Number"
                      onChange={(e) => setTableNumber(e.target.value)}
                      sx={{
                        borderRadius: 2,
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: colors.primary,
                        },
                      }}
                    >
                      {tables.map((table) => {
                        const statusDisplay = getTableStatusDisplay(table.status);
                        return (
                          <MenuItem 
                            key={table.tableNumber} 
                            value={table.tableNumber}
                            // All tables are selectable, not disabled
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              // Slightly dim non-free tables instead of disabling them
                              opacity: table.status !== 'FREE' ? 0.8 : 1
                            }}
                          >
                            <span>Table {table.tableNumber} ({table.seats} seats)</span>
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                ml: 2, 
                                color: statusDisplay.color,
                                fontWeight: 'bold'
                              }}
                            >
                              {statusDisplay.text}
                            </Typography>
                          </MenuItem>
                        );
                      })}
                    </Select>
                  </FormControl>
                )}
                
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{ 
                    mt: 2, 
                    mb: 2, 
                    py: 1.5,
                    backgroundColor: colors.primary,
                    '&:hover': {
                      backgroundColor: '#c52a36',
                    },
                    fontWeight: 'bold',
                    borderRadius: 2,
                    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                    textTransform: 'none',
                    fontSize: '1.1rem'
                  }}
                >
                  Start Ordering
                </Button>
              </Box>
              
              {/* Featured dishes - mini gallery */}
              <Box sx={{ mt: 4 }}>
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  align="center" 
                  sx={{ mb: 2 }}
                >
                  Today's Featured Dishes
                </Typography>
                
                <Grid container spacing={1}>
                  {['Tacos', 'Enchiladas', 'Quesadillas'].map((dish, index) => (
                    <Grid item xs={4} key={dish}>
                      <Card sx={{ 
                        borderRadius: 2,
                        overflow: 'hidden',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}>
                        <CardMedia
                          component="img"
                          height="60"
                          image={`https://via.placeholder.com/100x60?text=${dish}`}
                          alt={dish}
                        />
                        <CardContent sx={{ p: 1 }}>
                          <Typography variant="caption" align="center" display="block">
                            {dish}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
              
            </Paper>
          </Grid>
        </Grid>
      </Container>
      
      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialogOpen}
        onClose={() => handleConfirmDialogClose(false)}
      >
        <DialogTitle>Table Already Occupied</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Table {selectedTable?.tableNumber} is currently {selectedTable?.status.toLowerCase()}. 
            Are you sure you want to select this table?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleConfirmDialogClose(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={() => handleConfirmDialogClose(true)} color="primary" variant="contained">
            Yes, Select This Table
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Error Snackbar */}
      <Snackbar
        open={showError}
        autoHideDuration={6000}
        onClose={() => setShowError(false)}
      >
        <Alert 
          onClose={() => setShowError(false)} 
          severity="error" 
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>
      
      {/* Success Snackbar */}
      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert 
          onClose={() => setShowSuccess(false)} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {success}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TableEntryPage; 