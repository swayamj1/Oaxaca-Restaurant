-- Migration 1: Add Loyalty Points to Customers
ALTER TABLE Customers ADD COLUMN loyalty_points INT DEFAULT 0;

-- Migration 2: Add Discount Code to Orders
ALTER TABLE Orders ADD COLUMN discount_code VARCHAR(50);

-- Migration 3: Add Payment Timestamp to Payments
ALTER TABLE Payments ADD COLUMN payment_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Migration 4: Add Delivery Notes for Orders
ALTER TABLE Delivery_Tracking ADD COLUMN delivery_notes TEXT;

-- Migration 5: Allow 'Refunded' in Order Status
ALTER TABLE Orders 
    DROP CONSTRAINT orders_order_status_check,
    ADD CONSTRAINT orders_order_status_check CHECK (order_status IN ('Pending', 'Confirmed', 'In Progress', 'Ready', 'Delivered', 'Cancelled', 'Refunded'));

-- Migration 6: Add Payment Method Details to Payments
ALTER TABLE Payments ADD COLUMN payment_details TEXT;

-- Migration 7: Add Review Timestamp to Reviews
ALTER TABLE Reviews ADD COLUMN review_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Confirm migrations applied
SELECT 'Migration Applied Successfully!' AS confirmation;
