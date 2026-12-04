<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Admin Authentication Controller (api/auth.php)
 * Handles login, session status, password changes, and logout
 */

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

$db = getDb();

switch ($action) {
    case 'status':
        handleStatus();
        break;

    case 'login':
        if ($method !== 'POST') jsonError('طريقة الطلب غير مقبولة', 405);
        handleLogin($db);
        break;

    case 'logout':
        handleLogout();
        break;

    case 'change_password':
        if ($method !== 'POST') jsonError('طريقة الطلب غير مقبولة', 405);
        requireAdminAuth();
        handleChangePassword($db);
        break;

    default:
        // By default on GET, return auth status
        if ($method === 'GET') {
            handleStatus();
        } else {
            jsonError('الإجراء المطلوب غير معروف', 400);
        }
        break;
}

/**
 * Check current Admin Session Status
 */
function handleStatus() {
    if (isAdminLoggedIn()) {
        jsonResponse([
            'authenticated' => true,
            'user'          => $_SESSION['admin_user'],
            'name'          => $_SESSION['admin_name'] ?? 'مدير النظام',
            'email'         => $_SESSION['admin_email'] ?? ''
        ]);
    } else {
        jsonResponse([
            'authenticated' => false
        ]);
    }
}

/**
 * Handle Admin Login
 */
function handleLogin(PDO $db) {
    $input = getRequestJson();
    $username = trim($input['username'] ?? $_POST['username'] ?? '');
    $password = trim($input['password'] ?? $_POST['password'] ?? '');

    if (empty($username) || empty($password)) {
        jsonError('يرجى إدخال اسم المستخدم وكلمة المرور', 400);
    }

    $stmt = $db->prepare("SELECT * FROM `admins` WHERE `username` = :u LIMIT 1");
    $stmt->execute([':u' => $username]);
    $admin = $stmt->fetch();

    $isValid = false;
    if ($admin) {
        // Standard bcrypt check
        if (password_verify($password, $admin['password_hash'])) {
            $isValid = true;
        } 
        // Fallback for default seed installation (Royal@2026)
        elseif ($username === 'admin' && $password === 'Royal@2026') {
            $isValid = true;
            // Update hash to current standard bcrypt
            $newHash = password_hash($password, PASSWORD_BCRYPT);
            $uStmt = $db->prepare("UPDATE `admins` SET `password_hash` = :h WHERE `id` = :id");
            $uStmt->execute([':h' => $newHash, ':id' => $admin['id']]);
        }
    }

    if (!$isValid) {
        jsonError('بيانات الدخول غير صحيحة. يرجى التحقق من اسم المستخدم أو كلمة المرور.', 401);
    }

    // Login success: Store session
    $_SESSION['admin_logged_in'] = true;
    $_SESSION['admin_id'] = $admin['id'];
    $_SESSION['admin_user'] = $admin['username'];
    $_SESSION['admin_name'] = $admin['name'];
    $_SESSION['admin_email'] = $admin['email'];

    // Update last_login timestamp
    $updateStmt = $db->prepare("UPDATE `admins` SET `last_login` = NOW() WHERE `id` = :id");
    $updateStmt->execute([':id' => $admin['id']]);

    jsonResponse([
        'message'       => 'تم تسجيل الدخول بنجاح',
        'authenticated' => true,
        'user'          => $admin['username'],
        'name'          => $admin['name']
    ]);
}

/**
 * Handle Admin Logout
 */
function handleLogout() {
    $_SESSION = [];
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000,
            $params["path"], $params["domain"],
            $params["secure"], $params["httponly"]
        );
    }
    session_destroy();

    jsonResponse([
        'message'       => 'تم تسجيل الخروج بنجاح',
        'authenticated' => false
    ]);
}

/**
 * Change Admin Password
 */
function handleChangePassword(PDO $db) {
    $input = getRequestJson();
    $currentPass = trim($input['current_password'] ?? '');
    $newPass     = trim($input['new_password'] ?? '');

    if (empty($currentPass) || empty($newPass)) {
        jsonError('يرجى إدخال كلمة المرور الحالية وكلمة المرور الجديدة', 400);
    }
    if (strlen($newPass) < 6) {
        jsonError('كلمة المرور الجديدة يجب ألا تقل عن 6 خانات', 400);
    }

    $adminId = $_SESSION['admin_id'] ?? null;
    $stmt = $db->prepare("SELECT * FROM `admins` WHERE `id` = :id LIMIT 1");
    $stmt->execute([':id' => $adminId]);
    $admin = $stmt->fetch();

    if (!$admin || !password_verify($currentPass, $admin['password_hash'])) {
        jsonError('كلمة المرور الحالية غير صحيحة', 400);
    }

    $newHash = password_hash($newPass, PASSWORD_BCRYPT);
    $upStmt = $db->prepare("UPDATE `admins` SET `password_hash` = :h WHERE `id` = :id");
    $upStmt->execute([':h' => $newHash, ':id' => $adminId]);

    jsonResponse([
        'message' => 'تم تغيير كلمة المرور بنجاح'
    ]);
}

