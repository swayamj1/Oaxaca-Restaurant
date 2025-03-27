import React, { useState, useEffect } from "react";
import axios from "axios";

const SuggestionScreen = ({ orderId, onBack }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Fetch suggested items from the new endpoint
    axios.get(`/api/waiters/orders/${orderId}/suggestions`)
      .then(response => setMenuItems(response.data))
      .catch(error => console.error("Error fetching suggestions:", error));
  }, [orderId]);

  const handleAddSuggestion = (item) => {
    setSuggestions(prev => [...prev, item]);
  };

  const handleConfirmSuggestions = async () => {
    if (suggestions.length === 0) {
      alert("No suggestions to confirm.");
      return;
    }
    try {
      // Add each suggested item to the order
      for (const suggestionItem of suggestions) {
        const payload = {
          itemId: suggestionItem.item_id, // or suggestionItem.id if applicable
          quantity: 1,
        };
        await axios.post(`/api/waiters/orders/${orderId}/add-item`, payload);
      }
      alert("Suggestions confirmed and added to the order.");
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
