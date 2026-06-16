<?php
require '../config/database.php';
$data=json_decode(file_get_contents('php://input'),true);

$stmt=$pdo->prepare("SELECT id FROM users WHERE email=?");
$stmt->execute([$data['email']]);
if($stmt->fetch()){
 http_response_code(400);
 echo json_encode(['message'=>'Error: Email is already in use!']);
 exit;
}

$hash=password_hash($data['password'], PASSWORD_BCRYPT);

$stmt=$pdo->prepare(
"INSERT INTO users(name,email,password,phone,role) VALUES(?,?,?,?,?)"
);
$stmt->execute([
$data['name'],
$data['email'],
$hash,
$data['phone'] ?? '',
'USER'
]);

echo json_encode(['message'=>'User registered successfully!']);
