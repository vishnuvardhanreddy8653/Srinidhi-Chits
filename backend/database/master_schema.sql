CREATE DATABASE IF NOT EXISTS srinidhi_chits;
USE srinidhi_chits;

-- 1. users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role VARCHAR(50) DEFAULT 'USER',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. chits table
CREATE TABLE IF NOT EXISTS chits (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    durationMonths INT NOT NULL,
    membersCount INT NOT NULL,
    description TEXT
);

-- 3. subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    chit_id BIGINT NOT NULL,
    status VARCHAR(50),
    join_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (chit_id) REFERENCES chits(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_chit_id (chit_id)
);

-- 4. payments table
CREATE TABLE IF NOT EXISTS payments (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    subscription_id BIGINT NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50),
    FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE CASCADE,
    INDEX idx_subscription_id (subscription_id)
);

-- 5. branches table
CREATE TABLE IF NOT EXISTS branches (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(50),
    email VARCHAR(255)
);

-- 6. gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    image_url VARCHAR(500) NOT NULL,
    caption VARCHAR(255)
);

-- 7. page_content table
CREATE TABLE IF NOT EXISTS page_content (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    page_key VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(255),
    content LONGTEXT
);

-- 8. chatbot_logs table
CREATE TABLE IF NOT EXISTS chatbot_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    message TEXT NOT NULL,
    response TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
