CREATE TABLE payments(
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 subscription_id BIGINT NOT NULL,
 amount DECIMAL(15,2) NOT NULL,
 payment_date DATETIME,
 status VARCHAR(50),
 FOREIGN KEY (subscription_id) REFERENCES subscriptions(id)
);
