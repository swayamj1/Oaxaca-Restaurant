-- Reset Tables (Optional: Only use if needed)
TRUNCATE TABLE Order_Items RESTART IDENTITY CASCADE;
TRUNCATE TABLE Orders RESTART IDENTITY CASCADE;
TRUNCATE TABLE Customers RESTART IDENTITY CASCADE;
TRUNCATE TABLE Menu_Items RESTART IDENTITY CASCADE;
TRUNCATE TABLE Waiters RESTART IDENTITY CASCADE;
TRUNCATE TABLE Kitchen_Staff RESTART IDENTITY CASCADE;
TRUNCATE TABLE Notifications RESTART IDENTITY CASCADE;
TRUNCATE TABLE Waiter_Requests RESTART IDENTITY CASCADE;

-- Insert Sample Customers
INSERT INTO Customers (name, phone_number, email) VALUES 
('Allec Brainerd', '07867241540', 'allecbrainerd814@gmail.com'),
('Allen Brainerd', '0987654321', 'abreinerd@gmail.com');

-- Insert Menu Items from Oaxaca Restaurant
INSERT INTO Menu_Items (name, description, price, category, calories, allergens, vegetarian, gluten_free, availability) VALUES 
('Guacamole & Chips', 'Freshly made guacamole served with crispy tortilla chips.', 6.99, 'Starters', 300, 'None', TRUE, TRUE, TRUE),
('Queso Fundido', 'Melted cheese dip with chorizo and tortilla chips.', 7.99, 'Starters', 500, 'Dairy', FALSE, FALSE, TRUE),
('Tacos Al Pastor', 'Marinated pork with pineapple, onions, and cilantro in soft tortillas.', 12.99, 'Mains', 450, 'None', FALSE, FALSE, TRUE),
('Enchiladas Verdes', 'Corn tortillas filled with chicken, topped with green salsa and cheese.', 14.99, 'Mains', 600, 'Dairy', FALSE, FALSE, TRUE),
('Rice & Beans', 'Traditional Mexican rice served with refried beans.', 0.00, 'Sides', 250, 'None', TRUE, TRUE, TRUE);

-- Insert Sample Waiters
INSERT INTO Waiters (name, email, phone_number) VALUES 
('Alice Johnson', 'alice.johnson@gmail.com', '9998623314'),
('Bob Williams', 'bob.williams@gmail.com', '9601447122');

-- Insert Sample Kitchen Staff
INSERT INTO Kitchen_Staff (name, email, phone_number) VALUES 
('Charlie Brown', 'charlie.brown@example.com', '101039632'),
('David Green', 'david.green@example.com', '90999050');

-- Insert Sample Orders (Using Correct Customer IDs)
INSERT INTO Orders (customer_id, order_status, total_price) VALUES 
((SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com'), 'Pending', 23.49),
((SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com'), 'Pending', 14.99);

-- Insert Sample Order Items (Using Correct Order IDs)
INSERT INTO Order_Items (order_id, item_id, quantity, price, status) VALUES 
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com')), 1, 1, 12.99, 'Pending'),
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com')), 2, 1, 10.50, 'Pending'),
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com')), 4, 1, 14.99, 'Pending');

-- Insert Sample Notifications
INSERT INTO Notifications (order_id, waiter_id, message, status) VALUES 
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com')), 1, 'Order #1 is ready for delivery.', FALSE),
((SELECT order_id FROM Orders WHERE customer_id = (SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com')), 2, 'Order #2 is ready for delivery.', FALSE);

-- Insert Sample Waiter Requests
INSERT INTO Waiter_Requests (customer_id, waiter_id, request_type, status) VALUES 
((SELECT customer_id FROM Customers WHERE email = 'allecbrainerd814@gmail.com'), 1, 'Assistance', 'Pending'),
((SELECT customer_id FROM Customers WHERE email = 'abreinerd@gmail.com'), 2, 'Billing', 'Pending');

