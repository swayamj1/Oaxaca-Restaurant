import React, { useState, useEffect } from "react";
import { TextField, Button, List, ListItem, Typography, Box, Paper, Grid, MenuItem, IconButton, FormControlLabel, Checkbox } from "@mui/material";
import { Restaurant as MenuIcon } from '@mui/icons-material';
import DeleteIcon from "@mui/icons-material/Delete";

import axios from "axios"; // to call backend
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';  

const MenuManager = () => {
  // States
  const [menuItems, setMenuItems] = useState([]);
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    price: "",
    category: "",
    allergen: "",
    description: "",
    vegetarian: false,
    gluten_free: false,
    availability: false
  });

  useEffect(() => {
    axios.get("http://localhost:8080/api/menu")
      .then((response) => {
        console.log(response);
        setMenuItems(response.data); //assuming backend returns array of items
      })
      .catch((error) => console.error("Error fetching menu:", error));
  
         // Set up STOMP connection to the WebSocket
    const client = new Client({
      brokerURL: 'ws://localhost:8080/ws', 
      debug: function (str) {
        console.log('STOMP: ' + str);
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log('Connected to WebSocket');
        client.subscribe('/topic/menu', (message) => {
          try {
            const updatedMenuItems = JSON.parse(message.body);
            setMenuItems(updatedMenuItems);
          } catch (error) {
            console.error('Error processing WebSocket message:', error);
          }
        });
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame);
        //fetch menu items again if there's an error
        axios.get("http://localhost:8080/api/menu")
          .then((response) => {
            setMenuItems(response.data);
          })
          .catch((error) => console.error("Error fetching menu:", error));
      }
    });

    client.activate();

    return () => {
      if (client) {
        client.deactivate();
      }
    };
  }, []);
  

  // // Function to add new menu item
  // const addMenuItem = () => {
  //   // --> call backend API here
  //   // Mock by adding to local state
  //   setMenuItems([...menuItems, newMenuItem]);
  //   // Reset fields
  //   setNewMenuItem({
  //     name: "",
  //     price: "",
  //     category: "",
  //     allergen: "",
  //     calories: "",
  //     description: "",
  //   });
  // };
  // // (temp) Function to delete an item from the menu
  // const deleteItem = (deleteId) => {
  //   setMenuItems((prevMenuItems) => prevMenuItems.filter((item) => item.id !== deleteId));
  //   console.log(`Deleted item ID: ${id}`);
  // };

  const addMenuItem = () => {
    axios.post("http://localhost:8080/menuItems", newMenuItem)
      .then((response) => {
        setMenuItems((prevMenuItems) => [...prevMenuItems, response.data]);
        // Reset form after adding
        setNewMenuItem({
          name: "",
          price: "",
          category: "",
          allergen: "",
          calories: "",
          description: "",
          vegetarian: false,
          gluten_free: false,
          availability: false,
        });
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
              label="allergen"
              value={newMenuItem.allergen}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, allergen: e.target.value })}
              fullWidth
              margin="normal"
            />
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
                    <Typography variant="body2">allergen: {item.allergen}</Typography>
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
