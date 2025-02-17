import React, { useState } from "react";
import { TextField, Button, List, ListItem, Typography, Box, Paper, Grid, MenuItem, IconButton } from "@mui/material";
import { Restaurant as MenuIcon } from '@mui/icons-material';
import DeleteIcon from "@mui/icons-material/Delete";

import axios from "axios"; // to call backend

const MenuManager = () => {
  // States
  const [menuItems, setMenuItems] = useState([]);
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    price: "",
    category: "",
    allergens: "",
    description: "",
    vegetarian: false,   
    gluten_free: false,  
    availability: true 
  });

  // Function to add new menu item
  const addMenuItem = () => {
    // --> call backend API here
    // Mock by adding to local state
    setMenuItems([...menuItems, newMenuItem]);
    // Reset fields
    setNewMenuItem({
      name: "",
      price: "",
      category: "",
      allergens: "",
      calories: "",
      description: "",
    });
  };
  // (temp) Function to delete an item from the menu
  const deleteItem = (deleteId) => {
    setMenuItems((prevMenuItems) => prevMenuItems.filter((item) => item.id !== deleteId));
    console.log(`Deleted item ID: ${id}`);
  };

  /* FOR WHEN API IS AVAILABLE
  const addMenuItem = (newMenuItem) => {
  axios.post("http://localhost:8080/menuItems", newMenuItem)
    .then((response) => {
      setMenuItems((prevMenuItems) => [...prevMenuItems, response.data]); // Use backend's ID
    })
    .catch((error) => console.error("Error adding item:", error));
  };
  const deleteItem = (deleteId) => {
  axios.delete(`http://localhost:8080/menuItems/${deleteId}`)
    .then(() => {
      setMenuItems((prevMenuItems) => prevMenuItems.filter((item) => item.item_id !== deleteId));
    })
    .catch((error) => console.error("Error deleting item:", error));
  };
  */

  const viewMenu = () => {
    window.open('/menu.html', '_blank');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Menu Manager</Typography>
        <Button 
          variant="contained" 
          color="secondary" 
          startIcon={<MenuIcon />}
          onClick={viewMenu}
        >
          View Current Menu
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Input Form */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Add New Menu Item</Typography>
            <TextField
              label="Item Name"
              value={newMenuItem.name}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Price"
              type="number"
              value={newMenuItem.price}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, price: e.target.value })}
              fullWidth
              margin="normal"
            />
            <TextField
              label ="Category"
              select 
              value={newMenuItem.category}
              onChange={(e) => setNewMenuItem({...newMenuItem, category: e.target.value})}
              fullWidth
              margin="normal"
            >
              <MenuItem value="starters">Starters</MenuItem>
              <MenuItem value="main">Mains</MenuItem>
              <MenuItem value="sides">Sides</MenuItem>
              <MenuItem value="desserts">Desserts</MenuItem>
              <MenuItem value="drink">Drinks</MenuItem>
            </TextField>
            <TextField
              label="Allergens"
              value={newMenuItem.allergens}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, allergens: e.target.value })}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Calories"
              type="number"
              value={newMenuItem.calories}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, calories: e.target.value })}
              fullWidth
              margin="normal"
            />
            <TextField
              label="Description"
              value={newMenuItem.description}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
              fullWidth
              margin="normal"
              multiline
              rows={3}
            />
            <Button 
              variant="contained" 
              color="primary" 
              onClick={addMenuItem}
              sx={{ mt: 2 }}
              fullWidth
            >
              Add Item
            </Button>
          </Paper>
        </Grid>

        {/* Display */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Current Menu Items</Typography>
            <List>
              {menuItems.length === 0 ? (
                <Typography color="text.secondary">No items in the menu.</Typography>
              ) : (
                menuItems.map((item, index) => (
                  <ListItem key={index} sx={{ flexDirection: 'column', alignItems: 'flex-start', borderBottom: '1px solid #eee' }}>
                    {/* Wrapper for Name and Delete Button */}
                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                      <Typography variant="h6" sx={{ flexGrow: 1 }}>{item.name}</Typography>
                      <IconButton onClick={() => deleteItem(item.id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Box>                    
                    <Typography variant="body2">Price: £{item.price}</Typography>
                    <Typography variant="body2">Category: {item.category}</Typography>
                    <Typography variant="body2">Allergens: {item.allergens}</Typography>
                    <Typography variant="body2">Calories: {item.calories}</Typography>
                    <Typography variant="body2">Description: {item.description}</Typography>
                  </ListItem>
                ))
              )}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MenuManager;
