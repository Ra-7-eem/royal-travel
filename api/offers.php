<?php
/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Packages & Offers API (api/offers.php)
 * Handles published travel offers for packages.html and admin.html
 */

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDb();

switch ($method) {
    case 'GET':
        handleGetOffers($db);
        break;

    case 'POST':
        handleSaveOffer($db);
        break;

    case 'DELETE':
        handleDeleteOffer($db);
        break;

    default:
        jsonError('طريقة الطلب غير مدعومة', 405);
        break;
}

/**
 * Ensure cancel_terms and multilingual columns exist in packages_offers table
 */
function ensureCancelTermsColumn(PDO $db) {
    static $checked = false;
    if ($checked) return;
    try {
        $cols = $db->query("SHOW COLUMNS FROM `packages_offers`")->fetchAll(PDO::FETCH_COLUMN);

        if (!in_array('cancel_terms', $cols)) {
            $db->exec("ALTER TABLE `packages_offers` ADD COLUMN `cancel_terms` JSON NULL AFTER `services_list`");
        }

        if (!in_array('hotels_list', $cols)) {
            $db->exec("ALTER TABLE `packages_offers` ADD COLUMN `hotels_list` JSON NULL AFTER `hotel_images`");
        }

        $neededMultilingual = [
            'dest_name_en'     => 'VARCHAR(255) NULL AFTER `dest_name`',
            'region_en'        => 'VARCHAR(255) NULL AFTER `region`',
            'hotel_name_en'    => 'VARCHAR(255) NULL AFTER `hotel_name`',
            'room_type_en'     => 'VARCHAR(255) NULL AFTER `room_type`',
            'price_sub_en'     => 'VARCHAR(255) NULL AFTER `price_sub`',
            'flight_type_en'   => 'VARCHAR(50) NULL AFTER `flight_type`',
            'airline_en'       => 'VARCHAR(255) NULL AFTER `airline`',
            'services_list_en' => 'JSON NULL AFTER `services_list`',
            'cancel_terms_en'  => 'JSON NULL AFTER `cancel_terms`'
        ];

        foreach ($neededMultilingual as $colName => $colDef) {
            if (!in_array($colName, $cols)) {
                $db->exec("ALTER TABLE `packages_offers` ADD COLUMN `{$colName}` {$colDef}");
            }
        }
    } catch (Exception $e) {}
    $checked = true;
}

/**
 * GET published offers
 */
function handleGetOffers(PDO $db) {
    ensureCancelTermsColumn($db);
    $offerId = $_GET['id'] ?? null;
    $lang = strtolower($_GET['lang'] ?? 'ar');
    $isEn = ($lang === 'en');

    $where = "WHERE `is_published` = 1";
    $params = [];

    // If admin is requesting or all=1 is passed, allow viewing all
    if (isset($_GET['all']) && $_GET['all'] === '1') {
        $where = "WHERE 1=1";
    }

    if (!empty($offerId)) {
        $where .= " AND `offer_key` = :id";
        $params[':id'] = $offerId;
    }

    $stmt = $db->prepare("SELECT * FROM `packages_offers` {$where} ORDER BY `sort_order` ASC, `id` ASC");
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $offers = [];
    foreach ($rows as $r) {
        $flightDetails = [];
        if (!empty($r['flight_details'])) {
            $fDecoded = json_decode($r['flight_details'], true);
            if (is_array($fDecoded)) $flightDetails = $fDecoded;
        }

        $coverImg = $r['cover_img'] ?? '';
        if (!empty($coverImg) && strpos($coverImg, 'assets/views') !== false) {
            $absFaq = dirname(__DIR__) . '/' . ltrim($coverImg, '/');
            if (!file_exists($absFaq)) {
                $coverImg = '';
            }
        }

        $hotelImages = [];
        if (!empty($r['hotel_images'])) {
            $hDecoded = json_decode($r['hotel_images'], true);
            if (is_array($hDecoded)) {
                $hotelImages = array_values(array_filter($hDecoded, function($img) {
                    if (empty($img)) return false;
                    if (strpos($img, 'assets/views') !== false) {
                        $abs = dirname(__DIR__) . '/' . ltrim($img, '/');
                        return file_exists($abs);
                    }
                    return true;
                }));
            }
        }

        $servicesListAr = [];
        if (!empty($r['services_list'])) {
            $sDecoded = json_decode($r['services_list'], true);
            if (is_array($sDecoded)) $servicesListAr = $sDecoded;
        }
        $servicesListEn = [];
        if (!empty($r['services_list_en'])) {
            $sEnDecoded = json_decode($r['services_list_en'], true);
            if (is_array($sEnDecoded)) $servicesListEn = $sEnDecoded;
        }

        $cancelTermsAr = [];
        if (!empty($r['cancel_terms'])) {
            $cDecoded = json_decode($r['cancel_terms'], true);
            if (is_array($cDecoded)) $cancelTermsAr = $cDecoded;
        }
        $cancelTermsEn = [];
        if (!empty($r['cancel_terms_en'])) {
            $cEnDecoded = json_decode($r['cancel_terms_en'], true);
            if (is_array($cEnDecoded)) $cancelTermsEn = $cEnDecoded;
        }

        // Decode Multiple Hotels List or construct from legacy columns
        $rawHotelsList = [];
        if (!empty($r['hotels_list'])) {
            $hListDecoded = json_decode($r['hotels_list'], true);
            if (is_array($hListDecoded)) $rawHotelsList = $hListDecoded;
        }
        if (empty($rawHotelsList)) {
            $rawHotelsList = [
                [
                    'nameAr'     => $r['hotel_name'] ?? '',
                    'nameEn'     => $r['hotel_name_en'] ?? '',
                    'roomTypeAr' => $r['room_type'] ?? '',
                    'roomTypeEn' => $r['room_type_en'] ?? '',
                    'stars'      => (int)($r['stars'] ?? 5),
                    'images'     => $hotelImages
                ]
            ];
        }

        $hotelsList = [];
        foreach ($rawHotelsList as $h) {
            $hName = ($isEn && !empty($h['nameEn'])) ? $h['nameEn'] : ($h['nameAr'] ?? ($h['name'] ?? ''));
            $hRoom = ($isEn && !empty($h['roomTypeEn'])) ? $h['roomTypeEn'] : ($h['roomTypeAr'] ?? ($h['roomType'] ?? ''));
            $hStars = (int)($h['stars'] ?? 5);
            $hImgs = is_array($h['images'] ?? null) ? $h['images'] : (is_array($h['hotelImages'] ?? null) ? $h['hotelImages'] : []);
            $cleanImgs = array_values(array_filter($hImgs, function($img) {
                if (empty($img)) return false;
                if (strpos($img, 'assets/views') !== false) {
                    $abs = dirname(__DIR__) . '/' . ltrim($img, '/');
                    return file_exists($abs);
                }
                return true;
            }));

            $hotelsList[] = [
                'name'       => $hName,
                'nameAr'     => $h['nameAr'] ?? ($h['name'] ?? ''),
                'nameEn'     => $h['nameEn'] ?? '',
                'roomType'   => $hRoom,
                'roomTypeAr' => $h['roomTypeAr'] ?? ($h['roomType'] ?? ''),
                'roomTypeEn' => $h['roomTypeEn'] ?? '',
                'stars'      => $hStars,
                'images'     => $cleanImgs,
                'dateFrom'   => $h['dateFrom'] ?? ($h['date_from'] ?? ''),
                'dateTo'     => $h['dateTo'] ?? ($h['date_to'] ?? '')
            ];
        }

        // Active fields depending on requested language (English with Arabic fallback)
        $destName = ($isEn && !empty($r['dest_name_en'])) ? $r['dest_name_en'] : $r['dest_name'];
        $region = ($isEn && !empty($r['region_en'])) ? $r['region_en'] : ($r['region'] ?? '');
        $hotelName = ($isEn && !empty($r['hotel_name_en'])) ? $r['hotel_name_en'] : $r['hotel_name'];
        $roomType = ($isEn && !empty($r['room_type_en'])) ? $r['room_type_en'] : ($r['room_type'] ?? '');
        $airline = ($isEn && !empty($r['airline_en'])) ? $r['airline_en'] : ($r['airline'] ?? '');

        $flightTypeDefault = ($r['flight_type'] === 'ترانزيت' ? ($isEn ? 'Transit' : 'ترانزيت') : ($isEn ? 'Direct' : 'مباشر'));
        $flightType = ($isEn && !empty($r['flight_type_en'])) ? $r['flight_type_en'] : $flightTypeDefault;

        $defaultPriceSub = $isEn ? 'Per person in double room' : 'للفرد الواحد بالغرفة الزوجية';
        $priceSub = ($isEn && !empty($r['price_sub_en'])) ? $r['price_sub_en'] : ($r['price_sub'] ?? $defaultPriceSub);

        $servicesList = ($isEn && !empty($servicesListEn)) ? $servicesListEn : $servicesListAr;
        $cancelTerms = ($isEn && !empty($cancelTermsEn)) ? $cancelTermsEn : $cancelTermsAr;

        $offerObj = array_merge([
            'id'             => $r['offer_key'],
            'db_id'          => (int)$r['id'],
            'destName'       => $destName,
            'region'         => $region,
            'dateFrom'       => $r['date_from'] ?? '',
            'dateTo'         => $r['date_to'] ?? '',
            'days'           => (string)$r['days'],
            'nights'         => (string)$r['nights'],
            'hotelName'      => $hotelName,
            'stars'          => (int)$r['stars'],
            'roomType'       => $roomType,
            'price'          => (string)$r['price'],
            'currency'       => $r['currency'] ?? '₪',
            'priceSub'       => $priceSub,
            'flightType'     => $flightType,
            'airline'        => $airline,
            'coverImg'       => $coverImg,
            'hotelImages'    => $hotelImages,
            'hotelsList'     => $hotelsList,
            'hotelsListRaw'  => $rawHotelsList,
            'servicesList'   => $servicesList,
            'cancelTerms'    => $cancelTerms,
            'isPublished'    => (bool)$r['is_published'],
            // Bilingual counterparts provided for Admin edit form
            'destNameAr'     => $r['dest_name'],
            'destNameEn'     => $r['dest_name_en'] ?? '',
            'regionAr'       => $r['region'] ?? '',
            'regionEn'       => $r['region_en'] ?? '',
            'hotelNameAr'    => $r['hotel_name'],
            'hotelNameEn'    => $r['hotel_name_en'] ?? '',
            'roomTypeAr'     => $r['room_type'] ?? '',
            'roomTypeEn'     => $r['room_type_en'] ?? '',
            'airlineAr'      => $r['airline'] ?? '',
            'airlineEn'      => $r['airline_en'] ?? '',
            'priceSubAr'     => $r['price_sub'] ?? '',
            'priceSubEn'     => $r['price_sub_en'] ?? '',
            'flightTypeEn'   => $r['flight_type_en'] ?? '',
            'servicesListAr' => $servicesListAr,
            'servicesListEn' => $servicesListEn,
            'cancelTermsAr'  => $cancelTermsAr,
            'cancelTermsEn'  => $cancelTermsEn,
        ], $flightDetails);

        $offers[] = $offerObj;
    }

    if (!empty($offerId)) {
        if (!empty($offers)) {
            jsonResponse($offers[0]);
        } else {
            jsonError('العرض المطلوب غير موجود', 404);
        }
    }

    jsonResponse($offers);
}

/**
 * POST: Create, update single offer, or bulk-sync offers from Admin
 */
function handleSaveOffer(PDO $db) {
    ensureCancelTermsColumn($db);
    $payload = getRequestJson();
    if (empty($payload)) {
        jsonError('لم يتم إرسال بيانات العرض', 400);
    }

    $offersToSave = [];
    if (isset($payload[0]) && is_array($payload[0])) {
        $offersToSave = $payload; // Array of offers
    } else {
        $offersToSave = [$payload]; // Single offer
    }

    $db->beginTransaction();

    try {
        $upsertSql = "INSERT INTO `packages_offers`
            (`offer_key`, `dest_name`, `dest_name_en`, `region`, `region_en`, `date_from`, `date_to`, `days`, `nights`, 
             `hotel_name`, `hotel_name_en`, `stars`, `room_type`, `room_type_en`, `price`, `currency`, `price_sub`, `price_sub_en`, `flight_type`, `flight_type_en`, 
             `airline`, `airline_en`, `cover_img`, `flight_details`, `hotel_images`, `hotels_list`, `services_list`, `services_list_en`, `cancel_terms`, `cancel_terms_en`, `is_published`)
            VALUES
            (:key, :dest, :dest_en, :region, :region_en, :dfrom, :dto, :days, :nights, 
             :hotel, :hotel_en, :stars, :room, :room_en, :price, :curr, :psub, :psub_en, :ftype, :ftype_en, 
             :airline, :airline_en, :cover, :fdetails, :himages, :hlist, :slist, :slist_en, :cterms, :cterms_en, :ispub)
            ON DUPLICATE KEY UPDATE
            `dest_name` = VALUES(`dest_name`),
            `dest_name_en` = VALUES(`dest_name_en`),
            `region` = VALUES(`region`),
            `region_en` = VALUES(`region_en`),
            `date_from` = VALUES(`date_from`),
            `date_to` = VALUES(`date_to`),
            `days` = VALUES(`days`),
            `nights` = VALUES(`nights`),
            `hotel_name` = VALUES(`hotel_name`),
            `hotel_name_en` = VALUES(`hotel_name_en`),
            `stars` = VALUES(`stars`),
            `room_type` = VALUES(`room_type`),
            `room_type_en` = VALUES(`room_type_en`),
            `price` = VALUES(`price`),
            `currency` = VALUES(`currency`),
            `price_sub` = VALUES(`price_sub`),
            `price_sub_en` = VALUES(`price_sub_en`),
            `flight_type` = VALUES(`flight_type`),
            `flight_type_en` = VALUES(`flight_type_en`),
            `airline` = VALUES(`airline`),
            `airline_en` = VALUES(`airline_en`),
            `cover_img` = VALUES(`cover_img`),
            `flight_details` = VALUES(`flight_details`),
            `hotel_images` = VALUES(`hotel_images`),
            `hotels_list` = VALUES(`hotels_list`),
            `services_list` = VALUES(`services_list`),
            `services_list_en` = VALUES(`services_list_en`),
            `cancel_terms` = VALUES(`cancel_terms`),
            `cancel_terms_en` = VALUES(`cancel_terms_en`),
            `is_published` = VALUES(`is_published`)";

        $stmt = $db->prepare($upsertSql);

        // Flight details keys that belong in JSON flight_details column
        $flightKeys = [
            'directDeptFrom', 'directDeptTo', 'directDeptDate', 'directDeptDateEn', 'directDeptTime', 'directDeptDuration', 'directDeptDurationEn',
            'directRetFrom', 'directRetTo', 'directRetDate', 'directRetDateEn', 'directRetTime', 'directRetDuration', 'directRetDurationEn',
            'directFlightDuration', 'directFlightDurationEn', 'baggage', 'handBaggage', 'transfer',
            'transitTotalLayover', 'transitTotalLayoverEn', 'transitTotalFlight', 'transitTotalFlightEn',
            'transitLeg1From', 'transitLeg1To', 'transitLeg1Date', 'transitLeg1DateEn', 'transitLeg1Time', 'transitLeg1Duration', 'transitLeg1DurationEn',
            'transitLeg2From', 'transitLeg2To', 'transitLeg2Date', 'transitLeg2DateEn', 'transitLeg2Time', 'transitLeg2Duration', 'transitLeg2DurationEn',
            'transitLeg3From', 'transitLeg3To', 'transitLeg3Date', 'transitLeg3DateEn', 'transitLeg3Time', 'transitLeg3Duration', 'transitLeg3DurationEn',
            'transitLeg4From', 'transitLeg4To', 'transitLeg4Date', 'transitLeg4DateEn', 'transitLeg4Time', 'transitLeg4Duration', 'transitLeg4DurationEn'
        ];

        foreach ($offersToSave as $o) {
            $key = trim($o['id'] ?? $o['offer_key'] ?? '');
            $destName = trim($o['destName'] ?? $o['destNameAr'] ?? $o['dest_name'] ?? '');
            if (empty($key) || empty($destName)) continue;

            $flightDetails = [];
            foreach ($flightKeys as $fk) {
                if (isset($o[$fk])) {
                    $flightDetails[$fk] = $o[$fk];
                }
            }

            // Arabic / English lists extraction
            $servicesListAr = $o['servicesListAr'] ?? $o['servicesList'] ?? $o['services_list'] ?? [];
            if (!is_array($servicesListAr)) $servicesListAr = [];
            $servicesListEn = $o['servicesListEn'] ?? $o['services_list_en'] ?? [];
            if (!is_array($servicesListEn)) $servicesListEn = [];

            $cancelTermsAr = $o['cancelTermsAr'] ?? $o['cancelTerms'] ?? $o['cancel_terms'] ?? [];
            if (!is_array($cancelTermsAr)) $cancelTermsAr = [];
            $cancelTermsEn = $o['cancelTermsEn'] ?? $o['cancel_terms_en'] ?? [];
            if (!is_array($cancelTermsEn)) $cancelTermsEn = [];

            // Multiple Hotels extraction
            $rawHotels = $o['hotelsList'] ?? $o['hotels_list'] ?? [];
            if (!is_array($rawHotels) || empty($rawHotels)) {
                $rawHotels = [
                    [
                        'nameAr'     => $o['hotelNameAr'] ?? $o['hotelName'] ?? $o['hotel_name'] ?? '',
                        'nameEn'     => $o['hotelNameEn'] ?? $o['hotel_name_en'] ?? '',
                        'roomTypeAr' => $o['roomTypeAr'] ?? $o['roomType'] ?? $o['room_type'] ?? '',
                        'roomTypeEn' => $o['roomTypeEn'] ?? $o['room_type_en'] ?? '',
                        'stars'      => (int)($o['stars'] ?? 5),
                        'images'     => $o['hotelImages'] ?? $o['hotel_images'] ?? [],
                        'dateFrom'   => $o['dateFrom'] ?? ($o['date_from'] ?? ''),
                        'dateTo'     => $o['dateTo'] ?? ($o['date_to'] ?? '')
                    ]
                ];
            } else {
                $rawHotels = array_map(function($h) {
                    return [
                        'nameAr'     => $h['nameAr'] ?? ($h['name'] ?? ''),
                        'nameEn'     => $h['nameEn'] ?? '',
                        'roomTypeAr' => $h['roomTypeAr'] ?? ($h['roomType'] ?? ''),
                        'roomTypeEn' => $h['roomTypeEn'] ?? '',
                        'stars'      => (int)($h['stars'] ?? 5),
                        'images'     => is_array($h['images'] ?? null) ? $h['images'] : [],
                        'dateFrom'   => $h['dateFrom'] ?? ($h['date_from'] ?? ''),
                        'dateTo'     => $h['dateTo'] ?? ($h['date_to'] ?? '')
                    ];
                }, $rawHotels);
            }

            $primaryHotel = $rawHotels[0] ?? [];
            $primaryHotelNameAr = $primaryHotel['nameAr'] ?? ($primaryHotel['name'] ?? ($o['hotelNameAr'] ?? $o['hotelName'] ?? $o['hotel_name'] ?? ''));
            $primaryHotelNameEn = $primaryHotel['nameEn'] ?? ($o['hotelNameEn'] ?? $o['hotel_name_en'] ?? '');
            $primaryRoomAr = $primaryHotel['roomTypeAr'] ?? ($primaryHotel['roomType'] ?? ($o['roomTypeAr'] ?? $o['roomType'] ?? $o['room_type'] ?? ''));
            $primaryRoomEn = $primaryHotel['roomTypeEn'] ?? ($o['roomTypeEn'] ?? $o['room_type_en'] ?? '');
            $primaryStars = (int)($primaryHotel['stars'] ?? ($o['stars'] ?? 5));
            $primaryImages = is_array($primaryHotel['images'] ?? null) ? $primaryHotel['images'] : ($o['hotelImages'] ?? $o['hotel_images'] ?? []);

            $stmt->execute([
                ':key'       => $key,
                ':dest'      => $destName,
                ':dest_en'   => trim($o['destNameEn'] ?? $o['dest_name_en'] ?? ''),
                ':region'    => $o['region'] ?? $o['regionAr'] ?? '',
                ':region_en' => trim($o['regionEn'] ?? $o['region_en'] ?? ''),
                ':dfrom'     => $o['dateFrom'] ?? $o['date_from'] ?? '',
                ':dto'       => $o['dateTo'] ?? $o['date_to'] ?? '',
                ':days'      => (int)($o['days'] ?? 7),
                ':nights'    => (int)($o['nights'] ?? 6),
                ':hotel'     => $primaryHotelNameAr,
                ':hotel_en'  => trim($primaryHotelNameEn),
                ':stars'     => $primaryStars,
                ':room'      => $primaryRoomAr,
                ':room_en'   => trim($primaryRoomEn),
                ':price'     => (int)($o['price'] ?? 0),
                ':curr'      => $o['currency'] ?? '₪',
                ':psub'      => $o['priceSub'] ?? $o['priceSubAr'] ?? $o['price_sub'] ?? 'للفرد الواحد بالغرفة الزوجية',
                ':psub_en'   => trim($o['priceSubEn'] ?? $o['price_sub_en'] ?? ''),
                ':ftype'     => $o['flightType'] ?? $o['flight_type'] ?? 'مباشر',
                ':ftype_en'  => trim($o['flightTypeEn'] ?? $o['flight_type_en'] ?? ''),
                ':airline'   => $o['airline'] ?? $o['airlineAr'] ?? '',
                ':airline_en'=> trim($o['airlineEn'] ?? $o['airline_en'] ?? ''),
                ':cover'     => $o['coverImg'] ?? $o['cover_img'] ?? '',
                ':fdetails'  => json_encode($flightDetails, JSON_UNESCAPED_UNICODE),
                ':himages'   => json_encode($primaryImages, JSON_UNESCAPED_UNICODE),
                ':hlist'     => json_encode($rawHotels, JSON_UNESCAPED_UNICODE),
                ':slist'     => json_encode($servicesListAr, JSON_UNESCAPED_UNICODE),
                ':slist_en'  => json_encode($servicesListEn, JSON_UNESCAPED_UNICODE),
                ':cterms'    => json_encode($cancelTermsAr, JSON_UNESCAPED_UNICODE),
                ':cterms_en' => json_encode($cancelTermsEn, JSON_UNESCAPED_UNICODE),
                ':ispub'     => isset($o['isPublished']) ? ($o['isPublished'] ? 1 : 0) : 1
            ]);
        }

        $db->commit();
        jsonResponse(['message' => 'تم حفظ العروض بنجاح في قاعدة البيانات']);
    } catch (Exception $e) {
        $db->rollBack();
        jsonError('فشل حفظ العرض: ' . $e->getMessage(), 500);
    }
}

/**
 * DELETE Offer
 */
function handleDeleteOffer(PDO $db) {
    $id = $_GET['id'] ?? '';
    if (empty($id)) {
        $input = getRequestJson();
        $id = $input['id'] ?? $input['offer_key'] ?? '';
    }

    if (empty($id)) {
        jsonError('يرجى تحديد العرض المطلوب حذفه', 400);
    }

    $stmt = $db->prepare("DELETE FROM `packages_offers` WHERE `offer_key` = :k OR `id` = :id");
    $stmt->execute([':k' => $id, ':id' => is_numeric($id) ? (int)$id : -1]);

    if ($stmt->rowCount() > 0) {
        jsonResponse(['message' => "تم حذف العرض بنجاح"]);
    } else {
        jsonError('العرض المحدد غير موجود أو تم حذفه مسبقاً', 404);
    }
}


