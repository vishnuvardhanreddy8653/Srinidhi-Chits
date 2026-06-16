<?php
require_once '../config/database.php';
require_once '../auth/AuthMiddleware.php';
header('Content-Type: application/json');

switch($_SERVER['REQUEST_METHOD']){

case 'GET':
    $stmt=$pdo->query(
      "SELECT id,name,amount,durationMonths,membersCount,description FROM chits"
    );
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    break;

case 'POST':
    $data=json_decode(file_get_contents('php://input'),true);

    $stmt=$pdo->prepare(
      "INSERT INTO chits(name,amount,durationMonths,membersCount,description)
       VALUES(?,?,?,?,?)"
    );

    $stmt->execute([
      $data['name'],
      $data['amount'],
      $data['durationMonths'],
      $data['membersCount'],
      $data['description']
    ]);

    echo json_encode([
      'message'=>'Chit created successfully'
    ]);
    break;
}
