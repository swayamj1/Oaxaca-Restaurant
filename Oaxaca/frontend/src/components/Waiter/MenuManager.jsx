import React, { useState, useEffect } from "react";
import { TextField, Button, List, ListItem, Typography, Box, Paper, Grid, MenuItem, IconButton, FormGroup, FormControlLabel, Checkbox } from "@mui/material";
import { Restaurant as MenuIcon } from '@mui/icons-material';
import DeleteIcon from "@mui/icons-material/Delete";

import axios from "axios"; // to call backend
import { Client } from '@stomp/stompjs';  

const MenuManager = () => {
  // States
  const [menuItems, setMenuItems] = useState([]);
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    price: "",
    category: "",
    allergens: [],
    calories: "",
    description: "",
    vegetarian: false,
    gluten_free: false,
    availability: false
  });
  const [allergenOptions, setAllergenOptions] = useState([]);


  // To fetch menu from backend
  useEffect(() => {
    axios.get("/api/menu")
      .then((response) => {
        console.log(response);
        setMenuItems(response.data); //assuming backend returns array of items
      })
      .catch((error) => console.error("Error fetching menu:", error));
  }, [setMenuItems]);

  // Adding Menu Items
  const addMenuItem = () => {
    axios.post("http://localhost:8080/api/menu", newMenuItem, {
      headers: {
        "Content-Type": "application/json"
      }})
      .then((response) => {
        console.log("Fetched menu items:", response.data); // Log fetched data
        setMenuItems((prevMenuItems) => [...prevMenuItems, response.data]);
        // Reset form after adding
        setNewMenuItem({
          name: "",
          price: "",
          category: "",
          allergens: "",
          calories: "",
          description: "",
          vegetarian: false,
          gluten_free: false,
          availability: false,
        });
      })
      .catch((error) => console.error("Error adding item:", error));
  };

  // Delete Menu Item
  const deleteItem = (deleteId) => {
    console.log("Delete ID:", deleteId);

    if (!deleteId) {
      console.error("Invalid ID:", deleteId);
      return;
    }
  axios.delete(`http://localhost:8080/api/menu/${deleteId}`)
    .then(() => {
      setMenuItems((prevMenuItems) => prevMenuItems.filter((item) => item.item_id !== deleteId));
    })
    .catch((error) => console.error("Error deleting item:", error));
  };
  
  // View Current Menu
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
              label="Allergen"
              select
              value={newMenuItem.allergens}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, allergens: e.target.value })}
              fullWidth
              margin="normal"
            >
              <MenuItem value="none">None</MenuItem>
              <MenuItem value="gluten">Gluten</MenuItem>
              <MenuItem value="peanuts">Peanuts</MenuItem>
              <MenuItem value="tree_nuts">Tree Nuts</MenuItem>
              <MenuItem value="dairy">Dairy</MenuItem>
              <MenuItem value="soy">Soy</MenuItem>
              <MenuItem value="shellfish">Shellfish</MenuItem>
              <MenuItem value="eggs">Eggs</MenuItem>
              <MenuItem value="fish">Fish</MenuItem>
              <MenuItem value="sesame">Sesame</MenuItem>
            </TextField>
            <TextField
              label="Calories"
              type="number"
              value={newMenuItem.calories}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, calories: parseInt(e.target.value, 10) || "" })}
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
            <FormControlLabel
              control={
                <Checkbox 
                  checked={newMenuItem.vegetarian} 
                  onChange={(e) => setNewMenuItem({...newMenuItem, vegetarian: e.target.checked})} 
                />
              }
              label="Vegetarian"
            />
            <FormControlLabel
              control={
                <Checkbox 
                  checked={newMenuItem.gluten_free} 
                  onChange={(e) => setNewMenuItem({...newMenuItem, gluten_free: e.target.checked})} 
                />
              }
              label="Gluten-Free"
            />
            <FormControlLabel
              control={
                <Checkbox 
                  checked={newMenuItem.availability} 
                  onChange={(e) => setNewMenuItem({...newMenuItem, availability: e.target.checked})} 
                />
              }
              label="Available"
            />
            <Button 
              variant="contained" 
              color="primary" 
              onClick={() => addMenuItem()}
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
                      <IconButton onClick={() => deleteItem(item.item_id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Box>                    
                    <Typography variant="body2">Price: £{item.price}</Typography>
                    <Typography variant="body2">Category: {item.category}</Typography>
                    <Typography variant="body2">Allergens: {item.allergens}</Typography>
                    <Typography variant="body2">Calories: {item.calories}</Typography>
                    <Typography variant="body2">Description: {item.description}</Typography>
                    <Typography variant="body2">Vegetarian: {item.vegetarian ? "Yes" : "No"}</Typography>
                    <Typography variant="body2">Gluten Free: {item.gluten_free ? "Yes" : "No"}</Typography>
                    <Typography variant="body2">Available: {item.availability ? "Yes" : "No"}</Typography>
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
