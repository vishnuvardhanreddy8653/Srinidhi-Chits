<?php
define('DB_HOST', 'localhost');
define('DB_NAME', 'srinidhi_chits');
define('DB_USER', 'root');
define('DB_PASSWORD', 'Vishnu@1234');

try {
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $pdo = new PDO($dsn, DB_USER, DB_PASSWORD);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
?>
