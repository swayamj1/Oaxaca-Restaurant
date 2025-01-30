CREATE TABLE Restraurant (
    RestaurantId LONG PRIMARY KEY,
    Location VARCHAR(255) NOT NULL,
    Tables INT NOT NULL,
    Menu LIST NOTNULL 
);

CREATE TABLE Menu (
    MenuItems TEXT[] NOTNULL,
    DrinkItems TEXT[] NOTNULL,
);

CREATE TABLE MenuItems (
    ItemId LONG PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(255),
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100),
    calories INT,
    allergens TEXT[],
    availability BOOLEAN DEFAULT TRUE,
);

CREATE TABLE DrinkItems (
    ItemId LONG PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(255),
    price DECIMAL(10,2) NOT NULL,
    volume VARCHAR(10),
    calories INT,
    allergens TEXT[],
    availability BOOLEAN DEFAULT TRUE,
);

CREATE TABLE Customers (
    customer_id LONG PRIMARY KEY,
    name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100)
);

CREATE TABLE Waiters (
    waiter_id LONG PRIMARY KEY,
    name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    location_id INT REFERENCES Locations(location_id)
);

CREATE TABLE KitchenStaff (
    staff_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    location_id INT REFERENCES Locations(location_id)
);
