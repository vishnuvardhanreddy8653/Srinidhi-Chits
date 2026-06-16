<?php
require_once '../config/database.php';
require_once '../auth/AuthMiddleware.php';
header('Content-Type: application/json');

switch($_SERVER['REQUEST_METHOD']) {

case 'GET':
    $stmt=$pdo->query(
      "SELECT id,user_id,chit_id,status,join_date FROM subscriptions"
    );
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    break;

case 'POST':
    $data=json_decode(file_get_contents('php://input'), true);

    $stmt=$pdo->prepare(
      "INSERT INTO subscriptions(user_id,chit_id,status,join_date)
       VALUES(?,?,?,NOW())"
    );

    $stmt->execute([
      $data['userId'],
      $data['chitId'],
      $data['status'] ?? 'ACTIVE'
    ]);

    echo json_encode(['message'=>'Subscription created successfully']);
    break;
}
