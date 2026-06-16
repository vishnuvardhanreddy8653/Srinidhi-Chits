<?php
require_once '../config/database.php';
header('Content-Type: application/json');

if($_SERVER['REQUEST_METHOD']==='GET'){
    $pages=$pdo->query("SELECT * FROM page_content")->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($pages);
}
