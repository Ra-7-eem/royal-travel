<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * API Configuration & Database Connection
 * Version: 3.0
 */

// Disable direct display of PHP warnings to keep JSON responses clean in production
ini_set('display_errors', '0');
error_reporting(E_ALL);

// Set default timezone & encoding
date_default_timezone_set('Asia/Jerusalem');
mb_internal_encoding('UTF-8');

// Response headers: JSON UTF-8 + CORS support + No-Cache
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, no-store, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Session configuration for Admin Auth
if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => 86400 * 7, // 7 days
        'path'     => '/',
        'domain'   => '',
        'secure'   => isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on',
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();
}

// Default Database Credentials
$DB_CONFIG = [
    'host'    => 'localhost',
    'port'    => 3307, // Configured for XAMPP (Port 3307)
    'dbname'  => 'royal_travel',
    'charset' => 'utf8mb4',
    'user'    => 'root',
    'pass'    => ''
];

// Allow optional local config override (e.g. config.local.php for cPanel or custom host)
if (file_exists(__DIR__ . '/config.local.php')) {
    $localConfig = include __DIR__ . '/config.local.php';
    if (is_array($localConfig)) {
        $DB_CONFIG = array_merge($DB_CONFIG, $localConfig);
    }
}

/**
 * Get PDO Database Connection
 * @return PDO
 */
function getDb() {
    global $DB_CONFIG;
    static $pdo = null;

    if ($pdo === null) {
        $portsToTry = [];
        if (!empty($DB_CONFIG['port'])) $portsToTry[] = (int)$DB_CONFIG['port'];
        if (!in_array(3307, $portsToTry)) $portsToTry[] = 3307; // XAMPP custom port
        if (!in_array(3306, $portsToTry)) $portsToTry[] = 3306; // Standard MySQL port

        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci",
            PDO::MYSQL_ATTR_MULTI_STATEMENTS => true
        ];

        $lastException = null;

        foreach ($portsToTry as $port) {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                $DB_CONFIG['host'],
                $port,
                $DB_CONFIG['dbname'],
                $DB_CONFIG['charset']
            );

            try {
                $pdo = new PDO($dsn, $DB_CONFIG['user'], $DB_CONFIG['pass'], $options);
                $DB_CONFIG['port'] = $port;
                break;
            } catch (PDOException $e) {
                $lastException = $e;
                // If database does not exist (Error 1049), auto-create it
                if ($e->getCode() == 1049 || strpos($e->getMessage(), 'Unknown database') !== false) {
                    try {
                        $rootDsn = sprintf('mysql:host=%s;port=%d;charset=%s', $DB_CONFIG['host'], $port, $DB_CONFIG['charset']);
                        $tempPdo = new PDO($rootDsn, $DB_CONFIG['user'], $DB_CONFIG['pass'], $options);
                        $tempPdo->exec("CREATE DATABASE IF NOT EXISTS `{$DB_CONFIG['dbname']}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
                        $pdo = new PDO($dsn, $DB_CONFIG['user'], $DB_CONFIG['pass'], $options);
                        $DB_CONFIG['port'] = $port;
                        break;
                    } catch (Exception $ex) {}
                }
            }
        }

        if ($pdo === null && $lastException) {
            jsonError('فشل الاتصال بقاعدة البيانات. تأكد من تشغيل خادم MySQL في XAMPP وصحة بيانات الاتصال في api/config.php', 500, [
                'pdo_error' => $lastException->getMessage()
            ]);
        }
    }

    return $pdo;
}

/**
 * Helper to return standard JSON success response
 */
function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode([
        'success'   => true,
        'timestamp' => date('c'),
        'data'      => $data
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Helper to return standard JSON error response
 */
function jsonError($message, $statusCode = 400, $details = null) {
    http_response_code($statusCode);
    $res = [
        'success'   => false,
        'timestamp' => date('c'),
        'error'     => $message
    ];
    if ($details !== null) {
        $res['details'] = $details;
    }
    echo json_encode($res, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Read JSON input from request body
 */
function getRequestJson() {
    $raw = file_get_contents('php://input');
    if (empty($raw)) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

/**
 * Check if Admin is authenticated via session
 */
function isAdminLoggedIn() {
    return !empty($_SESSION['admin_logged_in']) && !empty($_SESSION['admin_user']);
}

/**
 * Enforce Admin Authentication
 */
function requireAdminAuth() {
    if (!isAdminLoggedIn()) {
        jsonError('غير مصرح لك بالوصول. يرجى تسجيل الدخول إلى لوحة التحكم أولاً.', 401);
    }
}

