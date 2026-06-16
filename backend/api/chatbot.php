<?php
require_once '../config/database.php';
header('Content-Type: application/json');

$data=json_decode(file_get_contents('php://input'),true);
$message=$data['message'] ?? '';

if(trim($message)===''){
 http_response_code(400);
 echo json_encode(['message'=>'Message is required']);
 exit;
}

$lower=strtolower($message);
$response="I'm sorry, I don't understand that. You can ask me about withdrawals, missed payments, or how chit plans work.";

if(strpos($lower,'withdraw')!==false){
 $response="You can withdraw your chit amount after winning an auction or at the end of the chit duration.";
} elseif(strpos($lower,'miss')!==false || strpos($lower,'payment')!==false){
 $response="If you miss a payment, a penalty may apply according to plan terms.";
} elseif(strpos($lower,'loan')!==false){
 $response="We offer loans to eligible members. Check your dashboard for eligibility.";
} elseif(strpos($lower,'scheme')!==false || strpos($lower,'plan')!==false){
 $response="We provide multiple chit plans with varying durations and payouts.";
}

echo json_encode(['response'=>$response]);
