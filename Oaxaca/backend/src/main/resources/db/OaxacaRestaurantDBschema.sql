-- Create Restaurant_Tables Table
DROP TABLE IF EXISTS restaurant_tables CASCADE;

CREATE TABLE Restaurant_Tables (
    id SERIAL PRIMARY KEY,
    table_number INT UNIQUE,
    seats INT,
    status VARCHAR(50) CHECK (status IN ('FREE', 'OCCUPIED', 'NEEDS_HELP'))
);

-- Create Customer Table
DROP TABLE IF EXISTS Customers CASCADE;

CREATE TABLE Customer (
    customer_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    phone_number VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Menu_Items Table
DROP TABLE IF EXISTS Menu_Items CASCADE;

CREATE TABLE Menu_Items (
    item_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100),
    calories INT,
    allergens TEXT,
    vegetarian BOOLEAN DEFAULT FALSE,
    gluten_free BOOLEAN DEFAULT FALSE,
    availability BOOLEAN DEFAULT TRUE
);

DROP TABLE IF EXISTS Orders CASCADE;
CREATE TABLE Orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES Customers(customer_id) ON DELETE SET NULL,
    order_status VARCHAR(50) CHECK (order_status IN ('Pending', 'Confirmed', 'In Progress', 'Ready', 'Delivered', 'Cancelled')) DEFAULT 'Pending',
    total_price DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create a trigger function to update `updated_at`
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach the trigger to the `Orders` table
CREATE TRIGGER trigger_update_orders
BEFORE UPDATE ON Orders
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- Create Order_Items Table
DROP TABLE IF EXISTS Order_Items CASCADE;
CREATE TABLE Order_Items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    item_id INT REFERENCES Menu_Items(item_id) ON DELETE CASCADE,
    quantity INT NOT NULL CHECK (quantity > 0),
    price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) CHECK (status IN ('Pending', 'Preparing', 'Ready', 'Served')) DEFAULT 'Pending'
);

-- Create Waiters Table
DROP TABLE IF EXISTS Waiter CASCADE;
CREATE TABLE Waiter (
    waiter_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone_number VARCHAR(20) UNIQUE
);

-- Create Kitchen_Staff Table
DROP TABLE IF EXISTS Kitchen_Staff CASCADE;
CREATE TABLE Kitchen_Staff (
    staff_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone_number VARCHAR(20) UNIQUE
);

-- Create Order_Tracking Table
DROP TABLE IF EXISTS Order_Tracking CASCADE;
CREATE TABLE Order_Tracking (
    tracking_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    waiter_id INT REFERENCES Waiters(waiter_id) ON DELETE SET NULL,
    kitchen_staff_id INT REFERENCES Kitchen_Staff(staff_id) ON DELETE SET NULL,
    status VARCHAR(50) CHECK (status IN ('Received', 'Preparing', 'Ready for Delivery', 'Delivered')) DEFAULT 'Received',
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Notifications Table
DROP TABLE IF EXISTS Notifications CASCADE;
CREATE TABLE Notifications (
    notification_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    waiter_id INT REFERENCES Waiters(waiter_id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    status BOOLEAN DEFAULT FALSE,  -- False means unread
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Waiter Requests Table
DROP TABLE IF EXISTS Waiter_Requests CASCADE;
CREATE TABLE Waiter_Requests (
    request_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES Customers(customer_id) ON DELETE SET NULL,
    waiter_id INT REFERENCES Waiters(waiter_id) ON DELETE SET NULL,
    request_type VARCHAR(100) CHECK (request_type IN ('Assistance', 'Order Issue', 'Billing', 'Other')),
    status VARCHAR(50) CHECK (status IN ('Pending', 'Resolved')) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Payments Table
DROP TABLE IF EXISTS Payments CASCADE;
CREATE TABLE Payments (
    payment_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    payment_method VARCHAR(50) CHECK (payment_method IN ('Cash', 'Card', 'Online', 'Wallet')),
    payment_status VARCHAR(50) CHECK (payment_status IN ('Pending', 'Completed', 'Failed', 'Refunded')) DEFAULT 'Pending',
    transaction_id VARCHAR(100) UNIQUE,
    amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Reviews Table
DROP TABLE IF EXISTS Reviews CASCADE;
CREATE TABLE Reviews (
    review_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES Customers(customer_id) ON DELETE SET NULL,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Delivery_Staff Table
DROP TABLE IF EXISTS Delivery_Staff CASCADE;
CREATE TABLE Delivery_Staff (
    staff_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone_number VARCHAR(20) UNIQUE NOT NULL
);

-- Create Delivery_Tracking Table
DROP TABLE IF EXISTS Delivery_Tracking CASCADE;
CREATE TABLE Delivery_Tracking (
    tracking_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    delivery_staff_id INT REFERENCES Delivery_Staff(staff_id) ON DELETE SET NULL,
    delivery_status VARCHAR(50) CHECK (delivery_status IN ('Dispatched', 'Out for Delivery', 'Delivered', 'Failed')) DEFAULT 'Dispatched',
    estimated_delivery_time TIMESTAMP,
    actual_delivery_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

-- Create Images Table for Menu Items
DROP TABLE IF EXISTS Images CASCADE;

CREATE TABLE Images (
    image_id SERIAL PRIMARY KEY,
    menu_item_id INT REFERENCES Menu_Items(item_id) ON DELETE CASCADE,
    image_url VARCHAR(255) NOT NULL,
    description VARCHAR(255)
);

);

