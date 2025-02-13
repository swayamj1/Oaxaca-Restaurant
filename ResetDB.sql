-- Disable foreign key checks
SET session_replication_role = 'replica';

-- Drop tables if they exist
DROP TABLE IF EXISTS Order_Items CASCADE;
DROP TABLE IF EXISTS Orders CASCADE;
DROP TABLE IF EXISTS Payments CASCADE;
DROP TABLE IF EXISTS Reviews CASCADE;
DROP TABLE IF EXISTS Notifications CASCADE;
DROP TABLE IF EXISTS Waiter_Requests CASCADE;
DROP TABLE IF EXISTS Order_Tracking CASCADE;
DROP TABLE IF EXISTS Delivery_Tracking CASCADE;
DROP TABLE IF EXISTS Customers CASCADE;
DROP TABLE IF EXISTS Menu_Items CASCADE;
DROP TABLE IF EXISTS Waiters CASCADE;
DROP TABLE IF EXISTS Kitchen_Staff CASCADE;
DROP TABLE IF EXISTS Delivery_Staff CASCADE;

-- Re-enable foreign key checks
SET session_replication_role = 'origin';

CREATE TABLE Customers (
    customer_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    phone_number VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO Customers (name, phone_number, email) VALUES 
('Allec Brainerd', '07867241540', 'allecbrainerd814@gmail.com'),
('Allen Brainerd', '0987654321', 'abreinerd@gmail.com');


-- Confirmation message
SELECT 'Database Reset Successfully!' AS confirmation;
