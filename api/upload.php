<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Image & Media Upload Handler (api/upload.php)
 * Secure image upload for destination covers, hotels, and activities
 */

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('طريقة الطلب غير مدعومة', 405);
}

// Check if file was uploaded
if (!isset($_FILES['file']) && !isset($_FILES['image'])) {
    jsonError('لم يتم إرسال أي ملف للرفع', 400);
}

$file = $_FILES['file'] ?? $_FILES['image'];

if ($file['error'] !== UPLOAD_ERR_OK) {
    jsonError('حدث خطأ أثناء رفع الملف: رمز الخطأ ' . $file['error'], 400);
}

// Max 12MB
$maxSize = 12 * 1024 * 1024;
if ($file['size'] > $maxSize) {
    jsonError('حجم الملف كبير جداً. الحد الأقصى المسموح به هو 12 ميجابايت.', 400);
}

// Validate MIME type
$allowedMimes = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/avif' => 'avif',
    'image/gif'  => 'gif'
];

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mimeType = $finfo->file($file['tmp_name']);

if (!isset($allowedMimes[$mimeType])) {
    jsonError('نوع الملف غير مدعوم. الأنواع المسموحة هي: JPG, PNG, WEBP, AVIF, GIF', 400);
}

$ext = $allowedMimes[$mimeType];

// Ensure upload directory exists
$uploadDir = dirname(__DIR__) . '/uploads';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Generate unique safe filename
$filename = 'royal_' . time() . '_' . bin2hex(random_bytes(6)) . '.' . $ext;
$targetPath = $uploadDir . '/' . $filename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    jsonError('فشل نقل وتخزين الملف على الخادم', 500);
}

// Relative URL to project root
$publicUrl = 'uploads/' . $filename;

jsonResponse([
    'message'  => 'تم رفع الصورة بنجاح',
    'url'      => $publicUrl,
    'filename' => $filename,
    'size'     => $file['size']
], 201);

