-- Create Customers Table
CREATE TABLE Customers (
    customer_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    phone_number VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Menu_Items Table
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
CREATE TABLE Order_Items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    item_id INT REFERENCES Menu_Items(item_id) ON DELETE CASCADE,
    quantity INT NOT NULL CHECK (quantity > 0),
    price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) CHECK (status IN ('Pending', 'Preparing', 'Ready', 'Served')) DEFAULT 'Pending'
);

-- Create Waiters Table
CREATE TABLE Waiters (
    waiter_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone_number VARCHAR(20) UNIQUE
);

-- Create Kitchen_Staff Table
CREATE TABLE Kitchen_Staff (
    staff_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone_number VARCHAR(20) UNIQUE
);

-- Create Order_Tracking Table
CREATE TABLE Order_Tracking (
    tracking_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    waiter_id INT REFERENCES Waiters(waiter_id) ON DELETE SET NULL,
    kitchen_staff_id INT REFERENCES Kitchen_Staff(staff_id) ON DELETE SET NULL,
    status VARCHAR(50) CHECK (status IN ('Received', 'Preparing', 'Ready for Delivery', 'Delivered')) DEFAULT 'Received',
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Notifications Table
CREATE TABLE Notifications (
    notification_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES Orders(order_id) ON DELETE CASCADE,
    waiter_id INT REFERENCES Waiters(waiter_id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    status BOOLEAN DEFAULT FALSE,  -- False means unread
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Waiter Requests Table
CREATE TABLE Waiter_Requests (
    request_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES Customers(customer_id) ON DELETE SET NULL,
    waiter_id INT REFERENCES Waiters(waiter_id) ON DELETE SET NULL,
    request_type VARCHAR(100) CHECK (request_type IN ('Assistance', 'Order Issue', 'Billing', 'Other')),
    status VARCHAR(50) CHECK (status IN ('Pending', 'Resolved')) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
