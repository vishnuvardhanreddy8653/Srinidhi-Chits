<?php
require '../config/database.php';
require '../auth/JwtHelper.php';
$data=json_decode(file_get_contents('php://input'),true);

$stmt=$pdo->prepare("SELECT * FROM users WHERE email=?");
$stmt->execute([$data['email']]);
$user=$stmt->fetch(PDO::FETCH_ASSOC);

if(!$user || !password_verify($data['password'],$user['password'])){
 http_response_code(401);
 echo json_encode(['message'=>'Invalid credentials']);
 exit;
}

$token = JwtHelper::generateToken([
 'id'=>$user['id'],
 'role'=>$user['role']
]);

echo json_encode([
 'id'=>$user['id'],
 'name'=>$user['name'],
 'email'=>$user['email'],
 'role'=>$user['role'],
 'token'=>$token
]);
