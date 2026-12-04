-- =========================================================================
-- ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
-- Production MySQL Database Schema & Initial Data
-- Version: 3.0
-- Charset: utf8mb4 / Collation: utf8mb4_unicode_ci
-- =========================================================================

CREATE DATABASE IF NOT EXISTS `royal_travel` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `royal_travel`;

SET FOREIGN_KEY_CHECKS = 0;

-- -------------------------------------------------------------------------
-- 1. جدول المشرفين ومدراء النظام (Admins)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `admins`;
CREATE TABLE `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `name` VARCHAR(100) NOT NULL DEFAULT 'مدير النظام',
  `email` VARCHAR(120) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `last_login` TIMESTAMP NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- المستخدم الافتراضي: admin / Royal@2026
-- تم التشفير باستخدام PASSWORD_BCRYPT
INSERT INTO `admins` (`username`, `password_hash`, `name`, `email`) VALUES ('admin', '$2y$10$wK1WqjR50/6e1Y5rNq6rUe6eU.uE9vG0h0jL3L5jJ5rUe6eU.uE9v', 'إدارة رويال للسياحة', 'info@royaltravel.com') ON DUPLICATE KEY UPDATE `password_hash`=VALUES(`password_hash`), `name`=VALUES(`name`), `email`=VALUES(`email`);

-- -------------------------------------------------------------------------
-- 2. جدول الوجهات المخصصة (Custom Trip Destinations)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `custom_destinations`;
CREATE TABLE `custom_destinations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(60) NOT NULL UNIQUE,
  `name` VARCHAR(120) NOT NULL,
  `region` VARCHAR(120) DEFAULT '',
  `cover_img` TEXT NULL,
  `date_from` DATE NULL,
  `date_to` DATE NULL,
  `allow_flex` TINYINT(1) DEFAULT 1,
  `allow_other_dur` TINYINT(1) DEFAULT 1,
  `allow_other_passport` TINYINT(1) DEFAULT 1,
  `program_first_title` VARCHAR(255) DEFAULT 'الوصول',
  `program_first_desc` TEXT NULL,
  `program_last_title` VARCHAR(255) DEFAULT 'العودة إلى الوطن',
  `program_last_desc` TEXT NULL,
  `packages` JSON NULL,
  `suggested` JSON NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 3. جدول مدد الإقامة للوجهة (Destination Durations)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `destination_durations`;
CREATE TABLE `destination_durations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT NOT NULL,
  `days` INT NOT NULL,
  `nights` INT NOT NULL,
  `sort_order` INT DEFAULT 0,
  CONSTRAINT `fk_dur_dest` FOREIGN KEY (`destination_id`) REFERENCES `custom_destinations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 4. جدول باقات الميزانية التقديرية (Destination Tiers)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `destination_tiers`;
CREATE TABLE `destination_tiers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT NOT NULL,
  `tier_key` VARCHAR(50) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `min_price` INT NOT NULL DEFAULT 0,
  `max_price` INT NOT NULL DEFAULT 0,
  `hotel_name` VARCHAR(150) DEFAULT '',
  `alt_hotel_name` VARCHAR(255) DEFAULT NULL,
  `hotel_id` VARCHAR(100) DEFAULT NULL,
  `alt_hotel_id` VARCHAR(100) DEFAULT NULL,
  `sort_order` INT DEFAULT 0,
  CONSTRAINT `fk_tier_dest` FOREIGN KEY (`destination_id`) REFERENCES `custom_destinations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 5. جدول جوازات السفر المسموحة للوجهة (Destination Passports)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `destination_passports`;
CREATE TABLE `destination_passports` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `flag` VARCHAR(50) DEFAULT '',
  `sort_order` INT DEFAULT 0,
  CONSTRAINT `fk_pass_dest` FOREIGN KEY (`destination_id`) REFERENCES `custom_destinations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 6. جدول أنواع وأنماط الرحلات (Destination Variants - مثل سفاري)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `destination_variants`;
CREATE TABLE `destination_variants` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT NOT NULL,
  `variant_key` VARCHAR(60) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `tag` VARCHAR(60) DEFAULT NULL,
  `label` VARCHAR(60) DEFAULT NULL,
  `img` TEXT NULL,
  `bullets` JSON NULL,
  `sort_order` INT DEFAULT 0,
  CONSTRAINT `fk_var_dest` FOREIGN KEY (`destination_id`) REFERENCES `custom_destinations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 7. جدول الفنادق وأماكن الإقامة (Accommodations / Hotels / Resorts)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `destination_accommodations`;
CREATE TABLE `destination_accommodations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT NOT NULL,
  `hotel_key` VARCHAR(60) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `type` VARCHAR(50) NOT NULL DEFAULT 'hotel',
  `stars` TINYINT NOT NULL DEFAULT 5,
  `area` VARCHAR(120) DEFAULT '',
  `tier_key` VARCHAR(50) DEFAULT '',
  `features` JSON NULL,
  `rooms` JSON NULL,
  `img` TEXT NULL,
  `images` JSON NULL,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_acc_dest` FOREIGN KEY (`destination_id`) REFERENCES `custom_destinations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 8. جدول الفعاليات والجولات السياحية (Daily Activities & Tours)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `destination_activities`;
CREATE TABLE `destination_activities` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `destination_id` INT NOT NULL,
  `act_key` VARCHAR(60) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `category` VARCHAR(255) DEFAULT '',
  `duration` VARCHAR(60) DEFAULT '',
  `description` TEXT NULL,
  `img` TEXT NULL,
  `images` JSON NULL,
  `rating` DECIMAL(3,1) DEFAULT 5.0,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_act_dest` FOREIGN KEY (`destination_id`) REFERENCES `custom_destinations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 9. جدول الباقات والعروض الجاهزة (Published Packages & Offers)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `packages_offers`;
CREATE TABLE `packages_offers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `offer_key` VARCHAR(60) NOT NULL UNIQUE,
  `dest_name` VARCHAR(120) NOT NULL,
  `region` VARCHAR(120) DEFAULT '',
  `date_from` VARCHAR(60) DEFAULT '',
  `date_to` VARCHAR(60) DEFAULT '',
  `days` INT DEFAULT 7,
  `nights` INT DEFAULT 6,
  `hotel_name` VARCHAR(150) NOT NULL,
  `stars` TINYINT DEFAULT 5,
  `room_type` VARCHAR(120) DEFAULT '',
  `price` INT DEFAULT 0,
  `currency` VARCHAR(20) DEFAULT 'ILS',
  `price_sub` VARCHAR(150) DEFAULT 'للفرد الواحد بالغرفة الزوجية',
  `flight_type` VARCHAR(50) DEFAULT 'direct',
  `airline` VARCHAR(100) DEFAULT '',
  `cover_img` TEXT NULL,
  `flight_details` JSON NULL,
  `hotel_images` JSON NULL,
  `services_list` JSON NULL,
  `cancel_terms` JSON NULL,
  `is_published` TINYINT(1) DEFAULT 1,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------------------
-- 10. جدول طلبات وحجوزات العملاء (Booking & Trip Requests)
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS `booking_requests`;
CREATE TABLE `booking_requests` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `request_code` VARCHAR(50) NOT NULL UNIQUE,
  `type` VARCHAR(50) NOT NULL DEFAULT 'custom',
  `destination_name` VARCHAR(120) NOT NULL,
  `date_from` DATE NULL,
  `date_to` DATE NULL,
  `days_count` INT DEFAULT 0,
  `nights_count` INT DEFAULT 0,
  `adults` INT DEFAULT 2,
  `kids` INT DEFAULT 0,
  `kid_ages` JSON NULL,
  `passport_type` VARCHAR(150) DEFAULT '',
  `is_flexible` TINYINT(1) DEFAULT 0,
  `budget_tier` VARCHAR(100) DEFAULT '',
  `stay_type` VARCHAR(50) DEFAULT 'single',
  `accommodations` JSON NULL,
  `daily_plan` JSON NULL,
  `customer_name` VARCHAR(150) NOT NULL,
  `customer_phone` VARCHAR(60) NOT NULL,
  `customer_code` VARCHAR(20) DEFAULT '+972',
  `customer_notes` TEXT NULL,
  `status` VARCHAR(50) DEFAULT 'new',
  `admin_notes` TEXT NULL,
  `ip_address` VARCHAR(60) DEFAULT '',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- =========================================================================
-- إدخال البيانات للوجهات من قاعدة البيانات (SEED DATA)
-- ملاحظة: حقول الصور تم ضبطها كـ NULL ليقوم المشرف برفع الصور الخاصة به
-- مباشرة من زر "تعديل" عبر لوحة التحكم وتخزينها في المجلد الرسمي.
-- =========================================================================

-- Remove seed rows before loading the browser export.

DELETE FROM `destination_durations`;
DELETE FROM `destination_tiers`;
DELETE FROM `destination_passports`;
DELETE FROM `destination_variants`;
DELETE FROM `destination_accommodations`;
DELETE FROM `destination_activities`;
DELETE FROM `booking_requests`;
DELETE FROM `packages_offers`;
DELETE FROM `custom_destinations`;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO `admins` (`username`, `password_hash`, `name`, `email`) VALUES ('admin', '$2y$10$wK1WqjR50/6e1Y5rNq6rUe6eU.uE9vG0h0jL3L5jJ5rUe6eU.uE9v', 'إدارة رويال للسياحة', 'info@royaltravel.com') ON DUPLICATE KEY UPDATE `password_hash`=VALUES(`password_hash`), `name`=VALUES(`name`), `email`=VALUES(`email`);
INSERT INTO `custom_destinations` (`id`,`slug`,`name`,`region`,`cover_img`,`date_from`,`date_to`,`allow_flex`,`allow_other_dur`,`allow_other_passport`,`program_first_title`,`program_first_desc`,`program_last_title`,`program_last_desc`,`packages`,`suggested`,`is_active`,`sort_order`) VALUES (1,'mauritius','موريشيوس','المحيط الهندي','uploads/royal_1794136978_49acd62d8fa6.jpg','2026-12-12','2026-12-19',1,0,1,'الوصول','الاستقبال في المطار والنقل إلى الفندق.','العودة إلى الوطن','التوصيل من الفندق إلى المطار للعودة إلى الوطن.','[]','[]',1,1);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (1,7,6,1);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (1,8,7,2);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (1,9,8,3);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (1,'جواز سفر إسرائيلي','',1);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (1,'جواز سفر أردني + لاسيه باسيه','',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (1,'m1','Le Suffren Hotel & Marina','hotel',4,'بورت لويس','eco','["مركز أعمال متكامل","مسبح وشاطئ صناعي","إطلالة على الميناء"]','["غرفة كلاسيكية مطلة على المارينا","غرفة سوبيريور"]','uploads/royal_1794136996_22adce327313.jpg','["uploads/royal_1794136996_22adce327313.jpg"]',1);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (1,'m2','Veranda Palmar Beach Hotel','resort',4,'بيل مار','mid','["منتجع شاطئي شامل كلياً","رياضات مائية مجانية","شاطئ رملي أبيض"]','["غرفة كومفورت","غرفة عائلية مطلة على البحر"]','uploads/royal_1794137029_c1d0b295eb6c.jpg','["uploads/royal_1794137029_c1d0b295eb6c.jpg","uploads/royal_1794137029_fdb4b71506c9.jpg","uploads/royal_1794137030_07ce909c44b3.jpg","uploads/royal_1794137030_abc00709e2f2.jpg","uploads/royal_1794137030_805ca25a90d7.jpg"]',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (1,'m3','Constance Belle Mare Plage','resort',5,'الساحل الشرقي','lux','["شاطئ خاص بطول 2 كم","ملعبا غولف عالميان","سبا استوائي فاخر"]','["غرفة بريستيج مطلة على البحر","فيلا شاطئية مع مسبح خاص"]','uploads/royal_1794137046_7b026f45c900.jpg','["uploads/royal_1794137046_7b026f45c900.jpg","uploads/royal_1794137046_b926b971ef84.avif","uploads/royal_1794137046_5a983f1f68c8.jpg"]',3);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma1','رحلة الكروز وجزيرة إيل أو سيرف','','إبحار بالكاتاماران إلى أجمل جزر موريشيوس مع غداء باربيكيو ومشروبات وأنشطة شاطئية.','uploads/royal_1794137076_383fbf5cc511.jpg','["uploads/royal_1794137076_383fbf5cc511.jpg"]',5.0,1);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma2','السباحة مع الدلافين والحيتان','','تجربة نادرة للسباحة مع الدلافين في بيئتها الطبيعية في خليج تامارين بصحبة غواصين محترفين.','uploads/royal_1794137085_27c0048629d5.jpg','["uploads/royal_1794137085_27c0048629d5.jpg"]',5.0,2);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma3','شلال شاماريل والأرض ذات السبع ألوان','','استكشاف إحدى عجائب الطبيعة الفريدة في العالم وشلال شاماريل المهيب ومصنع السكر التاريخي.','uploads/royal_1794137096_b8d6208d8e77.jpg','["uploads/royal_1794137096_b8d6208d8e77.jpg"]',4.9,3);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma4','كاسيلا سفاري بارك والتفاعل مع الأسود','','مغامرة سفاري بين الحيوانات الإفريقية وتجربة المشي مع الأسود وجسور معلقة ومغامرات الكواد.','uploads/royal_1794137103_e8b6387e8e59.jpg','["uploads/royal_1794137103_e8b6387e8e59.jpg"]',4.8,4);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma5','جولة التسوق والمتاحف في بورت لويس','','زيارة العاصمة النابضة بالحياة والسوق الشعبي وكودان ووترفرونت ومتحف الطوابع النادرة.','uploads/royal_1794137115_c4d9605d3419.jpg','["uploads/royal_1794137115_c4d9605d3419.jpg"]',4.7,5);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma6','الغطس في بلو باي المحمية البحرية','','جولة بالقارب ذو القاع الزجاجي واستكشاف أندر الشعاب المرجانية والأسماك الاستوائية الملونة.','uploads/royal_1794137121_f0d1e6345d01.jpg','["uploads/royal_1794137121_f0d1e6345d01.jpg"]',4.9,6);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (1,'ma7','ركوب هليكوبتر فوق المحيط والشلال الغارق','','رحلة طيران استثنائية لمشاهدة وهم الشلال الغارق تحت الماء من الجو وقضاء وقت خيالي.','uploads/royal_1794137127_3932bc8d990e.jpg','["uploads/royal_1794137127_3932bc8d990e.jpg"]',5.0,7);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (1,'eco','اقتصادي',7200,9200,'Le Suffren Hotel & Marina','','','',1);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (1,'mid','متوسط',9800,12500,'Veranda Palmar Beach Hotel','','','',2);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (1,'lux','فاخر',14000,18500,'Constance Belle Mare Plage','','','',3);
INSERT INTO `custom_destinations` (`id`,`slug`,`name`,`region`,`cover_img`,`date_from`,`date_to`,`allow_flex`,`allow_other_dur`,`allow_other_passport`,`program_first_title`,`program_first_desc`,`program_last_title`,`program_last_desc`,`packages`,`suggested`,`is_active`,`sort_order`) VALUES (2,'bali','بالي','إندونيسيا','uploads/royal_1794138006_3c4f7c4cf70c.jpg','2026-12-15','2026-12-25',1,0,1,'الوصول','الاستقبال في المطار والنقل إلى الفندق.','العودة إلى الوطن','التوصيل من الفندق إلى المطار للعودة إلى الوطن.','[]','[]',1,2);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (2,4,3,1);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (2,5,4,2);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (2,3,2,3);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (2,'جواز سفر إسرائيلي','',1);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (2,'جواز سفر أردني + لاسيه باسيه','',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (2,'b1','Amnaya Resort Kuta','hotel',4,'كوتا','eco','["هدوء واستجمام وسط المدينة","سبا فاخر حائز على جوائز","مسبح استوائي جميل"]','["غرفة ديلوكس","غرفة سويت أمنيا"]','uploads/royal_1794138023_b2f33d1199fa.avif','["uploads/royal_1794138023_b2f33d1199fa.avif"]',1);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (2,'b2','Padma Resort Ubud','resort',5,'أوبود','mid','["مسبح لا متناهي يطل على الغابات","إطلالات جبلية ساحرة","حدائق خيزران ونشاطات يوجا"]','["غرفة بريمير مطلة على الغابة","جناح بادما الفاخر"]','uploads/royal_1794138037_01195898badf.jpg','["uploads/royal_1794138037_01195898badf.jpg"]',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (2,'b3','AYANA Resort Bali','resort',5,'جيمباران','lux','["روك بار الشهير على الجرف","12 مسبحاً شاطئياً","شاطئ كوبو الخاص"]','["غرفة منتجع فاخرة","فيلا خاصة مع مسبح"]','','[]',3);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (2,'h_1794155742808_4','مكان 1','villa',5,'الحي','lux','["منتلاممنتنم"]','["ظنااننا"]','uploads/royal_1794155740_d08cb7a29cb0.jpg','["uploads/royal_1794155740_d08cb7a29cb0.jpg"]',4);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (2,'ba1','مدرجات الأرز وتأرجح بالي سوينغ','','زيارة مدرجات تيجالالانج الخضراء وتجربة أرجوحة بالي الشهيرة فوق الغابات الاستوائية.','uploads/royal_1794138068_7a7f128efbc4.jpg','["uploads/royal_1794138068_7a7f128efbc4.jpg","uploads/royal_1794138068_5c6d99f95372.jpg"]',5.0,1);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (2,'ba2','جزيرة نوسا بينيدا وشاطئ كيلينغكينغ','','رحلة بالقارب السريع لزيارة صخرة التي-ريكس الشهيرة وبركة الملاك والسباحة في مياه كريستالية.','uploads/royal_1794138082_7d969356fd08.jpg','["uploads/royal_1794138082_7d969356fd08.jpg","uploads/royal_1794138082_fcd387a4b8ab.avif"]',5.0,2);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (2,'ba3','معبد أولواتو ورقصة الكيشاك وقت الغروب','','مشاهدة الغروب الأسطوري من جرف أولواتو الشاهق والاستمتاع برقصة النار البالينيزية التقليدية.','uploads/royal_1794158885_e98f860c2974.jpg','["uploads/royal_1794158885_e98f860c2974.jpg"]',4.9,3);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (2,'a_1794138178736_4','test','','','uploads/royal_1794138197_510202305d62.jpg','["uploads/royal_1794138197_510202305d62.jpg","uploads/royal_1794138197_165241a1b485.jpg","uploads/royal_1794138197_5524af0fbbf8.jpg"]',5.0,4);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (2,'eco','اقتصادي',6800,8800,'Amnaya Resort Kuta','','','',1);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (2,'mid','متوسط',9200,11800,'Padma Resort Ubud','','','',2);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (2,'lux','فاخر',13500,17900,'AYANA Resort Bali','','','',3);
INSERT INTO `custom_destinations` (`id`,`slug`,`name`,`region`,`cover_img`,`date_from`,`date_to`,`allow_flex`,`allow_other_dur`,`allow_other_passport`,`program_first_title`,`program_first_desc`,`program_last_title`,`program_last_desc`,`packages`,`suggested`,`is_active`,`sort_order`) VALUES (3,'zanzibar','زنجبار','تنزانيا','uploads/royal_1794138866_70b24faead3b.jpg','2026-12-12','2026-12-19',1,0,1,'الوصول','الاستقبال في المطار والنقل إلى الفندق.','العودة إلى الوطن','التوصيل من الفندق إلى المطار للعودة إلى الوطن.','[]','[]',1,3);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (3,6,5,1);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (3,5,4,2);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (3,'جواز سفر إسرائيلي','',1);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (3,'جواز سفر أردني + لاسيه باسيه','',2);
INSERT INTO `destination_variants` (`destination_id`,`variant_key`,`title`,`tag`,`label`,`img`,`bullets`,`sort_order`) VALUES (3,'only','زنجبار فقط','مرونة أكبر','','uploads/royal_1794158981_a60a5bc43fae.jpg','["طيران + فندق + نقل من وإلى المطار","اختر فعاليات زنجبار بنفسك يوماً بيوم","لا يوجد سفاري في هذه الباقة"]',1);
INSERT INTO `destination_variants` (`destination_id`,`variant_key`,`title`,`tag`,`label`,`img`,`bullets`,`sort_order`) VALUES (3,'safari','زنجبار + سفاري سيرنغيتي','مميزة','سفاري','uploads/royal_1794158973_5a4c954bcf19.jpg','["3 أيام سفاري في سيرنغيتي (أيام محددة)","باقي الأيام في زنجبار للاسترخاء","اختر فعاليات زنجبار في الأيام المتبقية","يشمل الطيران الداخلي والإقامة أثناء السفاري"]',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (3,'z1','Dhow Palace Hotel','hotel',4,'ستون تاون','eco','["قصر تراثي قديم","مسبح فناء داخلي","قريب من الأسواق التاريخية"]','["غرفة ديلوكس تراثية"]','','[]',1);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (3,'z2','Riu Jambo','resort',4,'نونغوي','mid','["شامل كلياً 24 ساعة","شاطئ فيروزي خيالي","أنشطة ترفيهية يومية"]','["غرفة قياسية مع إطلالة بحر","غرفة سوبيريور"]','','[]',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (3,'z3','The Mora Zanzibar','resort',5,'مويوني','lux','["فخامة فائقة وخدمة VIP","فلل خاصة على الشاطئ","مطاعم حائزة على جوائز"]','["جناح جونيور فاخر","فيلا شاطئية مع مسبح خاص"]','','[]',3);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (3,'za1','رحلة السفاري الزرقاء (Safari Blue)','','إبحار على القوارب التقليدية، سباحة في بحيرة المانغروف وغداء مأكولات بحرية على الجزيرة الرملية.','uploads/royal_1794158943_46409eb14614.jpg','["uploads/royal_1794158943_46409eb14614.jpg"]',5.0,1);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (3,'za2','ستون تاون وجزيرة السجن (Prison Island)','','زيارة المدينة الحجرية التاريخية ورؤية السلاحف العملاقة النادرة في جزيرة تشانغو.','uploads/royal_1794158950_a067156e8d2a.jpg','["uploads/royal_1794158950_a067156e8d2a.jpg"]',4.9,2);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (3,'za3','جزيرة منيمبا والدلافين (Mnemba Atoll)','','غطس وسط أروع الشعاب المرجانية في المحيط الهندي ومراقبة الدلافين البرية في البحر المفتوح.','uploads/royal_1794158937_af6e29991451.avif','["uploads/royal_1794158937_af6e29991451.avif"]',4.9,3);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (3,'za4','مطعم الصخرة الشهير (The Rock)','','تناول وجبة فريدة في المطعم الشهير الواقع فوق صخرة مرجانية وسط أمواج المحيط.','uploads/royal_1794158930_5643022b4543.jpg','["uploads/royal_1794158930_5643022b4543.jpg"]',4.8,4);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (3,'eco','اقتصادي',6500,8500,'Dhow Palace Hotel','','','',1);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (3,'mid','متوسط',9000,12000,'Riu Jambo','','','',2);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (3,'lux','فاخر',13500,17500,'The Mora Zanzibar','','','',3);
INSERT INTO `custom_destinations` (`id`,`slug`,`name`,`region`,`cover_img`,`date_from`,`date_to`,`allow_flex`,`allow_other_dur`,`allow_other_passport`,`program_first_title`,`program_first_desc`,`program_last_title`,`program_last_desc`,`packages`,`suggested`,`is_active`,`sort_order`) VALUES (46,'dest_1794160646888','الجيزة','مصر','uploads/royal_1794160572_384f612760e9.avif','2026-11-08','2026-11-26',1,0,1,'الوصول إلى الجيزة','الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.','العودة إلى الوطن','التوصيل من الفندق إلى المطار للعودة إلى الوطن.','{"tier_1794160768325":{"hotel":"h_1794161326927_1","hotels":["h_1794161326927_1","h_1794161508705_4"],"altHotel":"h_1794161508705_4","acts":["a_1794161768533_1","a_1794161792746_2"]},"tier_0":{"hotel":"h_1794161326927_1","hotels":["h_1794161326927_1","h_1794161508705_4"],"altHotel":"h_1794161508705_4","acts":["a_1794161768533_1","a_1794161792746_2"]},"tier_1794160781671":{"hotel":"h_1794161424805_2","hotels":["h_1794161424805_2"],"altHotel":"","acts":["a_1794161768533_1","a_1794161792746_2"]},"tier_1":{"hotel":"h_1794161424805_2","hotels":["h_1794161424805_2"],"altHotel":"","acts":["a_1794161768533_1","a_1794161792746_2"]},"tier_1794161179670":{"hotel":"h_1794161455249_3","hotels":["h_1794161455249_3"],"altHotel":"","acts":["a_1794161768533_1","a_1794161792746_2"]},"tier_2":{"hotel":"h_1794161455249_3","hotels":["h_1794161455249_3"],"altHotel":"","acts":["a_1794161768533_1","a_1794161792746_2"]}}','{"stays":[{"id":"h_1794161326927_1","type":"hotel","name":"المكان الأول","stars":3,"area":"الدقي","feats":["رخيص"],"rooms":["غرفة دوبلكس","غرف فردية"],"img":"uploads/royal_1794161322_46d3f5497a25.jpg"},{"id":"h_1794161508705_4","type":"hotel","name":"مكان 4","stars":5,"area":"الدقي","feats":["يسنا ننيس"],"rooms":["غرفة"],"img":"uploads/royal_1794161507_cc67a9c2479f.avif"},{"id":"h_1794161424805_2","type":"villa","name":"مكان 2","stars":5,"area":"الجيزة الجديدة","feats":["سيربنلانايسرنرس"],"rooms":["غرفة مميزة"],"img":"uploads/royal_1794161422_e2132bde0064.jpg"},{"id":"h_1794161455249_3","type":"chalet","name":"مكان 3","stars":4,"area":"بورت لويس","feats":["يببر"],"rooms":["بتنيسبتن"],"img":"uploads/royal_1794161451_b41a3a48910d.jpg"}],"trips":["a_1794161768533_1","a_1794161792746_2"],"rest":{"t":"يوم راحة","s":"يوم حر للاسترخاء على الشاطئ أو في مكان الإقامة."}}',1,4);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (46,3,2,1);
INSERT INTO `destination_durations` (`destination_id`,`days`,`nights`,`sort_order`) VALUES (46,4,3,2);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (46,'مصري','',1);
INSERT INTO `destination_passports` (`destination_id`,`name`,`flag`,`sort_order`) VALUES (46,'فلسطيني','',2);
INSERT INTO `destination_variants` (`destination_id`,`variant_key`,`title`,`tag`,`label`,`img`,`bullets`,`sort_order`) VALUES (46,'v_1794160991718','القاهرة + الجيزة','مميزة','اهرامات','uploads/royal_1794160988_cd0152e07fcc.jpg','["بلالبلابلابلا","يسبلانتسرتنيسر"]',1);
INSERT INTO `destination_variants` (`destination_id`,`variant_key`,`title`,`tag`,`label`,`img`,`bullets`,`sort_order`) VALUES (46,'v_1794161031740','الجيزة فقط','باقة عادية','','uploads/royal_1794161030_735ce3f6f805.jpg','["يسن يسىنى سين"]',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (46,'h_1794161326927_1','المكان الأول','hotel',3,'الدقي','tier_1794160768325','["رخيص"]','["غرفة دوبلكس","غرف فردية"]','uploads/royal_1794161322_46d3f5497a25.jpg','["uploads/royal_1794161322_46d3f5497a25.jpg","uploads/royal_1794161322_b6feb7ba205b.jpg","uploads/royal_1794161322_db04f140ea7f.jpg","uploads/royal_1794161323_b179e788aa27.jpg"]',1);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (46,'h_1794161424805_2','مكان 2','villa',5,'الجيزة الجديدة','tier_1794160781671','["سيربنلانايسرنرس"]','["غرفة مميزة"]','uploads/royal_1794161422_e2132bde0064.jpg','["uploads/royal_1794161422_e2132bde0064.jpg"]',2);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (46,'h_1794161455249_3','مكان 3','chalet',4,'بورت لويس','tier_1794161179670','["يببر"]','["بتنيسبتن"]','uploads/royal_1794161451_b41a3a48910d.jpg','["uploads/royal_1794161451_b41a3a48910d.jpg"]',3);
INSERT INTO `destination_accommodations` (`destination_id`,`hotel_key`,`name`,`type`,`stars`,`area`,`tier_key`,`features`,`rooms`,`img`,`images`,`sort_order`) VALUES (46,'h_1794161508705_4','مكان 4','hotel',5,'الدقي','tier_1794160768325','["يسنا ننيس"]','["غرفة"]','uploads/royal_1794161507_cc67a9c2479f.avif','["uploads/royal_1794161507_cc67a9c2479f.avif","uploads/royal_1794161507_0e45bb2aa75b.avif"]',4);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (46,'a_1794161768533_1','الرحلة الأولى','','سا ؤلانؤسىوسؤ','uploads/royal_1794161766_144d19046f05.avif','["uploads/royal_1794161766_144d19046f05.avif","uploads/royal_1794161766_30797591ef53.avif"]',5.0,1);
INSERT INTO `destination_activities` (`destination_id`,`act_key`,`name`,`duration`,`description`,`img`,`images`,`rating`,`sort_order`) VALUES (46,'a_1794161792746_2','الر حلة التاتية','','يتيسس','uploads/royal_1794161792_d8f2deedf3f5.avif','["uploads/royal_1794161792_d8f2deedf3f5.avif"]',5.0,2);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (46,'tier_1794160768325','اقتصادي',100,200,'المكان الأول','مكان 4','h_1794161326927_1','h_1794161508705_4',1);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (46,'tier_1794160781671','فاخر',500,900,'مكان 2','','h_1794161424805_2','',2);
INSERT INTO `destination_tiers` (`destination_id`,`tier_key`,`name`,`min_price`,`max_price`,`hotel_name`,`alt_hotel_name`,`hotel_id`,`alt_hotel_id`,`sort_order`) VALUES (46,'tier_1794161179670','متوسط',600,800,'مكان 3','','h_1794161455249_3','',3);
INSERT INTO `packages_offers` (`offer_key`,`dest_name`,`region`,`date_from`,`date_to`,`days`,`nights`,`hotel_name`,`stars`,`room_type`,`price`,`currency`,`price_sub`,`flight_type`,`airline`,`cover_img`,`flight_details`,`hotel_images`,`services_list`,`cancel_terms`,`is_published`,`sort_order`) VALUES ('batumi','باتومي، جورجيا','','2026-12-02','2026-12-07',6,5,'Euphoria Hotel',5,'غرفة ستاندر',2850,'₪','للفرد الواحد بالغرفة الزوجية','مباشر','الخطوط الجورجية','uploads/royal_1794136575_64b037bb01a0.jpg','{"directDeptFrom":"TLV","directDeptTo":"BUS","directDeptDate":"2 ديسمبر","directDeptTime":"10:30","directDeptDuration":"ساعتان و 20 دقيقة","directRetFrom":"BUS","directRetTo":"TLV","directRetDate":"7 ديسمبر","directRetTime":"16:45","directRetDuration":"ساعتان و 20 دقيقة","directFlightDuration":"ساعتان و 20 دقيقة","baggage":"20","handBaggage":"7","transfer":"ذهاب وإياب","transitTotalLayover":"","transitTotalFlight":"","transitLeg1From":"TLV","transitLeg1To":"ADD","transitLeg1Date":"","transitLeg1Time":"","transitLeg1Duration":"","transitLeg2From":"ADD","transitLeg2To":"","transitLeg2Date":"","transitLeg2Time":"","transitLeg2Duration":"","transitLeg3From":"","transitLeg3To":"ADD","transitLeg3Date":"","transitLeg3Time":"","transitLeg3Duration":"","transitLeg4From":"ADD","transitLeg4To":"TLV","transitLeg4Date":"","transitLeg4Time":"","transitLeg4Duration":""}','["uploads/royal_1794136596_2b08e9bbb36d.avif","uploads/royal_1794136596_4246cb92ed64.avif","uploads/royal_1794136596_242e7176018e.avif","uploads/royal_1794136596_ca404e937580.avif","uploads/royal_1794136596_6298c2168262.avif"]','["فطور يومي مشمول","تنقلات خاصة من وإلى المطار","تأمين سفر متكامل","مرشد سياحي باللغة العربية"]','[]',1,1);
INSERT INTO `packages_offers` (`offer_key`,`dest_name`,`region`,`date_from`,`date_to`,`days`,`nights`,`hotel_name`,`stars`,`room_type`,`price`,`currency`,`price_sub`,`flight_type`,`airline`,`cover_img`,`flight_details`,`hotel_images`,`services_list`,`cancel_terms`,`is_published`,`sort_order`) VALUES ('mauritius','موريشيوس','','2026-12-12','2026-12-19',8,7,'Veranda Palmar Beach Hotel',4,'غرفة كومفورت',8900,'₪','شامل الإيواء بالفندق والضريبة','ترانزيت','طيران الإمارات','uploads/royal_1794136740_8ffa7d04f216.jpg','{"directDeptFrom":"TLV","directDeptTo":"","directDeptDate":"","directDeptTime":"","directDeptDuration":"","directRetFrom":"","directRetTo":"TLV","directRetDate":"","directRetTime":"","directRetDuration":"","directFlightDuration":"","baggage":"23","handBaggage":"7","transfer":"ذهاب وإياب","transitTotalLayover":"ساعتان و 30 دقيقة","transitTotalFlight":"9 ساعات","transitLeg1From":"TLV","transitLeg1To":"DXB","transitLeg1Date":"12 ديسمبر","transitLeg1Time":"18:00","transitLeg1Duration":"3 ساعات","transitLeg2From":"DXB","transitLeg2To":"MRU","transitLeg2Date":"12 ديسمبر","transitLeg2Time":"02:30","transitLeg2Duration":"6 ساعات","transitLeg3From":"MRU","transitLeg3To":"DXB","transitLeg3Date":"19 ديسمبر","transitLeg3Time":"11:00","transitLeg3Duration":"6 ساعات","transitLeg4From":"DXB","transitLeg4To":"TLV","transitLeg4Date":"19 ديسمبر","transitLeg4Time":"20:15","transitLeg4Duration":"3 ساعات"}','["uploads/royal_1794136753_4ced81298b22.avif","uploads/royal_1794136753_d2fec8870d0b.avif"]','["إقامة شاملة كلياً All Inclusive","رياضات مائية شاطئية مجانية","استقبال وتوديع VIP"]','[]',1,2);
INSERT INTO `packages_offers` (`offer_key`,`dest_name`,`region`,`date_from`,`date_to`,`days`,`nights`,`hotel_name`,`stars`,`room_type`,`price`,`currency`,`price_sub`,`flight_type`,`airline`,`cover_img`,`flight_details`,`hotel_images`,`services_list`,`cancel_terms`,`is_published`,`sort_order`) VALUES ('zanzibar','زنجبار','','2026-12-15','2026-12-22',8,7,'Riu Jambo Resort',4,'غرفة مطلة على المحيط',7800,'₪','شامل كلياً وجبات ومشروبات 24 ساعة','ترانزيت','الخطوط الإثيوبية','uploads/royal_1794136784_74d1a48d8cf0.jpg','{"directDeptFrom":"TLV","directDeptTo":"","directDeptDate":"","directDeptTime":"","directDeptDuration":"","directRetFrom":"","directRetTo":"TLV","directRetDate":"","directRetTime":"","directRetDuration":"","directFlightDuration":"","baggage":"23","handBaggage":"7","transfer":"ذهاب وإياب","transitTotalLayover":"ساعتان","transitTotalFlight":"6 ساعات و 40 دقيقة","transitLeg1From":"TLV","transitLeg1To":"ADD","transitLeg1Date":"15 ديسمبر","transitLeg1Time":"00:55","transitLeg1Duration":"4 ساعات","transitLeg2From":"ADD","transitLeg2To":"ZNZ","transitLeg2Date":"15 ديسمبر","transitLeg2Time":"08:50","transitLeg2Duration":"ساعتان و 40 دقيقة","transitLeg3From":"ZNZ","transitLeg3To":"ADD","transitLeg3Date":"22 ديسمبر","transitLeg3Time":"17:00","transitLeg3Duration":"ساعتان و 40 دقيقة","transitLeg4From":"ADD","transitLeg4To":"TLV","transitLeg4Date":"22 ديسمبر","transitLeg4Time":"23:30","transitLeg4Duration":"4 ساعات"}','["uploads/royal_1794136792_77465f031309.jpg","uploads/royal_1794136792_125ae8c6e2be.jpg","uploads/royal_1794136792_41546d0cddc5.jpg"]','["وجبات ومشروبات مفتوحة 24 ساعة","شاطئ فيروزي خاص","أنشطة ترفيهية يومية"]','[]',1,3);
INSERT INTO `packages_offers` (`offer_key`,`dest_name`,`region`,`date_from`,`date_to`,`days`,`nights`,`hotel_name`,`stars`,`room_type`,`price`,`currency`,`price_sub`,`flight_type`,`airline`,`cover_img`,`flight_details`,`hotel_images`,`services_list`,`cancel_terms`,`is_published`,`sort_order`) VALUES ('pkg_1794137637301','إسطنبول - تركيا','','2026-12-12','2026-12-18',6,5,'فندق طرابزون في تركيا',4,'غرف مزدوجة مطلة على البحر',5000,'₪','شامل كل سيء','مباشر','تركيا للطيران','uploads/royal_1794137345_e120abe4a36c.jpg','{"directDeptFrom":"TLV","directDeptTo":"BUS","directDeptDate":"12 ديسمبر","directDeptTime":"6:00 - 9:00","directDeptDuration":"ثلاث ساعات","directRetFrom":"BUS","directRetTo":"TLV","directRetDate":"18 ديسمبر","directRetTime":"4:30 - 7:30","directRetDuration":"ثلاث ساعات","directFlightDuration":"ثلاث ساعات","baggage":"23","handBaggage":"7","transfer":"ذهاب وإياب","transitTotalLayover":"","transitTotalFlight":"","transitLeg1From":"TLV","transitLeg1To":"ADD","transitLeg1Date":"","transitLeg1Time":"","transitLeg1Duration":"","transitLeg2From":"ADD","transitLeg2To":"","transitLeg2Date":"","transitLeg2Time":"","transitLeg2Duration":"","transitLeg3From":"","transitLeg3To":"ADD","transitLeg3Date":"","transitLeg3Time":"","transitLeg3Duration":"","transitLeg4From":"ADD","transitLeg4To":"TLV","transitLeg4Date":"","transitLeg4Time":"","transitLeg4Duration":""}','["uploads/royal_1794137453_79ad86b42459.avif"]','["الوجبات: إفطار وعشاء شاملان","الوجبات: جميع الوجبات مشمولة All-Inclusive","فطور بوفيه فاخر يومياً","رحلة سياحة مع الدلافين هدية","test teest test","إلغاء مجاني بالكامل حتى 14 يوماً قبل موعد السفر","إمكانية تغيير موعد الرحلة لمرة واحدة مجاناً بالتنسيق المسبق"]','["إلغاء مجاني بالكامل حتى 14 يوماً قبل موعد السفر","إمكانية تغيير موعد الرحلة لمرة واحدة مجاناً بالتنسيق المسبق"]',1,4);
INSERT INTO `booking_requests` (`id`,`request_code`,`type`,`destination_name`,`date_from`,`date_to`,`days_count`,`nights_count`,`adults`,`kids`,`kid_ages`,`passport_type`,`is_flexible`,`budget_tier`,`stay_type`,`accommodations`,`daily_plan`,`customer_name`,`customer_phone`,`customer_code`,`customer_notes`,`status`,`admin_notes`,`created_at`,`updated_at`) VALUES (8,'RY-PKG-5697','package','موريشيوس','2026-12-12','2026-12-19',8,7,5,0,'[]','جواز سفر أردني + لاسيه باسيه',0,'₪7,200 – ₪9,200 للفرد','single','[{"name":"Veranda Palmar Beach Hotel","nights":"7","room":"غرفة كومفورت","stars":4}]','[{"day":1,"title":"الوصول والاستقبال في موريشيوس","subtitle":"الاستقبال في المطار والنقل إلى مكان الإقامة بسيارة خاصة","type":"arrival"},{"day":2,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":3,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":4,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":5,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":6,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":7,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":8,"title":"العودة إلى الوطن","subtitle":"التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن","type":"departure"}]','احمد','+97211111111111','+972','حجز عرض موريشيوس (Veranda Palmar Beach Hotel) - ملاحظات: لا يوجد','new','','2026-11-12 17:42:05','2026-11-12 17:42:05');
INSERT INTO `booking_requests` (`id`,`request_code`,`type`,`destination_name`,`date_from`,`date_to`,`days_count`,`nights_count`,`adults`,`kids`,`kid_ages`,`passport_type`,`is_flexible`,`budget_tier`,`stay_type`,`accommodations`,`daily_plan`,`customer_name`,`customer_phone`,`customer_code`,`customer_notes`,`status`,`admin_notes`,`created_at`,`updated_at`) VALUES (7,'RY-4467','custom','بالي','2026-12-15','2026-12-19',5,4,2,0,'[]','جواز سفر أردني + لاسيه باسيه',0,'₪13,500 – ₪17,900 للفرد','combo','[{"id":"h_1794155742808_4","name":"مكان 1","stars":5,"type":"villa","area":"الحي","nights":1,"room":"ظنااننا"},{"id":"b3","name":"AYANA Resort Bali","stars":5,"type":"resort","area":"جيمباران","nights":3,"room":"غرفة منتجع فاخرة"}]','[{"day":1,"title":"الوصول والاستقبال في بالي","subtitle":"الاستقبال في المطار والنقل إلى مكان الإقامة بسيارة خاصة","type":"arrival"},{"day":2,"title":"مدرجات الأرز وتأرجح بالي سوينغ","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":3,"title":"جزيرة نوسا بينيدا وشاطئ كيلينغكينغ","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":4,"title":"معبد أولواتو ورقصة الكيشاك وقت الغروب","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":5,"title":"العودة إلى الوطن","subtitle":"التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن","type":"departure"}]','رحيم','+972 1221212131','+972','','new','','2026-11-12 17:36:50','2026-11-12 17:36:50');
INSERT INTO `booking_requests` (`id`,`request_code`,`type`,`destination_name`,`date_from`,`date_to`,`days_count`,`nights_count`,`adults`,`kids`,`kid_ages`,`passport_type`,`is_flexible`,`budget_tier`,`stay_type`,`accommodations`,`daily_plan`,`customer_name`,`customer_phone`,`customer_code`,`customer_notes`,`status`,`admin_notes`,`created_at`,`updated_at`) VALUES (6,'RY-3099','custom','موريشيوس','2026-12-12','2026-12-19',8,7,2,1,'["12"]','مصري',0,'₪9,800 – ₪12,500 للفرد','single','[{"id":"m2","name":"Veranda Palmar Beach Hotel","stars":4,"type":"resort","area":"بيل مار","nights":7,"room":"غرفة كومفورت"}]','[{"day":1,"title":"الوصول والاستقبال في موريشيوس","subtitle":"الاستقبال في المطار والنقل إلى مكان الإقامة بسيارة خاصة","type":"arrival"},{"day":2,"title":"رحلة الكروز وجزيرة إيل أو سيرف","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":3,"title":"السباحة مع الدلافين والحيتان","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":4,"title":"شلال شاماريل والأرض ذات السبع ألوان","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":5,"title":"كاسيلا سفاري بارك والتفاعل مع الأسود","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":6,"title":"جولة التسوق والمتاحف في بورت لويس","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":7,"title":"الغطس في بلو باي المحمية البحرية","subtitle":"رحلة وفعالية سياحية مجدولة","type":"activity"},{"day":8,"title":"العودة إلى الوطن","subtitle":"التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن","type":"departure"}]','رحيم','+972 1221212131','+972','','new','','2026-11-12 17:35:39','2026-11-12 17:35:39');
INSERT INTO `booking_requests` (`id`,`request_code`,`type`,`destination_name`,`date_from`,`date_to`,`days_count`,`nights_count`,`adults`,`kids`,`kid_ages`,`passport_type`,`is_flexible`,`budget_tier`,`stay_type`,`accommodations`,`daily_plan`,`customer_name`,`customer_phone`,`customer_code`,`customer_notes`,`status`,`admin_notes`,`created_at`,`updated_at`) VALUES (5,'RY-8080','inquiry','رحلة مخصصة',NULL,NULL,6,5,2,0,'[]','جواز سفر أردني + لاسيه باسيه',0,'اقتصادي','single','[]','[{"day":1,"title":"الوصول والاستقبال في رحلة مخصصة","subtitle":"الاستقبال في المطار والنقل إلى مكان الإقامة بسيارة خاصة","type":"arrival"},{"day":2,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":3,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":4,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":5,"title":"يوم حر للاسترخاء والاستجمام","subtitle":"استكشاف حر أو استجمام في مرافق الإقامة","type":"free"},{"day":6,"title":"العودة إلى الوطن","subtitle":"التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن","type":"departure"}]','some one','1032304640','+972','gh d,[]','new','','2026-11-12 04:24:47','2026-11-12 04:24:47');

CREATE TABLE IF NOT EXISTS `faq_general` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `question` TEXT NOT NULL,
  `answer` TEXT NOT NULL,
  `sort_order` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS `faq_destinations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(60) NOT NULL UNIQUE,
  `name_ar` VARCHAR(120) NOT NULL,
  `name_en` VARCHAR(120) DEFAULT '',
  `region` VARCHAR(255) DEFAULT '',
  `tagline` VARCHAR(255) DEFAULT '',
  `hero_desc` TEXT NULL,
  `image` TEXT NULL,
  `country_code` VARCHAR(60) DEFAULT '',
  `custom_flag` VARCHAR(255) DEFAULT '',
  `questions` JSON NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
INSERT INTO `faq_general` (`question`,`answer`,`sort_order`) VALUES ('كيف تبدأون بتصميم رحلتي الخاصة؟','نبدأ بالاستماع بعناية لرغباتك وتفضيلاتك (الوجهة المفضلة، مدة الإقامة، عدد المسافرين، نمط السفر، والميزانية)، ثم يتولى مستشار السفر الخاص بك رسم برنامج متكامل ومفصل بدقة متناهية يشمل حجوزات الطيران، الفنادق والمنتجعات الفاخرة، استقبال المطار VIP، والسيارات الخاصة مع مرشدين سياحيين محترفين.',1);
INSERT INTO `faq_general` (`question`,`answer`,`sort_order`) VALUES ('هل يمكن تعديل البرامج والباقات الجاهزة؟','بكل تأكيد، جميع برامجنا قابلة للتخصيص بنسبة 100%. يمكنك زيادة أو تقليل عدد الأيام، ترقية نوع الغرف والأجنحة الفندقية، إضافة أنشطة وجولات حصرية، أو تعديل مسار التنقلات بما يناسب جدولكم الخاص تماماً.',2);
INSERT INTO `faq_general` (`question`,`answer`,`sort_order`) VALUES ('ما الخدمات التي تشملها رويال للسياحة والسفر؟','نقدم منظومة سفر متكاملة تشمل: تذاكر الطيران على جميع الدرجات العالمية، حجوزات الفنادق والفلل الخاصة، الاستقبال والتوديع VIP في المطارات، توفير سيارات فارهة بسائقين خاصين يتحدثون العربية أو الإنجليزية، تنظيم رحلات اليخوت والجولات الخاصة، وإصدار وثائق التأمين السياحي المعتمدة.',3);
INSERT INTO `faq_general` (`question`,`answer`,`sort_order`) VALUES ('هل تساعدون في متطلبات التأشيرة؟','نعم، يقدم فريقنا استشارات وإرشادات شاملة حول متطلبات تأشيرات الدخول لمختلف الوجهات العالمية، وتجهيز كافة المستندات الداعمة (حجوزات طيران وفنادق مؤكدة وتأمين سفر معتمد)، وحجز مواعيد السفارات والمراكز الرسمية لضمان سرعة إنجاز المعاملات.',4);
INSERT INTO `faq_destinations` (`slug`,`name_ar`,`name_en`,`region`,`tagline`,`hero_desc`,`image`,`country_code`,`custom_flag`,`questions`) VALUES ('bali','بالي','Bali','معابد وشواطئ وحقول أرز','معابد وشواطئ وحقول أرز','أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى بالي','','indonesia','','[{"q":"ما هي إجراءات الدخول إلى بالي؟","a":"يتطلب الدخول جواز سفر ساري المفعول لمدة لا تقل عن 6 أشهر من تاريخ السفر، وتعبئة الإقرار الجمركي الإلكتروني الإندونيسي (e-CD) عبر الإنترنت قبل الوصول بـ 3 أيام، مع سداد ضريبة السياحة في بالي (حوالي 150,000 روبية) عبر البوابة الرسمية Love Bali."},{"q":"هل يوجد طيران مباشر إلى بالي؟","a":"تتوفر رحلات موسمية مباشرة من بعض مطارات الخليج، بالإضافة إلى رحلات ترانزيت منتظمة ويومية ممتازة ومريحة جداً عبر الخطوط القطرية، طيران الإمارات، أو الخطوط السنغافورية بتوقف قصير وخدمات فاخرة."},{"q":"هل أحتاج إلى تأشيرة؟","a":"يحصل مواطنو دول مجلس التعاون الخليجي والعديد من الدول العربية على تأشيرة سياحية فورية عند الوصول (Visa on Arrival - VoA) في المطار لمدة 30 يوماً قابلة للتمديد، أو التقديم المسبق عبر البوابة الإلكترونية الرسمية (e-VoA)."},{"q":"ما أفضل وقت لزيارة بالي؟","a":"الفترة من أبريل إلى أكتوبر تُعتبر الموسم الجاف والمثالي، حيث تتميز بأجواء مشمسة وممتعة ورطوبة معتدلة، وهي الأنسب للاستمتاع بالشواطئ والأنشطة والمنتجعات الفاخرة وحقول الأرز الخضراء."},{"q":"ما الفنادق التي توفرها رويال للسياحة والسفر في بالي؟","a":"نوفر اختيارات حصرية من أرقى المنتجعات العالمية والفلل الخاصة الفاخرة (5 نجوم) المجهزة بمسابح خاصة في أشهر مناطق بالي: أوبود (وسط الطبيعة والغابات)، وسيمينياك، ونوسا دوا، وأولواتو مع إطلالات المحيط البانورامية."},{"q":"هل النقل من المطار مشمول؟","a":"نعم، تتضمن جميع باقات رويال للسياحة والسفر استقبالاً VIP خاصاً في مطار نجوراه راي بسيارة حديثة فاخرة وسائق خاص يتولى نقلك مباشرة إلى مقر إقامتك بأعلى معايير الراحة والخصوصية."},{"q":"هل يمكن إضافة برنامج رحلات إلى الباقة؟","a":"بكل تأكيد، نصمم لك برنامج رحلات يومي مخصص يشمل معبد تانا لوت، مزارع أرز تيجالالانج، شلالات تيجينونجان، تجربة الأرجوحة الشهيرة (Bali Swing)، والرياضات المائية في نوسا دوا."},{"q":"ما العملة المستخدمة في بالي؟","a":"الروبية الإندونيسية (IDR). وتُقبل بطاقات الائتمان الدولية (Visa و Mastercard) في غالبية الفنادق والمطاعم الكبرى، وننصح بحمل مبالغ نقدية للمشتريات من الأسواق الشعبية."},{"q":"هل السعر يشمل جميع الوجبات؟","a":"تشمل الباقات الأساسية بوفيه إفطار يومي فاخر في الفندق. كما يمكننا ترقية الحجز ليشمل نصف إقامة أو إقامة كاملة، وترتيب تجارب عشاء رومانسية خاصة على شاطئ البحر أو وسط الطبيعة."}]');
INSERT INTO `faq_destinations` (`slug`,`name_ar`,`name_en`,`region`,`tagline`,`hero_desc`,`image`,`country_code`,`custom_flag`,`questions`) VALUES ('thailand','تايلند','Thailand','جزر استوائية ومدن نابضة','جزر استوائية ومدن نابضة','أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى تايلند','','thailand','','[]');
INSERT INTO `faq_destinations` (`slug`,`name_ar`,`name_en`,`region`,`tagline`,`hero_desc`,`image`,`country_code`,`custom_flag`,`questions`) VALUES ('mauritius','موريشيوس','Mauritius','بحيرات فيروزية وهدوء راقٍ','بحيرات فيروزية وهدوء راقٍ','أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى موريشيوس','','mauritius','','[{"q":"هل يحتاج مواطنو الخليج والدول العربية إلى تأشيرة لموريشيوس؟","a":"يُعفى مواطنو دول الخليج والعديد من الدول العربية من تأشيرة الدخول المسبقة، ويُمنحون ختماً سياحياً مجانياً فورياً في المطار لمدة تصل إلى 90 يوماً."},{"q":"ما أفضل شهور السنة لزيارة موريشيوس؟","a":"من مايو إلى ديسمبر تكون الأجواء معتدلة ولطيفة جداً، مع نسيم بحري عليل ومعدلات رطوبة منخفضة، وتعتبر وجهة استجمام راقية على مدار العام."},{"q":"ما هي أبرز الأنشطة والتجارب السياحية في موريشيوس؟","a":"السباحة مع الدلافين في خليج تامارين، رحلات اليخوت الخاصة إلى جزيرة إيل أو سيرف، زيارة أرض السبعة ألوان وشلالات تشاماريل، وجولات طائرات الهليكوبتر لمشاهدة الشلال الغارق تحت الماء."},{"q":"ما الذي يميز باقات شهر العسل والعائلات مع رويال في موريشيوس؟","a":"نوفر مزايا ملكية حصرية تشمل ترقيات مجانية للغرف والفلل الشاطئية، جلسات مساج وسبا للأزواج، عشاء رومانسي خاص على الشاطئ، وسيارات مرسيدس خاصة للتنقلات."}]');
INSERT INTO `faq_destinations` (`slug`,`name_ar`,`name_en`,`region`,`tagline`,`hero_desc`,`image`,`country_code`,`custom_flag`,`questions`) VALUES ('zanzibar','زنجبار','Zanzibar','ستون تاون وشواطئ البهارات','ستون تاون وشواطئ البهارات','أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى زنجبار','','tanzania','','[]');
INSERT INTO `faq_destinations` (`slug`,`name_ar`,`name_en`,`region`,`tagline`,`hero_desc`,`image`,`country_code`,`custom_flag`,`questions`) VALUES ('azerbaijan','أذربيجان','Azerbaijan','باكو الحديثة وجبال القوقاز','باكو الحديثة وجبال القوقاز','أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى أذربيجان','','azerbaijan','','[]');

SET FOREIGN_KEY_CHECKS = 1;
