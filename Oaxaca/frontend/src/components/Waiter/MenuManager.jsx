import React, { useState, useEffect } from "react";
import { TextField, Button, List, ListItem, Typography, Box, Paper, Grid, MenuItem, IconButton, FormGroup, FormControlLabel, Checkbox } from "@mui/material";
import { Restaurant as MenuIcon, Edit as EditIcon } from '@mui/icons-material';
import DeleteIcon from "@mui/icons-material/Delete";

import axios from "axios"; // to call backend

/**
 * MenuManager Component
 * 
 * This component manages the restaurant menu, allowing users to add, edit, and delete menu items.
 * It interacts with the backend to fetch and update menu data.
 * 
 * @component
 * @returns {JSX.Element} The rendered Menu Manager UI.
 */
const MenuManager = () => {
  /** 
   * @state {Array} menuItems - The list of menu items fetched from the backend.
   * @state {Object} newMenuItem - The form data for a new or edited menu item.
   * @state {boolean} editMode - Whether the form is in edit mode.
   * @state {number | null} editItemId - The ID of the item being edited.
   */
  const [menuItems, setMenuItems] = useState([]);
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    price: "",
    category: "",
    allergens: "",
    allergensList: [],
    calories: "",
    description: "",
    vegetarian: false,
    glutenFree: false,
    available: false
  });
  const [editMode, setEditMode] = useState(false);
  const [editItemId, setEditItemId] = useState(null);
  
  /** 
   * Fetches menu items from the backend API when the component mounts.
   */
  useEffect(() => {
    axios.get("/api/menu")
      .then((response) => {
        console.log(response);
        setMenuItems(response.data);
      })
      .catch((error) => console.error("Error fetching menu:", error));
  }, [setMenuItems]);
  
  /**
   * Saves a new menu item or updates an existing one.
   * Sends data to the backend via POST (for new items) or PUT (for updates).
   */
  const saveMenuItem = () => {
    console.log("Before formatting:", newMenuItem); // Debugging
    const formattedItem = {
      ...newMenuItem,
      allergens: newMenuItem.allergensList.join(", "), // convert allergens array to string
      available: newMenuItem.available ?? false,        // Prevent undefined values
    };
    console.log("Sending formatted data:", formattedItem); // Debugging
    if (editMode) {
      axios.put(`http://localhost:8080/api/menu/${editItemId}`, formattedItem, {
        headers: { "Content-Type": "application/json" }
      })
        .then(response => {
          console.log("Updated successfully:", response.data);
          setMenuItems(prev => prev.map(item => item.item_id === editItemId ? response.data : item));
          resetForm();
        })
        .catch(error => console.error("Error updating item:", error));
    } else {
      axios.post("http://localhost:8080/api/menu", formattedItem, {
        headers: { "Content-Type": "application/json" }
      })
        .then(response => {
          console.log("Added successfully:", response.data);
          setMenuItems(prev => [...prev, response.data]);
          resetForm();
        })
        .catch(error => console.error("Error adding item:", error));
    }
  };
  

  /**
   * Deletes a menu item from the backend and updates the state.
   * 
   * @param {number} deleteId - The ID of the item to be deleted.
   */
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

  /**
   * Populates the form fields with the selected menu item's data for editing.
   * 
   * @param {Object} item - The menu item to edit.
   */
  const editItem = (item) => {
    setNewMenuItem({ ...item, category: item.category });  
    setEditMode(true);
    setEditItemId(item.item_id);
  };

  /**
   * Resets the form fields and exits edit mode.
   */
  const resetForm = () => {
    setNewMenuItem({
      name: "",
      price: "",
      category: "",
      allergens: "",
      calories: "",
      description: "",
      vegetarian: false,
      glutenFree: false,
      available: false,
    });
    setEditMode(false);
    setEditItemId(null);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Menu Manager</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Input Form */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
          <Typography variant="h6">{editMode ? "Edit Menu Item" : "Add New Menu Item"}</Typography>
            <TextField
              label="Item Name"
              value={newMenuItem.name}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
              fullWidth
              margin="normal"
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
                  checked={newMenuItem.glutenFree} 
                  onChange={(e) => setNewMenuItem({...newMenuItem, glutenFree: e.target.checked})} 
                />
              }
              label="Gluten-Free"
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
              <MenuItem value="Starters">Starters</MenuItem>
              <MenuItem value="Mains">Mains</MenuItem>
              <MenuItem value="Sides">Sides</MenuItem>
              <MenuItem value="Desserts">Desserts</MenuItem>
              <MenuItem value="Drink">Drinks</MenuItem>
            </TextField>
            <FormGroup>
              <Typography variant="h8" sx={{ mb: 0, mt: 1, color: "text.secondary" }}>
                Allergens
              </Typography>
              <Grid container spacing={2}>
                {[
                  "Gluten",
                  "Peanuts",
                  "Tree Nuts",
                  "Dairy",
                  "Soy",
                  "Shellfish",
                  "Eggs",
                  "Fish",
                  "Sesame",
                ].map((allergen, index) => (
                  <Grid item xs={6} sm={4} md={3} key={index}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={newMenuItem.allergensList?.includes(allergen) ?? false}
                          onChange={(e) => {
                            setNewMenuItem((prev) => {
                              const updatedAllergens = e.target.checked
                                ? [...prev.allergensList, allergen] // Add
                                : prev.allergensList.filter((a) => a !== allergen); // Remove

                              console.log("Updated allergensList before saving:", updatedAllergens);

                              return {
                                ...prev,
                                allergensList: updatedAllergens, // Store as an array
                                allergens: updatedAllergens.join(", "), // Keep allergens as string for compatibility
                              };
                            });
                          }}
                        />
                      }
                      label={allergen}
                    />
                  </Grid>
                ))}
              </Grid>
            </FormGroup>;
            <TextField
              label="Calories"
              type="number"
              value={newMenuItem.calories}
              onChange={(e) => setNewMenuItem({ ...newMenuItem, calories: parseInt(e.target.value, 10) || "" })}
              fullWidth
              margin="normal"
            />
            <FormControlLabel
              control={
                <Checkbox 
                  checked={newMenuItem.available ?? false} 
                  onChange={(e) => setNewMenuItem({...newMenuItem, available: e.target.checked})} 
                />
              }
              label="Available"
            />
            <Button variant="contained" color={editMode ? "secondary" : "primary"} onClick={saveMenuItem} sx={{ mt: 2 }} fullWidth>
              {editMode ? "Update Item" : "Add Item"}
            </Button>
              {editMode && <Button 
              variant="outlined" 
              color="error" 
              onClick={resetForm} 
              sx={{ mt: 1 }} 
              fullWidth>
              Cancel Edit
            </Button>}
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
                      <IconButton onClick={() => editItem(item)} color="primary">
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => deleteItem(item.item_id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Box>                    
                    <Typography variant="body2">Vegetarian: {item.vegetarian ? "Yes" : "No"}</Typography>
                    <Typography variant="body2">Gluten Free: {item.glutenFree ? "Yes" : "No"}</Typography>
                    <Typography variant="body2">Description: {item.description}</Typography>
                    <Typography variant="body2">Price: £{item.price}</Typography>
                    <Typography variant="body2">Category: {item.category}</Typography>
                    <Typography variant="body2">
                      Allergens: {Array.isArray(item.allergens) 
                        ? (item.allergens.length > 0 ? item.allergens.join(", ") : "None") 
                        : (item.allergens && item.allergens !== "None" ? item.allergens : "None")}
                    </Typography>
                    <Typography variant="body2">Calories: {item.calories}</Typography>
                    <Typography variant="body2">Available: {item.available ? "Yes" : "No"}</Typography>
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