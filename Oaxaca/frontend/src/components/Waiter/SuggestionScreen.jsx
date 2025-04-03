import React, { useState, useEffect } from "react";
import axios from "axios";

/**
 * SuggestionScreen Component
 * 
 * Displays a list of suggested menu items for a specific order.
 * Allows a waiter to select suggestions and add them to the order.
 * 
 * Props:
 * - orderId: The ID of the order for which suggestions are shown
 * - onBack: Callback function to go back to the previous screen
 */
const SuggestionScreen = ({ orderId, onBack }) => {
  // State to store menu items suggested by the backend
  const [menuItems, setMenuItems] = useState([]);

  // State to store items selected by the waiter to add to the order
  const [suggestions, setSuggestions] = useState([]);

  /**
   * useEffect Hook
   * Fetches suggested items for the order when the component mounts or orderId changes.
   */
  useEffect(() => {
    axios.get(`/api/waiters/orders/${orderId}/suggestions`)
      .then(response => setMenuItems(response.data))
      .catch(error => console.error("Error fetching suggestions:", error));
  }, [orderId]);

  /**
   * Adds an item to the suggestion basket.
   * @param {Object} item - The menu item to suggest
   */
  const handleAddSuggestion = (item) => {
    setSuggestions(prev => [...prev, item]);
  };

  /**
   * Confirms and sends the selected suggestion items to the backend to be added to the order.
   */
  const handleConfirmSuggestions = async () => {
    if (suggestions.length === 0) {
      alert("No suggestions to confirm.");
      return;
    }

    try {
      for (const suggestionItem of suggestions) {
        const payload = {
          itemId: suggestionItem.item_id, // Adjust this key if backend uses a different one
          quantity: 1,
        };
        await axios.post(`/api/waiters/orders/${orderId}/add-item`, payload);
      }
      alert("Suggestions confirmed and added to the order.");
      setSuggestions([]); // Clear the suggestion basket after confirmation
    } catch (error) {
      console.error("Error adding suggestions:", error);
      alert("Failed to add suggestions to the order.");
    }
  };

  /**
   * JSX UI Rendering
   */
  return (
    <div>
      {/* Header */}
      <h3>Suggestion Screen for Order #{orderId}</h3>

      {/* Suggested Menu Items */}
      <div>
        <h4>Suggested Items:</h4>
        {menuItems.length === 0 ? (
          <p>No suggestions available.</p>
        ) : (
          <ul>
            {menuItems.map((item) => (
              <li key={item.item_id}>
                {item.name} - £{item.price}
                <button onClick={() => handleAddSuggestion(item)}>Suggest</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Items added to suggestion basket */}
      <div>
        <h4>Suggestion Basket:</h4>
        {suggestions.length === 0 ? (
          <p>No suggestions added yet.</p>
        ) : (
          <ul>
            {suggestions.map((sItem, index) => (
              <li key={index}>
                {sItem.name} - £{sItem.price}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Confirm and Back Buttons */}
      <button onClick={handleConfirmSuggestions}>
        Confirm Suggestions → Add to Actual Order
      </button>

      <button onClick={onBack} style={{ marginLeft: "10px" }}>
        Back
      </button>
    </div>
  );
};

export default SuggestionScreen;
