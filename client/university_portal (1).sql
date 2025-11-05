-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 05, 2025 at 06:46 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `university_portal`
--

-- --------------------------------------------------------

--
-- Stand-in structure for view `master_summary`
-- (See below for the actual view)
--
CREATE TABLE `master_summary` (
`university` varchar(50)
,`center_code` varchar(100)
,`session` varchar(50)
,`total_students` bigint(21)
,`total_payments` bigint(21)
,`total_amount` decimal(32,2)
,`company_sharing` double
,`university_sharing` double
);

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `university` varchar(100) NOT NULL,
  `center_code` varchar(100) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_mode` varchar(100) DEFAULT NULL,
  `transaction_date` date DEFAULT NULL,
  `ref_id` varchar(255) NOT NULL,
  `session` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `university`, `center_code`, `amount`, `payment_mode`, `transaction_date`, `ref_id`, `session`, `created_at`) VALUES
(1, 'JECRC', '211', 5000.00, 'CASH', '1970-01-01', '79878989789', 'JULY 2022', '2025-11-05 17:33:05'),
(2, 'JECRC', '212', 5000.00, 'ONLINE', '1970-01-01', '79878989790', 'JULY 2022', '2025-11-05 17:33:05'),
(3, 'JECRC', '2213', 5000.00, 'CASH', '1970-01-01', '74239878989791', 'JULY 2022', '2025-11-05 17:33:05'),
(4, 'JECRC', '22455', 5000.00, 'ONLINE', '1970-01-01', '740008989792', 'JULY 2022', '2025-11-05 17:33:05'),
(5, 'JECRC', '7857', 5000.00, 'CASH', '1970-01-01', '7879987897878', 'JULY 2022', '2025-11-05 17:33:05'),
(6, 'JECRC', '87578', 5000.00, 'ONLINE', '1970-01-01', '887965798', 'JULY 2022', '2025-11-05 17:33:05'),
(7, 'JECRC', '785', 5000.00, 'CASH', '1970-01-01', '15645451132', 'JULY 2022', '2025-11-05 17:33:05'),
(8, 'JECRC', '5785785', 4456454.00, 'ONLINE', '1970-01-01', '455464654556', 'JULY 2022', '2025-11-05 17:33:05'),
(9, 'JECRC', '555465', 4664.00, '6', '1970-01-01', '644564', 'JULY 2022', '2025-11-05 17:33:05'),
(10, 'JECRC', '4646', 446445.00, 'ewfwe', '1970-01-01', '46464454', 'JULY 2022', '2025-11-05 17:33:05'),
(11, 'JECRC', '46445', 4654.00, 'efwfwefw', '1970-01-01', '5546', 'JULY 2022', '2025-11-05 17:33:05'),
(12, 'JECRC', '86456566', 64456.00, 'efwefw', '1970-01-01', '44564', 'JULY 2022', '2025-11-05 17:33:05'),
(13, 'JECRC', '789887', 97789.00, 'khyttrtyft', '1970-01-01', '4877', 'JULY 2022', '2025-11-05 17:33:05'),
(14, 'JECRC', '894645', 67861567.00, 'jweuweif', '1970-01-01', '8764616', 'JULY 2022', '2025-11-05 17:33:05'),
(15, 'JECRC', '1266366', 99999999.99, 'efwfwefw', '1970-01-01', '4645645', 'JULY 2022', '2025-11-05 17:33:05'),
(16, 'JECRC', '1638087', 99999999.99, 'efwefw', '1970-01-01', '64654456', 'JULY 2022', '2025-11-05 17:33:05'),
(17, 'JECRC', '2009808', 99999999.99, 'khyttrtyft', '1970-01-01', '6546454786778', 'JULY 2022', '2025-11-05 17:33:05');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` int(11) NOT NULL,
  `name` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `session` varchar(50) DEFAULT NULL,
  `university` varchar(50) DEFAULT NULL,
  `center_code` varchar(100) DEFAULT NULL,
  `sid` varchar(100) DEFAULT NULL,
  `student_name` varchar(255) DEFAULT NULL,
  `course` varchar(100) DEFAULT NULL,
  `semester` varchar(50) DEFAULT NULL,
  `company_sharing` varchar(100) DEFAULT NULL,
  `university_sharing` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `session`, `university`, `center_code`, `sid`, `student_name`, `course`, `semester`, `company_sharing`, `university_sharing`, `created_at`) VALUES
(1, 'JAN 2024', 'JECRC', 'C001', NULL, 'John Doe', 'BTech', '1st', '5000', '3000', '2025-10-16 17:34:31'),
(2, 'JAN 2024', 'JECRC', 'C002', NULL, 'Jane Smith', 'BBA', '2nd', '4000', '2500', '2025-10-16 17:34:31'),
(3, 'JAN 2024', 'JECRC', '3', NULL, '5654d', '4658', 'wefwef', NULL, '2', '2025-10-16 17:34:31'),
(4, 'JAN 2024', 'JECRC', '4', NULL, '5465', '4659', 'fwef', 'wevwr', '4', '2025-10-16 17:34:31'),
(5, 'JAN 2024', 'JECRC', '5', NULL, '65767', '4660', 'fw', 'wevwr', '1', '2025-10-16 17:34:31'),
(6, 'JAN 2024', 'JECRC', '6', NULL, '126069', '4661', 'wefwefw', 'wevwr', '5', '2025-10-16 17:34:31'),
(7, 'JAN 2024', 'JECRC', '7', NULL, '78789798', '454466', 'efwfwefo', 'wefwiefw', '8', '2025-10-16 17:34:31'),
(8, 'JAN 2024', 'JECRC', '8', NULL, '57876768', '57867', 'HTYJTJTY', 'YTJTYT', '9', '2025-10-16 17:34:31'),
(9, 'JULY 2022', 'SGVU', 'C001', 'SID001', 'John Doe', 'BTech', '1st', '5000', '3000', '2025-10-27 08:47:29'),
(10, 'JULY 2022', 'SGVU', 'C002', 'SID002', 'Jane Smith', 'BBA', '2nd', '4000', '2500', '2025-10-27 08:47:29'),
(11, 'JULY 2022', 'SGVU', '3', 'dwqdq', '5654d', '4658', 'wefwef', '0', '2', '2025-10-27 08:47:29'),
(12, 'JULY 2022', 'SGVU', '4', 'wefewf', '5465', '4659', 'fwef', 'wevwr', '4', '2025-10-27 08:47:29'),
(15, 'JULY 2022', 'SGVU', '7', 'wfwfwe', '78789798', '454466', 'efwfwefo', 'wefwiefw', '8', '2025-10-27 08:47:29'),
(16, 'JULY 2022', 'SGVU', '8', 'FWFWEF', '57876768', '57867', 'fw', 'wevwr', '11.6666666666667', '2025-10-27 08:47:29'),
(17, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(18, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(19, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(20, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(21, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(22, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(23, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(24, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(25, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(26, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(27, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(28, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(29, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(30, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:55:59'),
(31, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(32, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(33, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(34, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(35, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(36, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(37, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(38, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(39, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(40, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(41, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(42, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(43, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(44, 'JAN 2023', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:02'),
(45, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(46, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(47, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(48, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(49, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(50, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(51, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(52, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(53, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(54, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(55, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(56, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(57, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(58, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:57:59'),
(59, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(60, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(61, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(62, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(63, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(64, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(65, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(66, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(67, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(68, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(69, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(70, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(71, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(72, 'JULY 2022', 'VGU', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 16:59:42'),
(73, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(74, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(75, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(76, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(77, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(78, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(79, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(80, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(81, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(82, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(83, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(84, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(85, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(86, 'JAN 2022', 'JECRC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-11-05 17:02:46'),
(87, 'JAN 2023', 'JECRC', '8', 'SID004', '103348244', '225537.333333333', 'wefwefw', 'wevwr', '15.1666666666667', '2025-11-05 17:03:49'),
(88, 'JAN 2023', 'JECRC', 'C004', 'SID005', '132223593.5', '252140.333333333', 'efwfwefo', 'wefwiefw', '18.6666666666667', '2025-11-05 17:03:49'),
(89, 'JAN 2023', 'JECRC', '9', 'SID006', '161098943', '278743.333333333', 'fw', 'wevwr', '22.1666666666667', '2025-11-05 17:03:49'),
(90, 'JAN 2023', 'JECRC', '10', 'SID007', '189974292.5', '305346.333333333', 'wefwefw', 'wevwr', '25.6666666666667', '2025-11-05 17:03:49');

-- --------------------------------------------------------

--
-- Table structure for table `universities`
--

CREATE TABLE `universities` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure for view `master_summary`
--
DROP TABLE IF EXISTS `master_summary`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `master_summary`  AS SELECT `s`.`university` AS `university`, `s`.`center_code` AS `center_code`, `s`.`session` AS `session`, count(distinct `s`.`id`) AS `total_students`, count(distinct `p`.`id`) AS `total_payments`, ifnull(sum(`p`.`amount`),0) AS `total_amount`, ifnull(sum(`s`.`company_sharing`),0) AS `company_sharing`, ifnull(sum(`s`.`university_sharing`),0) AS `university_sharing` FROM (`students` `s` left join `payments` `p` on(`s`.`university` = `p`.`university` and `s`.`center_code` = `p`.`center_code` and `s`.`session` = `p`.`session`)) GROUP BY `s`.`university`, `s`.`center_code`, `s`.`session` ORDER BY `s`.`university` ASC, `s`.`center_code` ASC, `s`.`session` ASC ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ref_id` (`ref_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_sid` (`sid`),
  ADD UNIQUE KEY `sid` (`sid`);

--
-- Indexes for table `universities`
--
ALTER TABLE `universities`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `sessions`
--
ALTER TABLE `sessions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=97;

--
-- AUTO_INCREMENT for table `universities`
--
ALTER TABLE `universities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
