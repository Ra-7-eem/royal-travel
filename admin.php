<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Protected Admin Gateway (admin.php)
 * Enforces server-side authentication before serving the admin panel
 */

require_once __DIR__ . '/api/config.php';

if (!isAdminLoggedIn()) {
    header('Location: login.html');
    exit;
}

// User is authenticated, serve admin panel
include __DIR__ . '/admin.html';

