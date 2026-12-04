<?php
/**
 * FAQ destinations API.
 * Reads the current FAQ content from MySQL for the public page and admin dashboard.
 */

require_once __DIR__ . '/config.php';

function ensureFaqTable(PDO $db) {
    static $checked = false;
    if ($checked) return;
    try {
        $db->exec("CREATE TABLE IF NOT EXISTS `faq_destinations` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `slug` VARCHAR(100) NOT NULL UNIQUE,
            `name_ar` VARCHAR(255) NOT NULL,
            `name_en` VARCHAR(255) DEFAULT '',
            `region` VARCHAR(255) DEFAULT '',
            `tagline` VARCHAR(255) DEFAULT '',
            `hero_desc` TEXT DEFAULT NULL,
            `country_code` VARCHAR(50) DEFAULT '',
            `custom_flag` LONGTEXT DEFAULT NULL,
            `questions` LONGTEXT DEFAULT NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $cols = $db->query("SHOW COLUMNS FROM `faq_destinations`")->fetchAll(PDO::FETCH_COLUMN);
        if (!in_array('name_en', $cols)) {
            $db->exec("ALTER TABLE `faq_destinations` ADD COLUMN `name_en` VARCHAR(255) DEFAULT '' AFTER `name_ar`");
        }
        if (!in_array('region_en', $cols)) {
            $db->exec("ALTER TABLE `faq_destinations` ADD COLUMN `region_en` VARCHAR(255) DEFAULT '' AFTER `region`");
        }
        if (!in_array('tagline_en', $cols)) {
            $db->exec("ALTER TABLE `faq_destinations` ADD COLUMN `tagline_en` VARCHAR(255) DEFAULT '' AFTER `tagline`");
        }
    } catch (Exception $e) {}
    $checked = true;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $input = getRequestJson();
        $slug = trim((string)($input['id'] ?? $input['slug'] ?? ''));
        $nameAr = trim((string)($input['nameAr'] ?? ''));
        if ($slug === '' || $nameAr === '') {
            jsonError('بيانات واجهة الأسئلة الشائعة غير مكتملة', 400);
        }

        $db = getDb();
        ensureFaqTable($db);
        $questions = $input['questions'] ?? [];
        if (!is_array($questions)) {
            jsonError('صيغة الأسئلة الشائعة غير صحيحة', 400);
        }

        $stmt = $db->prepare(
            "INSERT INTO faq_destinations
                (slug, name_ar, name_en, region, region_en, tagline, tagline_en, hero_desc, country_code, custom_flag, questions)
             VALUES
                (:slug, :name_ar, :name_en, :region, :region_en, :tagline, :tagline_en, :hero_desc, :country_code, :custom_flag, :questions)
             ON DUPLICATE KEY UPDATE
                name_ar = VALUES(name_ar),
                name_en = VALUES(name_en),
                region = VALUES(region),
                region_en = VALUES(region_en),
                tagline = VALUES(tagline),
                tagline_en = VALUES(tagline_en),
                hero_desc = VALUES(hero_desc),
                country_code = VALUES(country_code),
                custom_flag = VALUES(custom_flag),
                questions = VALUES(questions)"
        );
        $stmt->execute([
            ':slug' => $slug,
            ':name_ar' => $nameAr,
            ':name_en' => (string)($input['nameEn'] ?? $nameAr),
            ':region' => (string)($input['region'] ?? ''),
            ':region_en' => (string)($input['regionEn'] ?? $input['nameEn'] ?? ''),
            ':tagline' => (string)($input['tagline'] ?? ''),
            ':tagline_en' => (string)($input['taglineEn'] ?? $input['nameEn'] ?? ''),
            ':hero_desc' => (string)($input['heroDesc'] ?? ''),
            ':country_code' => (string)($input['countryCode'] ?? ''),
            ':custom_flag' => (string)($input['customFlag'] ?? ''),
            ':questions' => json_encode($questions, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
        ]);

        jsonResponse(['message' => 'تم حفظ واجهة الأسئلة الشائعة بنجاح']);
    } catch (Throwable $e) {
        jsonError('تعذر حفظ واجهة الأسئلة الشائعة في قاعدة البيانات', 500);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    try {
        $slug = trim((string)($_GET['slug'] ?? ''));
        if ($slug === '') {
            $input = getRequestJson();
            $slug = trim((string)($input['slug'] ?? $input['id'] ?? ''));
        }
        if ($slug === '') {
            jsonError('يرجى تحديد واجهة الأسئلة الشائعة المطلوب حذفها', 400);
        }

        $db = getDb();
        ensureFaqTable($db);
        $stmt = $db->prepare('DELETE FROM faq_destinations WHERE slug = :slug');
        $stmt->execute([':slug' => $slug]);
        if ($stmt->rowCount() === 0) {
            jsonError('واجهة الأسئلة الشائعة غير موجودة أو تم حذفها مسبقاً', 404);
        }
        jsonResponse(['message' => 'تم حذف واجهة الأسئلة الشائعة بنجاح']);
    } catch (Throwable $e) {
        jsonError('تعذر حذف واجهة الأسئلة الشائعة من قاعدة البيانات', 500);
    }
}

try {
    $db = getDb();
    ensureFaqTable($db);
    $stmt = $db->query(
        "SELECT slug, name_ar, name_en, region, region_en, tagline, tagline_en, hero_desc, country_code,
                custom_flag, questions
         FROM faq_destinations
         ORDER BY id ASC"
    );

    $destinations = [];
    foreach ($stmt->fetchAll() as $row) {
        $questions = json_decode($row['questions'] ?? '[]', true);
        $questions = is_array($questions) ? $questions : [];

        $destinations[$row['slug']] = [
            'id' => $row['slug'],
            'nameAr' => $row['name_ar'],
            'nameEn' => $row['name_en'] ?? '',
            'region' => $row['region'] ?? '',
            'regionEn' => $row['region_en'] ?? ($row['name_en'] ?? ''),
            'tagline' => $row['tagline'] ?? '',
            'taglineEn' => $row['tagline_en'] ?? ($row['name_en'] ?? ''),
            'heroDesc' => $row['hero_desc'] ?? '',
            'countryCode' => $row['country_code'] ?? '',
            'customFlag' => $row['custom_flag'] ?? '',
            'questions' => $questions
        ];
    }

    echo json_encode($destinations, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'تعذر تحميل الأسئلة الشائعة من قاعدة البيانات'], JSON_UNESCAPED_UNICODE);
}
