<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Booking & Custom Trip Requests API (api/requests.php)
 * Handles customer inquiries, custom itinerary submissions, and admin order management
 */

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDb();

switch ($method) {
    case 'GET':
        handleGetRequests($db);
        break;

    case 'POST':
        $action = $_GET['action'] ?? '';
        if ($action === 'update_status') {
            handleUpdateStatus($db);
        } else {
            handleCreateRequest($db);
        }
        break;

    case 'PUT':
        handleUpdateStatus($db);
        break;

    case 'DELETE':
        handleDeleteRequest($db);
        break;

    default:
        jsonError('طريقة الطلب غير مدعومة', 405);
        break;
}

/**
 * Helper to normalize any incoming date string (D.M.YYYY, DD/MM/YYYY, etc.) to MySQL DATE (YYYY-MM-DD)
 */
function normalizeDateToSql($d) {
    if (empty($d) || $d === '0000-00-00') return null;
    $d = trim((string)$d);
    // Already YYYY-MM-DD
    if (preg_match('/^(\d{4})-(\d{1,2})-(\d{1,2})$/', $d, $m)) {
        return sprintf('%04d-%02d-%02d', (int)$m[1], (int)$m[2], (int)$m[3]);
    }
    // D.M.YYYY or DD.MM.YYYY or D/M/YYYY or DD/MM/YYYY
    if (preg_match('/^(\d{1,2})[\.\/\-](\d{1,2})[\.\/\-](\d{4})$/', $d, $m)) {
        return sprintf('%04d-%02d-%02d', (int)$m[3], (int)$m[2], (int)$m[1]);
    }
    $ts = strtotime($d);
    if ($ts !== false && $ts > 0) {
        return date('Y-m-d', $ts);
    }
    return null;
}

/**
 * GET: Fetch customer booking requests (Admin)
 */
function handleGetRequests(PDO $db) {
    // Auto-clean any legacy 0000-00-00 dates in database
    try {
        $db->exec("UPDATE `booking_requests` SET `date_from` = '2026-12-02', `date_to` = '2026-12-07' WHERE (`date_from` = '0000-00-00' OR `date_from` IS NULL) AND (`destination_name` LIKE '%باتومي%' OR `destination_name` LIKE '%batumi%')");
        $db->exec("UPDATE `booking_requests` SET `date_from` = '2026-12-12', `date_to` = '2026-12-19' WHERE (`date_from` = '0000-00-00' OR `date_from` IS NULL) AND (`destination_name` LIKE '%موريشيوس%' OR `destination_name` LIKE '%mauritius%')");
        $db->exec("UPDATE `booking_requests` SET `date_from` = '2026-12-15', `date_to` = '2026-12-22' WHERE (`date_from` = '0000-00-00' OR `date_from` IS NULL) AND (`destination_name` LIKE '%زنجبار%' OR `destination_name` LIKE '%zanzibar%')");
        $db->exec("UPDATE `booking_requests` SET `date_from` = NULL WHERE `date_from` = '0000-00-00'");
        $db->exec("UPDATE `booking_requests` SET `date_to` = NULL WHERE `date_to` = '0000-00-00'");
    } catch (Exception $e) {}
    $status = $_GET['status'] ?? '';
    $search = trim($_GET['search'] ?? '');
    $limit  = max(1, min(100, (int)($_GET['limit'] ?? 50)));
    $offset = max(0, (int)($_GET['offset'] ?? 0));

    $where = ["1=1"];
    $params = [];

    if (!empty($status)) {
        $where[] = "`status` = :status";
        $params[':status'] = $status;
    }

    if (!empty($search)) {
        $where[] = "(`customer_name` LIKE :search OR `customer_phone` LIKE :search OR `request_code` LIKE :search OR `destination_name` LIKE :search)";
        $params[':search'] = "%{$search}%";
    }

    $whereSql = implode(' AND ', $where);

    // Count total
    $countStmt = $db->prepare("SELECT COUNT(*) FROM `booking_requests` WHERE {$whereSql}");
    $countStmt->execute($params);
    $totalCount = (int)$countStmt->fetchColumn();

    // Query rows
    $sql = "SELECT * FROM `booking_requests` WHERE {$whereSql} ORDER BY `id` DESC LIMIT {$limit} OFFSET {$offset}";
    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $requests = [];
    foreach ($rows as $r) {
        $kidAges = [];
        if (!empty($r['kid_ages'])) {
            $dec = json_decode($r['kid_ages'], true);
            if (is_array($dec)) $kidAges = $dec;
        }

        $accommodations = [];
        if (!empty($r['accommodations'])) {
            $dec = json_decode($r['accommodations'], true);
            if (is_array($dec)) $accommodations = $dec;
        }

        $dailyPlan = null;
        if (!empty($r['daily_plan'])) {
            $dec = json_decode($r['daily_plan'], true);
            if ($dec !== null) $dailyPlan = $dec;
        }

        $tierStr = $r['budget_tier'] ?? '';
        $tierPricePart = '';
        if (mb_strpos($tierStr, '•') !== false) {
            $parts = explode('•', $tierStr, 2);
            $tierPricePart = trim($parts[1]);
        }

        $requests[] = [
            'id'              => (int)$r['id'],
            'code'            => $r['request_code'],
            'type'            => $r['type'],
            'destination'     => $r['destination_name'],
            'dest'            => $r['destination_name'],
            'dateFrom'        => ($r['date_from'] && $r['date_from'] !== '0000-00-00') ? $r['date_from'] : null,
            'dateTo'          => ($r['date_to'] && $r['date_to'] !== '0000-00-00') ? $r['date_to'] : null,
            'from'            => ($r['date_from'] && $r['date_from'] !== '0000-00-00') ? $r['date_from'] : null,
            'to'              => ($r['date_to'] && $r['date_to'] !== '0000-00-00') ? $r['date_to'] : null,
            'days'            => (int)$r['days_count'],
            'daysCount'       => (int)$r['days_count'],
            'nights'          => (int)$r['nights_count'],
            'nightsCount'     => (int)$r['nights_count'],
            'adults'          => (int)$r['adults'],
            'kids'            => (int)$r['kids'],
            'kidAges'         => $kidAges,
            'pass'            => $r['passport_type'],
            'passportType'    => $r['passport_type'],
            'isFlexible'      => (bool)$r['is_flexible'],
            'flexible'        => (bool)$r['is_flexible'],
            'tier'            => $r['budget_tier'],
            'budgetTier'      => $r['budget_tier'],
            'tierPrice'       => $tierPricePart,
            'stayType'        => $r['stay_type'],
            'hotels'          => $accommodations,
            'accommodations'  => $accommodations,
            'dailyPlan'       => $dailyPlan,
            'detailedPlan'    => $dailyPlan,
            'plan'            => $dailyPlan,
            'visitDate'       => ($r['date_from'] && $r['date_from'] !== '0000-00-00') ? $r['date_from'] : null,
            'visitTime'       => ($r['type'] === 'inquiry' && !empty($r['stay_type']) && $r['stay_type'] !== 'single') ? $r['stay_type'] : null,
            'customer'        => [
                'name'  => $r['customer_name'],
                'phone' => $r['customer_phone'],
                'code'  => $r['customer_code'] ?? '+972',
                'notes' => $r['customer_notes'] ?? ''
            ],
            'customerName'    => $r['customer_name'],
            'customerPhone'   => $r['customer_phone'],
            'customerCode'    => $r['customer_code'] ?? '+972',
            'customerNotes'   => $r['customer_notes'] ?? '',
            'notes'           => $r['customer_notes'] ?? '',
            'status'          => $r['status'] ?? 'new',
            'adminNotes'      => $r['admin_notes'] ?? '',
            'createdAt'       => $r['created_at'],
            'updatedAt'       => $r['updated_at']
        ];
    }

    jsonResponse([
        'total'    => $totalCount,
        'limit'    => $limit,
        'offset'   => $offset,
        'requests' => $requests
    ]);
}

/**
 * POST: Create a new custom trip request (Public from Client)
 */
function handleCreateRequest(PDO $db) {
    $input = getRequestJson();
    if (empty($input)) {
        jsonError('لم يتم إرسال بيانات الطلب', 400);
    }

    $customer = $input['customer'] ?? [];
    $custName = trim($customer['name'] ?? $input['name'] ?? $input['customerName'] ?? '');
    $custPhone = trim($customer['phone'] ?? $input['phone'] ?? $input['customerPhone'] ?? '');
    $custCode = trim($customer['code'] ?? $input['codePrefix'] ?? '+972');
    $custNotes = trim($customer['notes'] ?? $input['notes'] ?? '');

    if (empty($custName) || empty($custPhone)) {
        jsonError('يرجى كتابة الاسم الكامل ورقم الهاتف للتواصل', 400);
    }

    // Determine request type
    $type = trim($input['type'] ?? 'custom');

    // Generate or format request code
    $requestCode = trim($input['code'] ?? '');
    if (empty($requestCode)) {
        if ($type === 'inquiry') {
            $requestCode = 'RY-INQ-' . rand(1000, 9999);
        } elseif ($type === 'package') {
            $requestCode = 'RY-PKG-' . rand(1000, 9999);
        } else {
            $requestCode = 'RY-' . rand(1000, 9999);
        }
    }

    $defaultDest = ($type === 'inquiry') ? 'استفسارات واستشارات سياحية' : 'رحلة مخصصة';
    $destName   = trim($input['dest'] ?? $input['destination'] ?? $defaultDest);
    if (empty($destName)) {
        $destName = $defaultDest;
    }
    $rawDateFrom = !empty($input['from']) ? $input['from'] : (!empty($input['dateFrom']) ? $input['dateFrom'] : (!empty($input['visitDate']) ? $input['visitDate'] : null));
    $rawDateTo   = !empty($input['to']) ? $input['to'] : (!empty($input['dateTo']) ? $input['dateTo'] : null);
    $visitTime   = trim($input['visitTime'] ?? '');

    // For consultation inquiry, store the appointment time in stay_type and record in notes
    if ($type === 'inquiry') {
        if (!empty($visitTime)) {
            $stayType = $visitTime;
        }
        $appMeta = [];
        if (!empty($rawDateFrom)) {
            $appMeta[] = "اليوم المفضل: " . $rawDateFrom;
        }
        if (!empty($visitTime)) {
            $appMeta[] = "الوقت المفضل: " . $visitTime;
        }
        if (!empty($appMeta)) {
            $metaPrefix = "[" . implode(' | ', $appMeta) . "]";
            if (mb_strpos($custNotes, $metaPrefix) === false) {
                $custNotes = $metaPrefix . "\n" . $custNotes;
            }
        }
    }

    // If dates are missing or 0000-00-00, infer from destination if possible
    if (empty($rawDateFrom) || $rawDateFrom === '0000-00-00') {
        if (mb_stripos($destName, 'باتومي') !== false || mb_stripos($destName, 'batumi') !== false) {
            $rawDateFrom = '2026-12-02';
            $rawDateTo   = '2026-12-07';
        } elseif (mb_stripos($destName, 'موريشيوس') !== false || mb_stripos($destName, 'mauritius') !== false) {
            $rawDateFrom = '2026-12-12';
            $rawDateTo   = '2026-12-19';
        } elseif (mb_stripos($destName, 'زنجبار') !== false || mb_stripos($destName, 'zanzibar') !== false) {
            $rawDateFrom = '2026-12-15';
            $rawDateTo   = '2026-12-22';
        }
    }

    $dateFrom   = normalizeDateToSql($rawDateFrom);
    $dateTo     = normalizeDateToSql($rawDateTo);
    $daysCount   = (int)($input['days'] ?? $input['daysCount'] ?? 0);
    $nightsCount = (int)($input['nights'] ?? $input['nightsCount'] ?? ($daysCount > 0 ? $daysCount - 1 : 0));
    $adults      = (int)($input['adults'] ?? 2);
    $kids        = (int)($input['kids'] ?? 0);
    $kidAges     = json_encode($input['kidAges'] ?? [], JSON_UNESCAPED_UNICODE);
    $passport    = $input['pass'] ?? $input['passportType'] ?? '';
    $isFlex      = (!empty($input['flexible']) || !empty($input['isFlexible'])) ? 1 : 0;

    // Capture budget tier and price range (e.g. "اقتصادي • ₪6,500 - ₪8,500 للفرد")
    $tierName    = trim($input['tier'] ?? $input['budgetTier'] ?? '');
    $tierPrice   = trim($input['tierPrice'] ?? '');
    if ($tierPrice && mb_strpos($tierName, $tierPrice) === false) {
        $budgetTier = $tierName ? "{$tierName} • {$tierPrice}" : $tierPrice;
    } else {
        $budgetTier = $tierName;
    }

    $stayType    = $input['stayType'] ?? $input['stay'] ?? 'single';
    
    // Save hotels array
    $hotelsToSave = [];
    if (!empty($input['hotels']) && is_array($input['hotels'])) {
        $hotelsToSave = $input['hotels'];
    } elseif (!empty($input['accommodations']) && is_array($input['accommodations'])) {
        $hotelsToSave = $input['accommodations'];
    }
    $accommodations = json_encode($hotelsToSave, JSON_UNESCAPED_UNICODE);

    // Save detailed day-by-day itinerary plan (array of days with tour titles)
    $planToSave = [];
    if (!empty($input['detailedPlan']) && is_array($input['detailedPlan'])) {
        $planToSave = $input['detailedPlan'];
    } elseif (!empty($input['dailyPlan']) && is_array($input['dailyPlan'])) {
        $planToSave = $input['dailyPlan'];
    } elseif (!empty($input['plan'])) {
        $planToSave = $input['plan'];
    }
    $dailyPlan = json_encode($planToSave, JSON_UNESCAPED_UNICODE);
    
    $clientIp = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '';

    $sql = "INSERT INTO `booking_requests`
        (`request_code`, `type`, `destination_name`, `date_from`, `date_to`, `days_count`, `nights_count`,
         `adults`, `kids`, `kid_ages`, `passport_type`, `is_flexible`, `budget_tier`, `stay_type`,
         `accommodations`, `daily_plan`, `customer_name`, `customer_phone`, `customer_code`, `customer_notes`, 
         `status`, `ip_address`)
        VALUES
        (:code, :type, :dest, :dfrom, :dto, :days, :nights,
         :adults, :kids, :kages, :pass, :flex, :tier, :stay,
         :acc, :plan, :cname, :cphone, :ccode, :cnotes,
         'new', :ip)";

    try {
        $stmt = $db->prepare($sql);
        $stmt->execute([
            ':code'   => $requestCode,
            ':type'   => $input['type'] ?? 'custom',
            ':dest'   => $destName,
            ':dfrom'  => $dateFrom,
            ':dto'    => $dateTo,
            ':days'   => $daysCount,
            ':nights' => $nightsCount,
            ':adults' => $adults,
            ':kids'   => $kids,
            ':kages'  => $kidAges,
            ':pass'   => $passport,
            ':flex'   => $isFlex,
            ':tier'   => $budgetTier,
            ':stay'   => $stayType,
            ':acc'    => $accommodations,
            ':plan'   => $dailyPlan,
            ':cname'  => $custName,
            ':cphone' => $custPhone,
            ':ccode'  => $custCode,
            ':cnotes' => $custNotes,
            ':ip'     => substr($clientIp, 0, 50)
        ]);

        jsonResponse([
            'message' => 'تم استلام طلبك بنجاح! سيتواصل معك مستشار رويال في أقرب وقت لتأكيد أدق التفاصيل.',
            'code'    => $requestCode
        ], 201);
    } catch (Exception $e) {
        jsonError('تعذر حفظ طلب الحجز: ' . $e->getMessage(), 500);
    }
}

/**
 * PUT/POST: Update request status and admin notes (Admin)
 */
function handleUpdateStatus(PDO $db) {
    $input = getRequestJson();
    $id = (int)($input['id'] ?? $_GET['id'] ?? 0);
    $status = trim($input['status'] ?? '');
    $notes = isset($input['adminNotes']) ? trim($input['adminNotes']) : null;

    if ($id <= 0) {
        jsonError('يرجى تحديد رقم الطلب', 400);
    }

    $allowedStatuses = ['new', 'in_progress', 'confirmed', 'cancelled'];
    if (!empty($status) && !in_array($status, $allowedStatuses)) {
        jsonError('حالة الطلب غير صالحة', 400);
    }

    $updates = [];
    $params = [':id' => $id];

    if (!empty($status)) {
        $updates[] = "`status` = :st";
        $params[':st'] = $status;
    }
    if ($notes !== null) {
        $updates[] = "`admin_notes` = :an";
        $params[':an'] = $notes;
    }

    if (empty($updates)) {
        jsonError('لا توجد بيانات للتعديل', 400);
    }

    $sql = "UPDATE `booking_requests` SET " . implode(', ', $updates) . " WHERE `id` = :id";
    $stmt = $db->prepare($sql);
    $stmt->execute($params);

    jsonResponse(['message' => 'تم تحديث حالة الطلب بنجاح']);
}

/**
 * DELETE: Delete request (Admin)
 */
function handleDeleteRequest(PDO $db) {
    $id = (int)($_GET['id'] ?? 0);
    if ($id <= 0) {
        $input = getRequestJson();
        $id = (int)($input['id'] ?? 0);
    }

    if ($id <= 0) {
        jsonError('يرجى تحديد رقم الطلب للحذف', 400);
    }

    $stmt = $db->prepare("DELETE FROM `booking_requests` WHERE `id` = :id");
    $stmt->execute([':id' => $id]);

    jsonResponse(['message' => 'تم حذف الطلب بنجاح']);
}

