import React, { useState } from 'react';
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

// Mexican-inspired color palette
const colors = {
  primary: '#E63946',     // Vibrant red
  secondary: '#457B9D',   // Blue
  light: '#F1FAEE',       // Off white
  dark: '#1D3557',        // Dark blue
  accent: '#F7B801'       // Vibrant yellow
};

const InventoryMonitor = ({ inventory, compact = false, onUpdateStock, isLoading = false }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(compact ? 5 : 10);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [editingItem, setEditingItem] = useState(null);
  const [newStockLevel, setNewStockLevel] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);

  // Get unique categories from inventory
  const categories = ['all', ...new Set(inventory.map(item => item.category))];

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Get stock level color
  const getStockLevelColor = (stockLevel, threshold = 20) => {
    const ratio = stockLevel / threshold;
    if (ratio <= 0.25) return '#f44336'; // Red for critical stock
    if (ratio <= 0.5) return '#ff9800'; // Orange for low stock
    return '#4caf50'; // Green for good stock
  };

  // Get stock level label
  const getStockLevelLabel = (stockLevel, threshold = 20) => {
    const ratio = stockLevel / threshold;
    if (ratio <= 0.25) return 'CRITICAL';
    if (ratio <= 0.5) return 'LOW';
    return 'GOOD';
  };

  // Filter inventory items
  const filteredInventory = inventory.filter(item => {
    // Apply search filter
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Apply category filter
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    
    // Apply stock filter
    let matchesStock = true;
    const threshold = item.threshold || 20;
    const ratio = item.currentStock / threshold;
    
    if (stockFilter === 'critical') {
      matchesStock = ratio <= 0.25;
    } else if (stockFilter === 'low') {
      matchesStock = ratio > 0.25 && ratio <= 0.5;
    } else if (stockFilter === 'good') {
      matchesStock = ratio > 0.5;
    }
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  // Calculate low stock items count
  const criticalStockCount = inventory.filter(item => 
    (item.currentStock / (item.threshold || 20)) <= 0.25
  ).length;

  // Function to get stock level status
  const getStockStatus = (level, threshold = 20) => {
    const ratio = level / threshold;
    if (ratio <= 0.25) return 'critical';
    if (ratio <= 0.5) return 'low';
    return 'normal';
  };
  
  // Function to get color based on stock status
  const getStockColor = (status) => {
    switch (status) {
      case 'critical':
        return '#f44336';
      case 'low':
        return '#ff9800';
      case 'normal':
        return '#4caf50';
      default:
        return '#9e9e9e';
    }
  };

  // Handle opening the edit dialog
  const handleOpenEditDialog = (item) => {
    setEditingItem(item);
    setNewStockLevel(item.currentStock.toString());
    setDialogOpen(true);
  };
  
  // Handle closing the edit dialog
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingItem(null);
    setNewStockLevel('');
  };
  
  // Handle saving the updated stock level
  const handleSaveStockLevel = () => {
    if (editingItem && onUpdateStock) {
      onUpdateStock(editingItem.id, parseInt(newStockLevel, 10));
    }
    handleCloseDialog();
  };

  return (
    <Paper 
      elevation={compact ? 1 : 3} 
      sx={{ 
        p: compact ? 2 : 3,
        height: compact ? 'auto' : '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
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
          <InventoryIcon sx={{ mr: 1 }} />
          Inventory Monitor
        </Typography>
        
        {criticalStockCount > 0 && (
          <Chip 
            icon={<WarningIcon />} 
            label={`${criticalStockCount} Critical Stock Items`} 
            color="error" 
            variant="outlined"
          />
        )}
        
        {isLoading && (
          <CircularProgress size={24} sx={{ ml: 2 }} />
        )}
      </Box>
      
      {!compact && (
        <Box sx={{ display: 'flex', mb: 2, gap: 2 }}>
          <TextField
            placeholder="Search inventory..."
            variant="outlined"
            size="small"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          
          <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              label="Category"
            >
              {categories.map(category => (
                <MenuItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Stock Level</InputLabel>
            <Select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              label="Stock Level"
            >
              <MenuItem value="all">All Levels</MenuItem>
              <MenuItem value="critical">Critical Stock</MenuItem>
              <MenuItem value="low">Low Stock</MenuItem>
              <MenuItem value="good">Good Stock</MenuItem>
            </Select>
          </FormControl>
        </Box>
      )}
      
      <TableContainer sx={{ flexGrow: 1 }}>
        <Table size={compact ? "small" : "medium"} stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Item Name</TableCell>
              {!compact && <TableCell>Category</TableCell>}
              <TableCell>Stock Level</TableCell>
              {!compact && <TableCell align="right">Threshold</TableCell>}
              <TableCell align="right">Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredInventory
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((item) => {
                const stockStatus = getStockStatus(item.currentStock, item.threshold);
                
                return (
                  <TableRow key={item.id} hover>
                    <TableCell component="th" scope="row">
                      {item.name}
                    </TableCell>
                    {!compact && <TableCell>{item.category}</TableCell>}
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(item.currentStock, 100)}
                          sx={{
                            width: 100,
                            height: 8,
                            borderRadius: 5,
                            bgcolor: '#e0e0e0',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: getStockLevelColor(item.currentStock, item.threshold),
                            },
                          }}
                        />
                        <Typography variant="body2">
                          {item.currentStock} units
                        </Typography>
                        <Chip
                          label={getStockLevelLabel(item.currentStock, item.threshold)}
                          size="small"
                          sx={{
                            bgcolor: getStockLevelColor(item.currentStock, item.threshold),
                            color: 'white',
                            fontSize: '0.7rem',
                            height: 20,
                          }}
                        />
                      </Box>
                    </TableCell>
                    {!compact && <TableCell align="right">{item.threshold}</TableCell>}
                    <TableCell align="right">
                      <Chip 
                        label={stockStatus.toUpperCase()}
                        size="small"
                        sx={{ 
                          bgcolor: getStockColor(stockStatus),
                          color: 'white',
                          fontWeight: 'bold'
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="Update Stock Level">
                        <IconButton 
                          size="small" 
                          onClick={() => handleOpenEditDialog(item)}
                          color="primary"
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}
            
            {filteredInventory.length === 0 && (
              <TableRow>
                <TableCell colSpan={compact ? 4 : 5} align="center">
                  <Typography sx={{ py: 2 }} color="text.secondary">
                    No inventory items found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
      <TablePagination
        rowsPerPageOptions={compact ? [5] : [5, 10, 25]}
        component="div"
        count={filteredInventory.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      
      {/* Edit Stock Level Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog}>
        <DialogTitle>Update Stock Level</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Typography variant="subtitle1" gutterBottom>
              {editingItem?.name}
            </Typography>
            
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Current Stock: {editingItem?.currentStock} | Threshold: {editingItem?.threshold}
            </Typography>
            
            <TextField
              label="New Stock Level"
              type="number"
              fullWidth
              value={newStockLevel}
              onChange={(e) => setNewStockLevel(e.target.value)}
              margin="normal"
              InputProps={{
                inputProps: { min: 0 }
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={handleCloseDialog} 
            startIcon={<CancelIcon />}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSaveStockLevel} 
            variant="contained" 
            color="primary"
            startIcon={<SaveIcon />}
            disabled={!newStockLevel || parseInt(newStockLevel, 10) < 0}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default InventoryMonitor; 