CREATE TABLE subscriptions(
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 user_id BIGINT NOT NULL,
 chit_id BIGINT NOT NULL,
 status VARCHAR(50),
 join_date DATETIME,
 FOREIGN KEY (user_id) REFERENCES users(id),
 FOREIGN KEY (chit_id) REFERENCES chits(id)
);
