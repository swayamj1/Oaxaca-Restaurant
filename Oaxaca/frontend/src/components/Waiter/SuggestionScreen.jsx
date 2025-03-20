import React, { useState, useEffect } from "react";
import axios from "axios";

const SuggestionScreen = ({ orderId, onBack }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // For example, fetch menu items from /api/menu
    axios.get("/api/menu")
      .then(response => setMenuItems(response.data))
      .catch(error => console.error("Error fetching menu:", error));
  }, []);

  const handleAddSuggestion = (item) => {
    // If item is already in suggestions, optionally update quantity
    // For simplicity, just push it in
    setSuggestions(prev => [...prev, item]);
  };

  const handleConfirmSuggestions = async () => {
    if (suggestions.length === 0) {
      alert("No suggestions to confirm.");
      return;
    }
    try {
      /**
       * Usually you'd call your "add item to order" endpoint in a loop,
       * or else create a dedicated "bulk-add" endpoint that accepts an array of item IDs.
       */
      for (const suggestionItem of suggestions) {
        const payload = {
          itemId: suggestionItem.item_id, // or suggestionItem.id
          quantity: 1,                    // or a quantity you track
        };
        await axios.post(`/api/orders/${orderId}/items`, payload);
      }
      alert("Suggestions confirmed and added to the order.");
      // Clear the basket or do some other UI update
      setSuggestions([]);
    } catch (error) {
      console.error("Error adding suggestions:", error);
      alert("Failed to add suggestions to the order.");
    }
  };

  return (
    <div>
      <h3>Suggestion Screen for Order #{orderId}</h3>

      <div>
        <h4>Available Items:</h4>
        {menuItems.length === 0 ? (
          <p>No menu items available.</p>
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
