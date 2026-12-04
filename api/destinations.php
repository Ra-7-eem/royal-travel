<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Custom Trip Destinations API (api/destinations.php)
 * Supports GET (all or by slug), POST (create/update), DELETE
 */

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDb();

switch ($method) {
    case 'GET':
        handleGetDestinations($db);
        break;

    case 'POST':
        // For admin sync/creation
        handleSaveDestination($db);
        break;

    case 'DELETE':
        handleDeleteDestination($db);
        break;

    default:
        jsonError('طريقة الطلب غير مدعومة', 405);
        break;
}

/**
 * Ensure 'images' JSON column exists in destination_accommodations & destination_activities,
 * and packages/suggested JSON columns in custom_destinations, and alt_hotel columns in destination_tiers
 */
function ensureDestinationImagesColumns(PDO $db) {
    static $checked = false;
    if ($checked) return;

    $alterStatements = [
        ["destination_accommodations", "images", "ALTER TABLE `destination_accommodations` ADD COLUMN `images` JSON NULL AFTER `img`"],
        ["destination_accommodations", "features", "ALTER TABLE `destination_accommodations` ADD COLUMN `features` JSON NULL AFTER `tier_key`"],
        ["destination_accommodations", "rooms", "ALTER TABLE `destination_accommodations` ADD COLUMN `rooms` JSON NULL AFTER `features`"],
        ["destination_activities", "images", "ALTER TABLE `destination_activities` ADD COLUMN `images` JSON NULL AFTER `img`"],
        ["destination_activities", "category", "ALTER TABLE `destination_activities` ADD COLUMN `category` VARCHAR(255) NULL AFTER `name`"],
        ["custom_destinations", "packages", "ALTER TABLE `custom_destinations` ADD COLUMN `packages` JSON NULL AFTER `program_last_desc`"],
        ["custom_destinations", "suggested", "ALTER TABLE `custom_destinations` ADD COLUMN `suggested` JSON NULL AFTER `packages`"],
        ["destination_tiers", "alt_hotel_name", "ALTER TABLE `destination_tiers` ADD COLUMN `alt_hotel_name` VARCHAR(255) NULL AFTER `hotel_name`"],
        ["destination_tiers", "hotel_id", "ALTER TABLE `destination_tiers` ADD COLUMN `hotel_id` VARCHAR(100) NULL AFTER `alt_hotel_name`"],
        ["destination_tiers", "alt_hotel_id", "ALTER TABLE `destination_tiers` ADD COLUMN `alt_hotel_id` VARCHAR(100) NULL AFTER `hotel_id`"],
        ["destination_variants", "fixed_config", "ALTER TABLE `destination_variants` ADD COLUMN `fixed_config` JSON NULL AFTER `bullets`"],
        ["custom_destinations", "name_en", "ALTER TABLE `custom_destinations` ADD COLUMN `name_en` VARCHAR(255) NULL AFTER `name`"],
        ["custom_destinations", "region_en", "ALTER TABLE `custom_destinations` ADD COLUMN `region_en` VARCHAR(255) NULL AFTER `region`"],
        ["destination_accommodations", "name_en", "ALTER TABLE `destination_accommodations` ADD COLUMN `name_en` VARCHAR(255) NULL AFTER `name`"],
        ["destination_accommodations", "area_en", "ALTER TABLE `destination_accommodations` ADD COLUMN `area_en` VARCHAR(255) NULL AFTER `area`"],
        ["destination_activities", "name_en", "ALTER TABLE `destination_activities` ADD COLUMN `name_en` VARCHAR(255) NULL AFTER `name`"],
        ["destination_activities", "category_en", "ALTER TABLE `destination_activities` ADD COLUMN `category_en` VARCHAR(255) NULL AFTER `category`"],
        ["destination_activities", "description_en", "ALTER TABLE `destination_activities` ADD COLUMN `description_en` TEXT NULL AFTER `description`"],
        ["destination_activities", "features", "ALTER TABLE `destination_activities` ADD COLUMN `features` JSON NULL AFTER `description_en`"],
        ["destination_tiers", "name_en", "ALTER TABLE `destination_tiers` ADD COLUMN `name_en` VARCHAR(255) NULL AFTER `name`"],
        ["destination_passports", "name_en", "ALTER TABLE `destination_passports` ADD COLUMN `name_en` VARCHAR(255) NULL AFTER `name`"],
        ["destination_variants", "title_en", "ALTER TABLE `destination_variants` ADD COLUMN `title_en` VARCHAR(255) NULL AFTER `title`"],
        ["destination_variants", "tag_en", "ALTER TABLE `destination_variants` ADD COLUMN `tag_en` VARCHAR(255) NULL AFTER `tag`"],
        ["destination_variants", "label_en", "ALTER TABLE `destination_variants` ADD COLUMN `label_en` VARCHAR(255) NULL AFTER `label`"],
        ["destination_variants", "bullets_en", "ALTER TABLE `destination_variants` ADD COLUMN `bullets_en` JSON NULL AFTER `bullets`"],
        ["custom_destinations", "program_first_title_en", "ALTER TABLE `custom_destinations` ADD COLUMN `program_first_title_en` VARCHAR(255) NULL AFTER `program_first_title`"],
        ["custom_destinations", "program_first_desc_en", "ALTER TABLE `custom_destinations` ADD COLUMN `program_first_desc_en` TEXT NULL AFTER `program_first_desc`"],
        ["custom_destinations", "program_last_title_en", "ALTER TABLE `custom_destinations` ADD COLUMN `program_last_title_en` VARCHAR(255) NULL AFTER `program_last_title`"],
        ["custom_destinations", "program_last_desc_en", "ALTER TABLE `custom_destinations` ADD COLUMN `program_last_desc_en` TEXT NULL AFTER `program_last_desc`"]
    ];

    foreach ($alterStatements as [$table, $col, $sql]) {
        try {
            $exists = $db->query("SHOW COLUMNS FROM `{$table}` LIKE '{$col}'")->fetchAll();
            if (empty($exists)) {
                $db->exec($sql);
            }
        } catch (Throwable $e) {}
    }

    $checked = true;
}

/**
 * GET destinations
 */
function handleGetDestinations(PDO $db) {
    ensureDestinationImagesColumns($db);
    $slug = $_GET['slug'] ?? null;
    $format = $_GET['format'] ?? 'dict'; // 'dict' for { slug: { ... } }, 'list' for [ { ... } ]
    $lang = strtolower($_GET['lang'] ?? 'ar');
    $isEn = ($lang === 'en');

    $where = "WHERE `is_active` = 1";
    $params = [];
    if (!empty($slug)) {
        $where .= " AND `slug` = :slug";
        $params[':slug'] = $slug;
    }

    $destStmt = $db->prepare("SELECT * FROM `custom_destinations` {$where} ORDER BY `sort_order` ASC, `id` ASC");
    $destStmt->execute($params);
    $destRows = $destStmt->fetchAll();

    if (empty($destRows)) {
        jsonResponse($format === 'list' ? [] : (object)[]);
    }

    $destIds = array_column($destRows, 'id');
    $inPlaceholders = implode(',', array_fill(0, count($destIds), '?'));

    // Fetch Durations
    $durStmt = $db->prepare("SELECT * FROM `destination_durations` WHERE `destination_id` IN ($inPlaceholders) ORDER BY `sort_order` ASC, `days` ASC");
    $durStmt->execute($destIds);
    $durRows = $durStmt->fetchAll();
    $durByDest = [];
    foreach ($durRows as $r) {
        $durByDest[$r['destination_id']][] = [
            'days'   => (int)$r['days'],
            'nights' => (int)$r['nights']
        ];
    }

    // Fetch Passports
    $passStmt = $db->prepare("SELECT * FROM `destination_passports` WHERE `destination_id` IN ($inPlaceholders) ORDER BY `sort_order` ASC, `id` ASC");
    $passStmt->execute($destIds);
    $passRows = $passStmt->fetchAll();
    $passByDest = [];
    foreach ($passRows as $r) {
        $pName = ($isEn && !empty($r['name_en'])) ? $r['name_en'] : $r['name'];
        $passByDest[$r['destination_id']][] = [
            'name'   => $pName,
            'nameAr' => $r['name'],
            'nameEn' => $r['name_en'] ?? '',
            'flag'   => $r['flag'] ?? ''
        ];
    }

    // Fetch Variants
    $varStmt = $db->prepare("SELECT * FROM `destination_variants` WHERE `destination_id` IN ($inPlaceholders) ORDER BY `sort_order` ASC, `id` ASC");
    $varStmt->execute($destIds);
    $varRows = $varStmt->fetchAll();
    $varByDest = [];
    foreach ($varRows as $r) {
        $bullets = [];
        if (!empty($r['bullets'])) {
            $decoded = json_decode($r['bullets'], true);
            $bullets = is_array($decoded) ? $decoded : [];
        }
        $bulletsEn = [];
        if (!empty($r['bullets_en'])) {
            $bEnDecoded = json_decode($r['bullets_en'], true);
            $bulletsEn = is_array($bEnDecoded) ? $bEnDecoded : [];
        }
        $fixedConfig = null;
        if (!empty($r['fixed_config'])) {
            $fDecoded = json_decode($r['fixed_config'], true);
            if (is_array($fDecoded)) {
                $fixedConfig = $fDecoded;
                if ($isEn) {
                    if (!empty($fixedConfig['titleEn'])) {
                        $fixedConfig['title'] = $fixedConfig['titleEn'];
                    } elseif (!empty($fixedConfig['title_en'])) {
                        $fixedConfig['title'] = $fixedConfig['title_en'];
                    }
                    if (!empty($fixedConfig['days']) && is_array($fixedConfig['days'])) {
                        foreach ($fixedConfig['days'] as &$fDay) {
                            if (is_array($fDay)) {
                                if (!empty($fDay['tEn'])) {
                                    $fDay['t'] = $fDay['tEn'];
                                } elseif (!empty($fDay['t_en'])) {
                                    $fDay['t'] = $fDay['t_en'];
                                }
                                if (!empty($fDay['sEn'])) {
                                    $fDay['s'] = $fDay['sEn'];
                                } elseif (!empty($fDay['s_en'])) {
                                    $fDay['s'] = $fDay['s_en'];
                                }
                            }
                        }
                        unset($fDay);
                    }
                }
            }
        }
        $vTitle = ($isEn && !empty($r['title_en'])) ? $r['title_en'] : $r['title'];
        $vTag   = ($isEn && !empty($r['tag_en'])) ? $r['tag_en'] : ($r['tag'] ?? '');
        $vLabel = ($isEn && !empty($r['label_en'])) ? $r['label_en'] : ($r['label'] ?? '');
        $vBullets = ($isEn && !empty($bulletsEn)) ? $bulletsEn : $bullets;

        $varByDest[$r['destination_id']][] = [
            'id'           => $r['variant_key'],
            'title'        => $vTitle,
            'titleAr'      => $r['title'],
            'titleEn'      => $r['title_en'] ?? '',
            'tag'          => $vTag,
            'tagAr'        => $r['tag'] ?? '',
            'tagEn'        => $r['tag_en'] ?? '',
            'label'        => $vLabel,
            'labelAr'      => $r['label'] ?? '',
            'labelEn'      => $r['label_en'] ?? '',
            'img'          => $r['img'],
            'bullets'      => $vBullets,
            'bulletsAr'    => $bullets,
            'bulletsEn'    => $bulletsEn,
            'fixed_config' => $fixedConfig,
            'fixed'        => $fixedConfig
        ];
    }

    // Fetch Accommodations (Hotels / Resorts)
    $accStmt = $db->prepare("SELECT * FROM `destination_accommodations` WHERE `destination_id` IN ($inPlaceholders) ORDER BY `sort_order` ASC, `id` ASC");
    $accStmt->execute($destIds);
    $accRows = $accStmt->fetchAll();
    $accByDest = [];
    foreach ($accRows as $r) {
        $feats = [];
        if (!empty($r['features'])) {
            $fDecoded = json_decode($r['features'], true);
            $feats = is_array($fDecoded) ? $fDecoded : (is_string($r['features']) ? array_values(array_filter(array_map('trim', explode("\n", $r['features'])))) : []);
        } elseif (!empty($r['feats'])) {
            $fDecoded = json_decode($r['feats'], true);
            $feats = is_array($fDecoded) ? $fDecoded : (is_string($r['feats']) ? array_values(array_filter(array_map('trim', explode("\n", $r['feats'])))) : []);
        }
        $rooms = [];
        if (!empty($r['rooms'])) {
            $rDecoded = json_decode($r['rooms'], true);
            $rooms = is_array($rDecoded) ? $rDecoded : (is_string($r['rooms']) ? array_values(array_filter(array_map('trim', explode("\n", $r['rooms'])))) : []);
        }
        $imgs = [];
        if (!empty($r['images'])) {
            $imgsDecoded = json_decode($r['images'], true);
            $imgs = is_array($imgsDecoded) ? $imgsDecoded : [];
        } elseif (!empty($r['img'])) {
            $imgs = [$r['img']];
        }
        $coverImg = !empty($imgs) ? $imgs[0] : ($r['img'] ?? '');

        $hName = ($isEn && !empty($r['name_en'])) ? $r['name_en'] : $r['name'];
        $hArea = ($isEn && !empty($r['area_en'])) ? $r['area_en'] : ($r['area'] ?? '');

        if ($isEn) {
            $feats = array_map(function($f) {
                if (is_array($f)) {
                    return !empty($f['textEn']) ? $f['textEn'] : (!empty($f['text_en']) ? $f['text_en'] : ($f['text'] ?? $f['nameEn'] ?? $f['name'] ?? ''));
                }
                return $f;
            }, $feats);
            $rooms = array_map(function($rm) {
                if (is_array($rm)) {
                    return !empty($rm['textEn']) ? $rm['textEn'] : (!empty($rm['text_en']) ? $rm['text_en'] : ($rm['text'] ?? $rm['nameEn'] ?? $rm['name'] ?? ''));
                }
                return $rm;
            }, $rooms);
        }

        $accByDest[$r['destination_id']][] = [
            'id'       => $r['hotel_key'],
            'name'     => $hName,
            'nameAr'   => $r['name'],
            'nameEn'   => $r['name_en'] ?? '',
            'type'     => $r['type'] ?? 'hotel',
            'stars'    => (int)$r['stars'],
            'area'     => $hArea,
            'areaAr'   => $r['area'] ?? '',
            'areaEn'   => $r['area_en'] ?? '',
            'tier'     => $r['tier_key'] ?? '',
            'feats'    => array_values($feats),
            'features' => array_values($feats),
            'rooms'    => array_values($rooms),
            'img'      => $coverImg,
            'images'   => $imgs
        ];
    }

    // Fetch Activities
    $actStmt = $db->prepare("SELECT * FROM `destination_activities` WHERE `destination_id` IN ($inPlaceholders) ORDER BY `sort_order` ASC, `id` ASC");
    $actStmt->execute($destIds);
    $actRows = $actStmt->fetchAll();
    $actByDest = [];
    foreach ($actRows as $r) {
        $imgs = [];
        if (!empty($r['images'])) {
            $imgsDecoded = json_decode($r['images'], true);
            $imgs = is_array($imgsDecoded) ? $imgsDecoded : [];
        } elseif (!empty($r['img'])) {
            $imgs = [$r['img']];
        }
        $coverImg = !empty($imgs) ? $imgs[0] : ($r['img'] ?? '');

        $actName = ($isEn && !empty($r['name_en'])) ? $r['name_en'] : $r['name'];
        $actCat  = ($isEn && !empty($r['category_en'])) ? $r['category_en'] : ($r['category'] ?? '');
        $actDesc = ($isEn && !empty($r['description_en'])) ? $r['description_en'] : ($r['description'] ?? '');

        $actFeats = [];
        if (!empty($r['features'])) {
            $fDecoded = json_decode($r['features'], true);
            $actFeats = is_array($fDecoded) ? $fDecoded : [];
        }

        $actByDest[$r['destination_id']][] = [
            'id'       => $r['act_key'],
            'name'     => $actName,
            'nameAr'   => $r['name'],
            'nameEn'   => $r['name_en'] ?? '',
            'category' => $actCat,
            'categoryAr' => $r['category'] ?? '',
            'categoryEn' => $r['category_en'] ?? '',
            'dur'      => '',
            'desc'     => $actDesc,
            'descAr'   => $r['description'] ?? '',
            'descEn'   => $r['description_en'] ?? '',
            'desc_en'  => $r['description_en'] ?? '',
            'features' => array_values($actFeats),
            'feats'    => array_values($actFeats),
            'img'      => $coverImg,
            'images'   => $imgs,
            'rating'   => (float)($r['rating'] ?? 5.0)
        ];
    }

    // Fetch Tiers
    $tierStmt = $db->prepare("SELECT * FROM `destination_tiers` WHERE `destination_id` IN ($inPlaceholders) ORDER BY `sort_order` ASC, `id` ASC");
    $tierStmt->execute($destIds);
    $tierRows = $tierStmt->fetchAll();
    $tierByDest = [];
    foreach ($tierRows as $r) {
        $min = (int)$r['min_price'];
        $max = (int)$r['max_price'];
        $tName = ($isEn && !empty($r['name_en'])) ? $r['name_en'] : $r['name'];
        $tierByDest[$r['destination_id']][] = [
            'id'          => $r['tier_key'],
            'tier'        => $r['tier_key'],
            'name'        => $tName,
            'nameAr'      => $r['name'],
            'nameEn'      => $r['name_en'] ?? '',
            'hotel'       => $r['hotel_name'] ?? '',
            'altHotel'    => $r['alt_hotel_name'] ?? '',
            'hotel_id'    => $r['hotel_id'] ?? '',
            'altHotel_id' => $r['alt_hotel_id'] ?? '',
            'min'         => $min,
            'max'         => $max,
            'range'       => number_format($min) . ' - ' . number_format($max) . ' ₪'
        ];
    }

    // Assemble final structured response
    $resultDict = [];
    $resultList = [];

    foreach ($destRows as $d) {
        $dId = $d['id'];
        $dSlug = $d['slug'];

        $packagesDecoded = null;
        if (!empty($d['packages'])) {
            $pDec = json_decode($d['packages'], true);
            if (is_array($pDec)) $packagesDecoded = $pDec;
        }
        $suggestedDecoded = null;
        if (!empty($d['suggested'])) {
            $sDec = json_decode($d['suggested'], true);
            if (is_array($sDec)) $suggestedDecoded = $sDec;
        }

        $destName = ($isEn && !empty($d['name_en'])) ? $d['name_en'] : $d['name'];
        $destRegion = ($isEn && !empty($d['region_en'])) ? $d['region_en'] : ($d['region'] ?? '');

        $destObj = [
            'id'                 => $dSlug,
            'db_id'              => $dId,
            'name'               => $destName,
            'nameAr'             => $d['name'],
            'nameEn'             => $d['name_en'] ?? '',
            'region'             => $destRegion,
            'regionAr'           => $d['region'] ?? '',
            'regionEn'           => $d['region_en'] ?? '',
            'coverImg'           => $d['cover_img'] ?? '',
            'dateFrom'           => $d['date_from'] ?? '',
            'dateTo'             => $d['date_to'] ?? '',
            'allowFlex'          => (bool)$d['allow_flex'],
            'allowOther'         => (bool)$d['allow_other_dur'],
            'allowOtherPassport' => (bool)$d['allow_other_passport'],
            'durations'          => $durByDest[$dId] ?? [],
            'passports'          => $passByDest[$dId] ?? [],
            'variants'           => $varByDest[$dId] ?? [],
            'hotels'             => $accByDest[$dId] ?? [],
            'acts'               => $actByDest[$dId] ?? [],
            'tiers'              => $tierByDest[$dId] ?? [],
            'packages'           => $packagesDecoded,
            'suggested'          => $suggestedDecoded,
            'program'            => [
                'first' => [
                    't'       => ($isEn && !empty($d['program_first_title_en'])) ? $d['program_first_title_en'] : ($d['program_first_title'] ?? 'الوصول'),
                    'tAr'     => $d['program_first_title'] ?? 'الوصول',
                    'tEn'     => $d['program_first_title_en'] ?? '',
                    't_en'    => $d['program_first_title_en'] ?? '',
                    's'       => ($isEn && !empty($d['program_first_desc_en'])) ? $d['program_first_desc_en'] : ($d['program_first_desc'] ?? 'الاستقبال في المطار والنقل إلى الفندق.'),
                    'sAr'     => $d['program_first_desc'] ?? 'الاستقبال في المطار والنقل إلى الفندق.',
                    'sEn'     => $d['program_first_desc_en'] ?? '',
                    's_en'    => $d['program_first_desc_en'] ?? ''
                ],
                'last' => [
                    't'       => ($isEn && !empty($d['program_last_title_en'])) ? $d['program_last_title_en'] : ($d['program_last_title'] ?? 'العودة إلى الوطن'),
                    'tAr'     => $d['program_last_title'] ?? 'العودة إلى الوطن',
                    'tEn'     => $d['program_last_title_en'] ?? '',
                    't_en'    => $d['program_last_title_en'] ?? '',
                    's'       => ($isEn && !empty($d['program_last_desc_en'])) ? $d['program_last_desc_en'] : ($d['program_last_desc'] ?? 'التوصيل من الفندق إلى المطار للعودة إلى الوطن.'),
                    'sAr'     => $d['program_last_desc'] ?? 'التوصيل من الفندق إلى المطار للعودة إلى الوطن.',
                    'sEn'     => $d['program_last_desc_en'] ?? '',
                    's_en'    => $d['program_last_desc_en'] ?? ''
                ]
            ]
        ];

        $resultDict[$dSlug] = $destObj;
        $resultList[] = $destObj;
    }

    if (!empty($slug)) {
        if (isset($resultDict[$slug])) {
            jsonResponse($resultDict[$slug]);
        } else {
            jsonError('الوجهة المطلوبة غير موجودة', 404);
        }
    }

    jsonResponse($format === 'list' ? $resultList : $resultDict);
}

/**
 * POST: Create or Update Destination
 * Accepts either:
 * 1) A single destination object
 * 2) An entire dictionary of destinations { "bali": {...}, "mauritius": {...} } for bulk sync from admin
 */
function handleSaveDestination(PDO $db) {
    ensureDestinationImagesColumns($db);
    $payload = getRequestJson();
    if (empty($payload)) {
        jsonError('لم يتم إرسال بيانات للحفظ', 400);
    }

    $db->beginTransaction();

    try {
        // Check if payload is a collection of destinations or a single destination
        $destinationsToProcess = [];
        if (isset($payload['slug']) || isset($payload['id']) && isset($payload['name'])) {
            $destinationsToProcess[] = $payload;
        } else {
            foreach ($payload as $key => $val) {
                if (is_array($val) && (isset($val['name']) || isset($val['id']))) {
                    if (empty($val['slug'])) $val['slug'] = $val['id'] ?? $key;
                    $destinationsToProcess[] = $val;
                }
            }
        }

        if (empty($destinationsToProcess)) {
            $db->rollBack();
            jsonError('صيغة البيانات غير صحيحة', 400);
        }

        foreach ($destinationsToProcess as $dest) {
            $slug = trim($dest['slug'] ?? $dest['id'] ?? '');
            $name = trim($dest['name'] ?? '');
            if (empty($slug) || empty($name)) continue;

            $region = $dest['region'] ?? '';
            $nameEn = trim($dest['nameEn'] ?? $dest['name_en'] ?? '');
            $regionEn = trim($dest['regionEn'] ?? $dest['region_en'] ?? '');
            $coverImg = $dest['coverImg'] ?? $dest['cover_img'] ?? '';
            $dateFromRaw = !empty($dest['dateFrom']) ? $dest['dateFrom'] : (!empty($dest['date_from']) ? $dest['date_from'] : null);
            $dateToRaw = !empty($dest['dateTo']) ? $dest['dateTo'] : (!empty($dest['date_to']) ? $dest['date_to'] : null);
            $dateFrom = ($dateFromRaw && preg_match('/^\d{4}-\d{2}-\d{2}$/', trim((string)$dateFromRaw))) ? trim((string)$dateFromRaw) : null;
            $dateTo = ($dateToRaw && preg_match('/^\d{4}-\d{2}-\d{2}$/', trim((string)$dateToRaw))) ? trim((string)$dateToRaw) : null;
            $allowFlex = isset($dest['allowFlex']) ? ($dest['allowFlex'] ? 1 : 0) : 1;
            $allowOtherDur = isset($dest['allowOther']) ? ($dest['allowOther'] ? 1 : 0) : (isset($dest['allow_other_dur']) ? ($dest['allow_other_dur'] ? 1 : 0) : 1);
            $allowOtherPass = isset($dest['allowOtherPassport']) ? ($dest['allowOtherPassport'] ? 1 : 0) : 1;
            
            $progFirstT   = $dest['program']['first']['t'] ?? ($dest['program']['first']['tAr'] ?? 'الوصول');
            $progFirstTEn = $dest['program']['first']['tEn'] ?? ($dest['program']['first']['t_en'] ?? '');
            $progFirstS   = $dest['program']['first']['s'] ?? ($dest['program']['first']['sAr'] ?? 'الاستقبال في المطار والنقل إلى مكان الإقامة.');
            $progFirstSEn = $dest['program']['first']['sEn'] ?? ($dest['program']['first']['s_en'] ?? '');

            $progLastT    = $dest['program']['last']['t'] ?? ($dest['program']['last']['tAr'] ?? 'العودة إلى الوطن');
            $progLastTEn  = $dest['program']['last']['tEn'] ?? ($dest['program']['last']['t_en'] ?? '');
            $progLastS    = $dest['program']['last']['s'] ?? ($dest['program']['last']['sAr'] ?? 'التوصيل من الفندق إلى المطار للعودة إلى الوطن.');
            $progLastSEn  = $dest['program']['last']['sEn'] ?? ($dest['program']['last']['s_en'] ?? '');

            $packagesJson = !empty($dest['packages']) ? json_encode($dest['packages'], JSON_UNESCAPED_UNICODE) : null;
            $suggestedJson = !empty($dest['suggested']) ? json_encode($dest['suggested'], JSON_UNESCAPED_UNICODE) : null;

            // Upsert custom_destinations
            $upsertSql = "INSERT INTO `custom_destinations` 
                (`slug`, `name`, `name_en`, `region`, `region_en`, `cover_img`, `date_from`, `date_to`, `allow_flex`, `allow_other_dur`, `allow_other_passport`, `program_first_title`, `program_first_title_en`, `program_first_desc`, `program_first_desc_en`, `program_last_title`, `program_last_title_en`, `program_last_desc`, `program_last_desc_en`, `packages`, `suggested`, `is_active`)
                VALUES (:slug, :name, :name_en, :region, :region_en, :cover, :dfrom, :dto, :flex, :othdur, :othpass, :pft, :pften, :pfs, :pfsen, :plt, :plten, :pls, :plsen, :packages, :suggested, 1)
                ON DUPLICATE KEY UPDATE
                `name` = VALUES(`name`),
                `name_en` = VALUES(`name_en`),
                `region` = VALUES(`region`),
                `region_en` = VALUES(`region_en`),
                `cover_img` = VALUES(`cover_img`),
                `date_from` = VALUES(`date_from`),
                `date_to` = VALUES(`date_to`),
                `allow_flex` = VALUES(`allow_flex`),
                `allow_other_dur` = VALUES(`allow_other_dur`),
                `allow_other_passport` = VALUES(`allow_other_passport`),
                `program_first_title` = VALUES(`program_first_title`),
                `program_first_title_en` = VALUES(`program_first_title_en`),
                `program_first_desc` = VALUES(`program_first_desc`),
                `program_first_desc_en` = VALUES(`program_first_desc_en`),
                `program_last_title` = VALUES(`program_last_title`),
                `program_last_title_en` = VALUES(`program_last_title_en`),
                `program_last_desc` = VALUES(`program_last_desc`),
                `program_last_desc_en` = VALUES(`program_last_desc_en`),
                `packages` = VALUES(`packages`),
                `suggested` = VALUES(`suggested`),
                `is_active` = 1";

            $stmt = $db->prepare($upsertSql);
            $stmt->execute([
                ':slug'      => $slug,
                ':name'      => $name,
                ':name_en'   => $nameEn,
                ':region'    => $region,
                ':region_en' => $regionEn,
                ':cover'     => $coverImg,
                ':dfrom'     => $dateFrom,
                ':dto'       => $dateTo,
                ':flex'      => $allowFlex,
                ':othdur'    => $allowOtherDur,
                ':othpass'   => $allowOtherPass,
                ':pft'       => $progFirstT,
                ':pften'     => $progFirstTEn,
                ':pfs'       => $progFirstS,
                ':pfsen'     => $progFirstSEn,
                ':plt'       => $progLastT,
                ':plten'     => $progLastTEn,
                ':pls'       => $progLastS,
                ':plsen'     => $progLastSEn,
                ':packages'  => $packagesJson,
                ':suggested' => $suggestedJson
            ]);

            // Get Destination ID
            $idStmt = $db->prepare("SELECT `id` FROM `custom_destinations` WHERE `slug` = :slug LIMIT 1");
            $idStmt->execute([':slug' => $slug]);
            $dId = $idStmt->fetchColumn();

            if (!$dId) continue;

            // Update Durations (if provided)
            if (isset($dest['durations']) && is_array($dest['durations'])) {
                $db->prepare("DELETE FROM `destination_durations` WHERE `destination_id` = ?")->execute([$dId]);
                $dIns = $db->prepare("INSERT INTO `destination_durations` (`destination_id`, `days`, `nights`, `sort_order`) VALUES (?, ?, ?, ?)");
                $order = 1;
                foreach ($dest['durations'] as $dur) {
                    $dIns->execute([$dId, (int)($dur['days'] ?? 0), (int)($dur['nights'] ?? 0), $order++]);
                }
            }

            // Update Passports (if provided)
            if (isset($dest['passports']) && is_array($dest['passports'])) {
                $db->prepare("DELETE FROM `destination_passports` WHERE `destination_id` = ?")->execute([$dId]);
                $pIns = $db->prepare("INSERT INTO `destination_passports` (`destination_id`, `name`, `name_en`, `flag`, `sort_order`) VALUES (?, ?, ?, ?, ?)");
                $order = 1;
                foreach ($dest['passports'] as $pass) {
                    $pName = is_string($pass) ? $pass : ($pass['name'] ?? ($pass['nameAr'] ?? ''));
                    $pNameEn = is_array($pass) ? ($pass['nameEn'] ?? $pass['name_en'] ?? '') : '';
                    $pFlag = is_array($pass) ? ($pass['flag'] ?? '') : '';
                    if (!empty($pName)) {
                        $pIns->execute([$dId, $pName, $pNameEn, $pFlag, $order++]);
                    }
                }
            }

            // Update Variants (if provided)
            if (isset($dest['variants']) && is_array($dest['variants'])) {
                $db->prepare("DELETE FROM `destination_variants` WHERE `destination_id` = ?")->execute([$dId]);
                $vIns = $db->prepare("INSERT INTO `destination_variants` 
                    (`destination_id`, `variant_key`, `title`, `title_en`, `tag`, `tag_en`, `label`, `label_en`, `img`, `bullets`, `bullets_en`, `fixed_config`, `sort_order`) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $order = 1;
                foreach ($dest['variants'] as $var) {
                    $vKey = $var['id'] ?? $var['variant_key'] ?? ('var_' . $order);
                    $bulletsJson = json_encode($var['bullets'] ?? $var['bulletsAr'] ?? [], JSON_UNESCAPED_UNICODE);
                    $bulletsEnJson = !empty($var['bulletsEn']) ? json_encode($var['bulletsEn'], JSON_UNESCAPED_UNICODE) : (!empty($var['bullets_en']) ? json_encode($var['bullets_en'], JSON_UNESCAPED_UNICODE) : null);
                    $fixedObj = !empty($var['fixed_config']) ? $var['fixed_config'] : (!empty($var['fixed']) ? $var['fixed'] : null);
                    $fixedJson = ($fixedObj && is_array($fixedObj)) ? json_encode($fixedObj, JSON_UNESCAPED_UNICODE) : null;
                    $vIns->execute([
                        $dId,
                        $vKey,
                        $var['title'] ?? '',
                        $var['titleEn'] ?? $var['title_en'] ?? '',
                        $var['tag'] ?? null,
                        $var['tagEn'] ?? $var['tag_en'] ?? null,
                        $var['label'] ?? null,
                        $var['labelEn'] ?? $var['label_en'] ?? null,
                        $var['img'] ?? '',
                        $bulletsJson,
                        $bulletsEnJson,
                        $fixedJson,
                        $order++
                    ]);
                }
            }

            // Update Accommodations (if provided)
            if (isset($dest['hotels']) && is_array($dest['hotels'])) {
                $db->prepare("DELETE FROM `destination_accommodations` WHERE `destination_id` = ?")->execute([$dId]);
                $aIns = $db->prepare("INSERT INTO `destination_accommodations` 
                    (`destination_id`, `hotel_key`, `name`, `name_en`, `type`, `stars`, `area`, `area_en`, `tier_key`, `features`, `rooms`, `img`, `images`, `sort_order`)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $order = 1;
                foreach ($dest['hotels'] as $acc) {
                    $hKey = $acc['id'] ?? $acc['hotel_key'] ?? ('h_' . $order);
                    $hNameAr = !empty($acc['nameAr']) ? $acc['nameAr'] : ($acc['name'] ?? '');
                    $hNameEn = !empty($acc['nameEn']) ? $acc['nameEn'] : ($acc['name_en'] ?? '');
                    $hAreaAr = !empty($acc['areaAr']) ? $acc['areaAr'] : ($acc['area'] ?? '');
                    $hAreaEn = !empty($acc['areaEn']) ? $acc['areaEn'] : ($acc['area_en'] ?? '');
                    $feats = $acc['feats'] ?? $acc['features'] ?? [];
                    if (is_string($feats)) {
                        $fDecoded = json_decode($feats, true);
                        $feats = is_array($fDecoded) ? $fDecoded : array_values(array_filter(array_map('trim', explode("\n", $feats))));
                    }
                    $featsJson = json_encode(is_array($feats) ? array_values($feats) : [], JSON_UNESCAPED_UNICODE);

                    $rooms = $acc['rooms'] ?? [];
                    if (is_string($rooms)) {
                        $rDecoded = json_decode($rooms, true);
                        $rooms = is_array($rDecoded) ? $rDecoded : array_values(array_filter(array_map('trim', explode("\n", $rooms))));
                    }
                    $roomsJson = json_encode(is_array($rooms) ? array_values($rooms) : [], JSON_UNESCAPED_UNICODE);
                    $imgs = [];
                    if (isset($acc['images']) && is_array($acc['images'])) {
                        $imgs = array_values(array_filter($acc['images']));
                    } elseif (!empty($acc['img'])) {
                        $imgs = [$acc['img']];
                    }
                    $coverImg = !empty($imgs) ? $imgs[0] : ($acc['img'] ?? '');
                    $imgsJson = !empty($imgs) ? json_encode($imgs, JSON_UNESCAPED_UNICODE) : null;

                    $aIns->execute([
                        $dId,
                        $hKey,
                        $hNameAr,
                        $hNameEn,
                        $acc['type'] ?? 'hotel',
                        (int)($acc['stars'] ?? 5),
                        $hAreaAr,
                        $hAreaEn,
                        $acc['tier'] ?? $acc['tier_key'] ?? '',
                        $featsJson,
                        $roomsJson,
                        $coverImg,
                        $imgsJson,
                        $order++
                    ]);
                }
            }

            // Update Activities (if provided)
            if (isset($dest['acts']) && is_array($dest['acts'])) {
                $db->prepare("DELETE FROM `destination_activities` WHERE `destination_id` = ?")->execute([$dId]);
                $actIns = $db->prepare("INSERT INTO `destination_activities` 
                    (`destination_id`, `act_key`, `name`, `name_en`, `category`, `category_en`, `duration`, `description`, `description_en`, `features`, `img`, `images`, `rating`, `sort_order`)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $order = 1;
                foreach ($dest['acts'] as $act) {
                    $actKey = $act['id'] ?? $act['act_key'] ?? ('act_' . $order);
                    $actNameAr = !empty($act['nameAr']) ? $act['nameAr'] : ($act['name'] ?? '');
                    $actNameEn = !empty($act['nameEn']) ? $act['nameEn'] : ($act['name_en'] ?? '');
                    $actCatAr = !empty($act['categoryAr']) ? $act['categoryAr'] : ($act['category'] ?? $act['type'] ?? '');
                    $actCatEn = !empty($act['categoryEn']) ? $act['categoryEn'] : ($act['category_en'] ?? '');
                    $actDescAr = !empty($act['descAr']) ? $act['descAr'] : ($act['desc'] ?? $act['description'] ?? '');
                    $actDescEn = !empty($act['descEn']) ? $act['descEn'] : ($act['desc_en'] ?? $act['description_en'] ?? '');
                    $actFeats = $act['features'] ?? $act['feats'] ?? [];
                    $actFeatsJson = !empty($actFeats) ? json_encode(is_array($actFeats) ? array_values($actFeats) : [], JSON_UNESCAPED_UNICODE) : null;
                    $imgs = [];
                    if (isset($act['images']) && is_array($act['images'])) {
                        $imgs = array_values(array_filter($act['images']));
                    } elseif (!empty($act['img'])) {
                        $imgs = [$act['img']];
                    }
                    $coverImg = !empty($imgs) ? $imgs[0] : ($act['img'] ?? '');
                    $imgsJson = !empty($imgs) ? json_encode($imgs, JSON_UNESCAPED_UNICODE) : null;

                    $actIns->execute([
                        $dId,
                        $actKey,
                        $actNameAr,
                        $actNameEn,
                        $actCatAr,
                        $actCatEn,
                        $act['dur'] ?? $act['duration'] ?? '',
                        $actDescAr,
                        $actDescEn,
                        $actFeatsJson,
                        $coverImg,
                        $imgsJson,
                        (float)($act['rating'] ?? 5.0),
                        $order++
                    ]);
                }
            }

            // Update Tiers (if provided)
            if (isset($dest['tiers']) && is_array($dest['tiers'])) {
                $db->prepare("DELETE FROM `destination_tiers` WHERE `destination_id` = ?")->execute([$dId]);
                $tIns = $db->prepare("INSERT INTO `destination_tiers` 
                    (`destination_id`, `tier_key`, `name`, `name_en`, `min_price`, `max_price`, `hotel_name`, `alt_hotel_name`, `hotel_id`, `alt_hotel_id`, `sort_order`)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $order = 1;
                foreach ($dest['tiers'] as $tier) {
                    $tKey = $tier['tier'] ?? $tier['tier_key'] ?? $tier['id'] ?? ('tier_' . $order);
                    $tIns->execute([
                        $dId,
                        $tKey,
                        $tier['name'] ?? '',
                        $tier['nameEn'] ?? $tier['name_en'] ?? '',
                        (int)($tier['min'] ?? $tier['min_price'] ?? 0),
                        (int)($tier['max'] ?? $tier['max_price'] ?? 0),
                        $tier['hotel'] ?? $tier['hotel_name'] ?? '',
                        $tier['altHotel'] ?? $tier['alt_hotel_name'] ?? '',
                        $tier['hotel_id'] ?? '',
                        $tier['altHotel_id'] ?? '',
                        $order++
                    ]);
                }
            }
        }

        $db->commit();
        jsonResponse(['message' => 'تم حفظ وتحديث بيانات الوجهة بنجاح في قاعدة البيانات MySQL']);
    } catch (Throwable $e) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        jsonError('حدث خطأ أثناء حفظ بيانات الوجهة: ' . $e->getMessage(), 500);
    }
}

/**
 * DELETE Destination
 */
function handleDeleteDestination(PDO $db) {
    $slug = $_GET['slug'] ?? '';
    if (empty($slug)) {
        $input = getRequestJson();
        $slug = $input['slug'] ?? $input['id'] ?? '';
    }

    if (empty($slug)) {
        jsonError('يرجى تحديد الوجهة المطلوب حذفها', 400);
    }

    $stmt = $db->prepare("DELETE FROM `custom_destinations` WHERE `slug` = :slug");
    $stmt->execute([':slug' => $slug]);

    if ($stmt->rowCount() > 0) {
        jsonResponse(['message' => "تم حذف الوجهة '{$slug}' وكافة بياناتها المرتبطة بنجاح"]);
    } else {
        jsonError('الوجهة المحددة غير موجودة أو تم حذفها مسبقاً', 404);
    }
}

