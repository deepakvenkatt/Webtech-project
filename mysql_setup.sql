-- Create database
CREATE DATABASE IF NOT EXISTS quickbite;

-- Use the database
USE quickbite;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Optional: Create a test user (password: 'password123' hashed)
-- INSERT INTO users (fullName, email, password) VALUES ('Test User', 'test@example.com', '$2a$10$example.hash.here');