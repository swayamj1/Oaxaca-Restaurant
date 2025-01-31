import React, { useState } from "react";
import { TextField, Button, List, ListItem, Typography } from "@mui/material";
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
      description: "",
    });
  };

  return (
    <div>
      <Typography variant="h6">Menu Manager</Typography>

      {/* Input Form */}
      <div>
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
          label="Category"
          value={newMenuItem.category}
          onChange={(e) => setNewMenuItem({ ...newMenuItem, category: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Allergens"
          value={newMenuItem.allergens}
          onChange={(e) => setNewMenuItem({ ...newMenuItem, allergens: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Description"
          value={newMenuItem.description}
          onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
          fullWidth
          margin="normal"
        />
        <Button variant="contained" color="primary" onClick={addMenuItem}>
          Add Item
        </Button>
      </div>

      {/* Display */}
      <div>
        <List>
          {menuItems.length === 0 ? (
            <Typography>No items in the menu.</Typography>
          ) : (
            menuItems.map((item, index) => (
              <ListItem key={index}>
                <div>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2">Price: ${item.price}</Typography>
                  <Typography variant="body2">Category: {item.category}</Typography>
                  <Typography variant="body2">Allergens: {item.allergens}</Typography>
                  <Typography variant="body2">Description: {item.description}</Typography>
                </div>
              </ListItem>
            ))
          )}
        </List>
      </div>
    </div>
  );
};

export default MenuManager;
