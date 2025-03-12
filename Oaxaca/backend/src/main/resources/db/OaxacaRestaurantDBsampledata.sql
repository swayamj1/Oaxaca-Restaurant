-- Insert Sample Menu Items if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Menu_Items LIMIT 1) THEN
        -- Insert Menu Items from Oaxaca Restaurant
        INSERT INTO Menu_Items (name, description, price, category, calories, allergens, vegetarian, gluten_free, availability) VALUES 
        ('Guacamole & Chips', 'Freshly made guacamole served with crispy tortilla chips.', 6.99, 'Starters', 300, 'None', TRUE, TRUE, TRUE),
        ('Queso Fundido', 'Melted cheese dip with chorizo and tortilla chips.', 7.99, 'Starters', 500, 'Dairy', FALSE, FALSE, TRUE),
        ('Tacos Al Pastor', 'Marinated pork with pineapple, onions, and cilantro in soft tortillas.', 12.99, 'Mains', 450, 'None', FALSE, FALSE, TRUE),
        ('Enchiladas Verdes', 'Corn tortillas filled with chicken, topped with green salsa and cheese.', 14.99, 'Mains', 600, 'Dairy', FALSE, FALSE, TRUE),
        ('Rice & Beans', 'Traditional Mexican rice served with refried beans.', 4.50, 'Sides', 250, 'None', TRUE, TRUE, TRUE),
        ('Churros', 'Mexican fried-dough pastry with cinnamon sugar and chocolate dipping sauce.', 5.99, 'Desserts', 350, 'Gluten, Dairy', TRUE, FALSE, TRUE),
        ('Mexican Hot Chocolate', 'Rich hot chocolate with cinnamon and a hint of chili.', 3.99, 'Drinks', 200, 'Dairy', TRUE, TRUE, TRUE),
        ('Horchata', 'Sweet rice milk flavored with cinnamon.', 2.99, 'Drinks', 150, 'None', TRUE, TRUE, TRUE),
        ('Carne Asada', 'Grilled steak served with rice, beans, and tortillas.', 16.99, 'Mains', 700, 'None', FALSE, TRUE, TRUE),
        ('Chiles Rellenos', 'Poblano peppers stuffed with cheese, battered and fried.', 13.99, 'Mains', 550, 'Dairy, Gluten', TRUE, FALSE, TRUE);
        
        RAISE NOTICE 'Menu items inserted successfully';
    ELSE
        RAISE NOTICE 'Menu items already exist, skipping insertion';
    END IF;
END
$$;

-- Insert Sample Customers if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Customers LIMIT 1) THEN
        INSERT INTO Customers (name, phone_number, email) VALUES 
        ('Allec Brainerd', '07867241540', 'allecbrainerd814@gmail.com'),
        ('Allen Brainerd', '0987654321', 'abreinerd@gmail.com');
        
        RAISE NOTICE 'Customers inserted successfully';
    ELSE
        RAISE NOTICE 'Customers already exist, skipping insertion';
    END IF;
END
$$;

-- Insert Sample Orders if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Orders LIMIT 1) THEN
        -- Insert Sample Orders (Using Correct Customer IDs)
        INSERT INTO Orders (customer_id, order_status, total_price) VALUES 
        ((SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com'), 'Pending', 23.49),
        ((SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com'), 'Pending', 14.99);
        
        RAISE NOTICE 'Orders inserted successfully';
    ELSE
        RAISE NOTICE 'Orders already exist, skipping insertion';
    END IF;
END
$$;

-- Insert Sample Order Items if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Order_Items LIMIT 1) THEN
        -- Insert Sample Order Items (Using Correct Order IDs)
        INSERT INTO Order_Items (order_id, item_id, quantity, price, status) VALUES 
        ((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com')), 1, 1, 12.99, 'Pending'),
        ((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com')), 2, 1, 10.50, 'Pending'),
        ((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com')), 4, 1, 14.99, 'Pending');
        
        RAISE NOTICE 'Order items inserted successfully';
    ELSE
        RAISE NOTICE 'Order items already exist, skipping insertion';
    END IF;
END
$$;

-- Insert Sample Waiters if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Waiters LIMIT 1) THEN
        INSERT INTO Waiters (name, email, phone_number) VALUES 
        ('Alice Johnson', 'alice.johnson@gmail.com', '9998623314'),
        ('Bob Williams', 'bob.williams@gmail.com', '9601447122');
        
        RAISE NOTICE 'Waiters inserted successfully';
    ELSE
        RAISE NOTICE 'Waiters already exist, skipping insertion';
    END IF;
END
$$;

-- Insert Sample Kitchen Staff if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Kitchen_Staff LIMIT 1) THEN
        INSERT INTO Kitchen_Staff (name, email, phone_number) VALUES 
        ('Reyan Roziya', 'ReyanRoziya2005@gmail.com', '101039632'),
        ('Neel Christie', 'NeelChristie@gmail.com', '90999050');
        
        RAISE NOTICE 'Kitchen staff inserted successfully';
    ELSE
        RAISE NOTICE 'Kitchen staff already exist, skipping insertion';
    END IF;
END
$$;

-- Insert Sample Notifications
INSERT INTO Notifications (order_id, waiter_id, message, status) VALUES 
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com')), 1, 'Order #1 is ready for delivery.', FALSE),
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com')), 2, 'Order #2 is ready for delivery.', FALSE);

-- Insert Sample Waiter Requests
INSERT INTO Waiter_Requests (customer_id, waiter_id, request_type, status) VALUES 
((SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com'), 1, 'Assistance', 'Pending'),
((SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com'), 2, 'Billing', 'Pending');

--Insert payment for an order
INSERT INTO Payments (order_id, payment_method, payment_status, transaction_id, amount) 
VALUES ((SELECT order_id FROM Orders WHERE customer_id = 1), 'Card', 'Completed', 'TXN123456', 23.49);

--Insert Customer Reviews
INSERT INTO Reviews (customer_id, order_id, rating, review_text) 
VALUES ((SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com'), 
        (SELECT order_id FROM Orders WHERE customer_id = 1), 
        5, 'Amazing food and great service!');


--Assign Delivery Staff and Track Order
INSERT INTO Delivery_Staff (name, email, phone_number) 
VALUES ('Neel Christie', 'NeelChristie@gmail.com', '9876543210');
INSERT INTO Delivery_Tracking (order_id, delivery_staff_id, delivery_status, estimated_delivery_time) 
VALUES ((SELECT order_id FROM Orders WHERE customer_id = 1), 
        (SELECT staff_id FROM Delivery_Staff WHERE email = 'NeelChristie@gmail.com'),
        'Out for Delivery', NOW() + INTERVAL '30 minutes');

--Fetch orders with Payment and Delivery details
SELECT o.order_id, c.name AS customer_name, p.payment_status, p.amount, 
       d.name AS delivery_person, dt.delivery_status, dt.estimated_delivery_time
FROM Orders o
JOIN Customers c ON o.customer_id = c.customer_id
LEFT JOIN Payments p ON o.order_id = p.order_id
LEFT JOIN Delivery_Tracking dt ON o.order_id = dt.order_id
LEFT JOIN Delivery_Staff d ON dt.delivery_staff_id = d.staff_id;

INSERT INTO Payments (order_id, payment_method, payment_status, transaction_id, amount, created_at) 
VALUES (2, 'Card', 'Completed', 'TXN654321', 14.99, NOW());

INSERT INTO Delivery_Tracking (order_id, delivery_staff_id, delivery_status, estimated_delivery_time) 
VALUES (
    2, 
    (SELECT staff_id FROM Delivery_Staff WHERE name = 'Neel Christie' LIMIT 1),
    'Out for Delivery', NOW() + INTERVAL '30 minutes'
);


