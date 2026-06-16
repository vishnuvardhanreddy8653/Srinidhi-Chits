<?php
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if ($uri === '/') {
    $uri = '/index.html';
}

// Map /api/
if (strpos($uri, '/api/') === 0) {
    $file = __DIR__ . '/backend' . $uri;
    if (file_exists($file)) {
        require $file;
        return true;
    }
}

// Map frontend directories
$frontendDirs = ['/js/', '/css/', '/components/', '/pages/'];
$isFrontendAsset = false;
foreach($frontendDirs as $dir) {
    if (strpos($uri, $dir) === 0) {
        $file = __DIR__ . '/frontend' . $uri;
        $isFrontendAsset = true;
        break;
    }
}

// Try pages without /pages/ prefix if requested directly (e.g. /dashboard.html)
if (!$isFrontendAsset && strpos($uri, '.html') !== false) {
    if (file_exists(__DIR__ . '/frontend/pages' . $uri)) {
        $file = __DIR__ . '/frontend/pages' . $uri;
        $isFrontendAsset = true;
    }
}

// If it's not a special asset dir, try public
if (!$isFrontendAsset) {
    $file = __DIR__ . '/frontend/public' . $uri;
}

if (file_exists($file) && is_file($file)) {
    $ext = pathinfo($file, PATHINFO_EXTENSION);
    $mimeTypes = [
        'html' => 'text/html',
        'css'  => 'text/css',
        'js'   => 'application/javascript',
        'json' => 'application/json',
        'png'  => 'image/png',
        'jpg'  => 'image/jpeg',
        'svg'  => 'image/svg+xml'
    ];
    if (isset($mimeTypes[$ext])) {
        header('Content-Type: ' . $mimeTypes[$ext]);
    }
    readfile($file);
    return true;
}

http_response_code(404);
echo "404 Not Found";
