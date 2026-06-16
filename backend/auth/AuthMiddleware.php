<?php
require_once 'JwtHelper.php';

$headers = getallheaders();
$token = str_replace('Bearer ', '', $headers['Authorization'] ?? '');

if(!JwtHelper::validateToken($token)){
    http_response_code(401);
    echo json_encode(['message'=>'Unauthorized']);
    exit;
}
