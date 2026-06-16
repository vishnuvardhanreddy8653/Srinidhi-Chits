<?php
require_once '../config/database.php';
require_once '../auth/AuthMiddleware.php';
header('Content-Type: application/json');

switch($_SERVER['REQUEST_METHOD']) {

case 'GET':
    $stmt=$pdo->query(
      "SELECT id,subscription_id,amount,payment_date,status FROM payments"
    );
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    break;

case 'POST':
    $data=json_decode(file_get_contents('php://input'), true);

    $stmt=$pdo->prepare(
      "INSERT INTO payments(subscription_id,amount,payment_date,status)
       VALUES(?,?,NOW(),?)"
    );

    $stmt->execute([
      $data['subscriptionId'],
      $data['amount'],
      $data['status'] ?? 'PAID'
    ]);

    echo json_encode(['message'=>'Payment recorded successfully']);
    break;
}
