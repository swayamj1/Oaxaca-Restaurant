import React, { useState } from "react";
import Sidebar from "../Waiter/Sidebar";  
import tempMenuData from "../../data/tempMenuData"; 

const MenuApp = () => {
  const [selectedCategory, setSelectedCategory] = useState("Food");
  const filteredMenuItems = tempMenuData.filter(item => item.category.toLowerCase() === selectedCategory.toLowerCase());

  //debug logs
  console.log(tempMenuData);
  console.log("Filtered Items:", filteredMenuItems);

  return (
    <div style={{ display: "flex" }}>

      <div style={{ marginLeft: "20px", flex: 1 }}>
      <header>Oaxaca - Authentic Mexican Cuisine</header>
        <h1>{selectedCategory} Menu</h1>
        <ul>
          {filteredMenuItems.map(item => (
            <li key={item.id}>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <p>Price: ${item.price}</p>
              <p>Calories: {item.calories}</p>
              <p>Allergens: {item.allergens.join(", ") || "None"}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MenuApp;
