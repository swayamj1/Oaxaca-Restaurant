// Mock data for testing the manager dashboard

// Helper function to generate random dates within the last 24 hours
const getRandomRecentDate = (hoursAgo = 24) => {
  const date = new Date();
  date.setHours(date.getHours() - Math.floor(Math.random() * hoursAgo));
  return date.toISOString();
};

// Mock tables data
export const mockTables = [
  {
    id: 1,
    tableNumber: 1,
    capacity: 4,
    status: 'FREE',
    lastStatusChangeTime: getRandomRecentDate(2)
  },
  {
    id: 2,
    tableNumber: 2,
    capacity: 2,
    status: 'OCCUPIED',
    lastStatusChangeTime: getRandomRecentDate(1)
  },
  {
    id: 3,
    tableNumber: 3,
    capacity: 6,
    status: 'NEEDS_HELP',
    lastStatusChangeTime: getRandomRecentDate(0.2) // Recent help request
  },
  {
    id: 4,
    tableNumber: 4,
    capacity: 4,
    status: 'OCCUPIED',
    lastStatusChangeTime: getRandomRecentDate(0.5)
  },
  {
    id: 5,
    tableNumber: 5,
    capacity: 8,
    status: 'FREE',
    lastStatusChangeTime: getRandomRecentDate(3)
  },
  {
    id: 6,
    tableNumber: 6,
    capacity: 2,
    status: 'OCCUPIED',
    lastStatusChangeTime: getRandomRecentDate(1.5)
  },
  {
    id: 7,
    tableNumber: 7,
    capacity: 4,
    status: 'NEEDS_HELP',
    lastStatusChangeTime: getRandomRecentDate(0.1) // Very recent help request
  },
  {
    id: 8,
    tableNumber: 8,
    capacity: 6,
    status: 'FREE',
    lastStatusChangeTime: getRandomRecentDate(4)
  }
];

// Mock orders data
export const mockOrders = [
  {
    id: 1001,
    tableNumber: 2,
    status: 'CONFIRMED',
    createdAt: getRandomRecentDate(0.5),
    items: [
      { id: 1, name: 'Guacamole', description: 'Fresh avocado dip', price: 5.99, quantity: 1 },
      { id: 2, name: 'Chicken Fajitas', description: 'Sizzling chicken with peppers', price: 14.99, quantity: 2 }
    ],
    specialInstructions: 'Extra spicy please'
  },
  {
    id: 1002,
    tableNumber: 4,
    status: 'IN_PROGRESS',
    createdAt: getRandomRecentDate(0.7),
    items: [
      { id: 3, name: 'Beef Tacos', description: 'Corn tortillas with beef', price: 9.99, quantity: 3 },
      { id: 4, name: 'Mexican Rice', description: 'Tomato-infused rice', price: 3.99, quantity: 1 },
      { id: 5, name: 'Churros', description: 'Fried dough with cinnamon sugar', price: 4.99, quantity: 2 }
    ]
  },
  {
    id: 1003,
    tableNumber: 6,
    status: 'READY',
    createdAt: getRandomRecentDate(1),
    items: [
      { id: 6, name: 'Quesadilla', description: 'Cheese-filled tortilla', price: 8.99, quantity: 1 },
      { id: 7, name: 'Nachos', description: 'Tortilla chips with toppings', price: 7.99, quantity: 1 }
    ]
  },
  {
    id: 1004,
    tableNumber: 3,
    status: 'PENDING',
    createdAt: getRandomRecentDate(0.1),
    items: [
      { id: 8, name: 'Enchiladas', description: 'Rolled tortillas with sauce', price: 12.99, quantity: 2 },
      { id: 9, name: 'Margarita', description: 'Classic lime cocktail', price: 6.99, quantity: 2 }
    ]
  },
  {
    id: 1005,
    tableNumber: 7,
    status: 'DELIVERED',
    createdAt: getRandomRecentDate(2),
    items: [
      { id: 10, name: 'Burrito Bowl', description: 'Deconstructed burrito', price: 10.99, quantity: 1 },
      { id: 11, name: 'Horchata', description: 'Rice milk drink', price: 3.99, quantity: 1 }
    ]
  },
  {
    id: 1006,
    tableNumber: 1,
    status: 'CANCELLED',
    createdAt: getRandomRecentDate(3),
    items: [
      { id: 12, name: 'Tostadas', description: 'Crispy corn tortillas', price: 8.99, quantity: 2 }
    ]
  }
];

// Mock inventory data
export const mockInventory = [
  {
    id: 101,
    name: 'Avocados',
    category: 'produce',
    currentStock: 15,
    threshold: 20,
    unit: 'kg'
  },
  {
    id: 102,
    name: 'Chicken',
    category: 'meat',
    currentStock: 8,
    threshold: 10,
    unit: 'kg'
  },
  {
    id: 103,
    name: 'Beef',
    category: 'meat',
    currentStock: 12,
    threshold: 15,
    unit: 'kg'
  },
  {
    id: 104,
    name: 'Corn Tortillas',
    category: 'bakery',
    currentStock: 50,
    threshold: 100,
    unit: 'pieces'
  },
  {
    id: 105,
    name: 'Flour Tortillas',
    category: 'bakery',
    currentStock: 75,
    threshold: 100,
    unit: 'pieces'
  },
  {
    id: 106,
    name: 'Tomatoes',
    category: 'produce',
    currentStock: 5,
    threshold: 20,
    unit: 'kg'
  },
  {
    id: 107,
    name: 'Onions',
    category: 'produce',
    currentStock: 18,
    threshold: 20,
    unit: 'kg'
  },
  {
    id: 108,
    name: 'Cheese',
    category: 'dairy',
    currentStock: 7,
    threshold: 15,
    unit: 'kg'
  },
  {
    id: 109,
    name: 'Limes',
    category: 'produce',
    currentStock: 3,
    threshold: 20,
    unit: 'kg'
  },
  {
    id: 110,
    name: 'Tequila',
    category: 'alcohol',
    currentStock: 8,
    threshold: 10,
    unit: 'bottles'
  },
  {
    id: 111,
    name: 'Rice',
    category: 'grains',
    currentStock: 25,
    threshold: 20,
    unit: 'kg'
  },
  {
    id: 112,
    name: 'Beans',
    category: 'grains',
    currentStock: 30,
    threshold: 20,
    unit: 'kg'
  }
];

// Mock API functions
export const mockApi = {
  // Get all tables
  getTables: () => {
    return Promise.resolve(mockTables);
  },
  
  // Get all orders
  getOrders: () => {
    return Promise.resolve(mockOrders);
  },
  
  // Get all inventory items
  getInventory: () => {
    return Promise.resolve(mockInventory);
  },
  
  // Resolve help request for a table
  resolveHelpRequest: (tableNumber) => {
    const updatedTables = mockTables.map(table => 
      table.tableNumber === tableNumber 
        ? { ...table, status: 'OCCUPIED', lastStatusChangeTime: new Date().toISOString() } 
        : table
    );
    
    return Promise.resolve(updatedTables);
  },
  
  // Update inventory stock level
  updateStockLevel: (itemId, newStockLevel) => {
    const updatedInventory = mockInventory.map(item => 
      item.id === itemId 
        ? { ...item, currentStock: newStockLevel } 
        : item
    );
    
    return Promise.resolve(updatedInventory);
  }
};

export default mockApi; 