CREATE TABLE chits(
 id BIGINT PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(255),
 amount DECIMAL(15,2),
 durationMonths INT,
 membersCount INT,
 description TEXT
);
