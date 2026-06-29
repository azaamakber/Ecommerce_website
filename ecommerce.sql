DROP DATABASE IF EXISTS ecommerce_db;

CREATE DATABASE ecommerce_db;


CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255),
    google_id VARCHAR(255),
    profile_picture VARCHAR(255),
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    image VARCHAR(255)
);
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price NUMERIC(10,2) NOT NULL,
    stock INTEGER DEFAULT 0,
    image VARCHAR(255),
    category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE cart (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1
);
CREATE TABLE addresses (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(100),
    phone VARCHAR(20),
    country VARCHAR(100),
    city VARCHAR(100),
    state VARCHAR(100),
    street VARCHAR(255),
    postal_code VARCHAR(20)
);
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    address_id INTEGER REFERENCES addresses(id),
    total NUMERIC(10,2),
    status VARCHAR(20) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER,
    price NUMERIC(10,2)
);
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE wishlist (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE
);


INSERT INTO categories (name, image)
VALUES
('Mobiles','mobiles.jpg'),
('Laptops','laptops.jpg'),
('Fashion','fashion.jpg'),
('Shoes','shoes.jpg'),
('Sports','sports.jpg'),
('Books','books.jpg'),
('Electronics','electronics.jpg'),
('Home Appliances','home-appliances.jpg'),
('Watches','watches.jpg'),
('Groceries','groceries.jpg');
INSERT INTO products
(name, description, price, stock, image, category_id)
VALUES

('iPhone 15 Pro',
'Apple flagship smartphone',
350000,
20,
'product-phone.jpg',
1),

('Dell XPS 15',
'Powerful business laptop',
280000,
12,
'product-laptop.jpg',
2),

('Nike Air Max',
'Comfortable running shoes',
25000,
50,
'product-shoes.jpg',
4),

('Apple Watch Series 9',
'Smart watch',
90000,
15,
'product-watch.jpg',
9),

('Sony WH-1000XM5',
'Noise cancelling headphones',
85000,
25,
'product-headphones.jpg',
7),

('Harry Potter Book Set',
'Complete collection',
12000,
18,
'product-book.jpg',
6);
INSERT INTO users
(name,email,password,role)
VALUES
(
'Admin',
'admin@gmail.com',
'admin123',
'admin'
);

SELECT * FROM categories;

SELECT * FROM products;

SELECT * FROM users;

SELECT * FROM orders;

SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'orders';

SELECT current_database();

SELECT column_name
FROM information_schema.columns
WHERE table_name = 'users';
ALTER TABLE users
RENAME COLUMN name TO full_name;
UPDATE users
SET role='admin'
WHERE email='azaam@gmail.com';


SELECT id,full_name,email,role
FROM users;

ALTER TABLE orders
RENAME COLUMN total TO total_amount;

ALTER TABLE orders
DROP COLUMN address_id;

ALTER TABLE orders
ADD COLUMN shipping_address TEXT;

ALTER TABLE orders
ADD COLUMN payment_method VARCHAR(100);

SELECT COUNT(*) FROM users;

SELECT * FROM cart;

SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'cart';


SELECT column_name
FROM information_schema.columns
WHERE table_name = 'reviews';

SELECT * FROM reviews;

CREATE TABLE password_otps (

    id SERIAL PRIMARY KEY,

    email VARCHAR(255) NOT NULL,

    otp VARCHAR(6) NOT NULL,

    expires_at TIMESTAMP NOT NULL

);

SELECT id, full_name, email, password
FROM users;