-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 27, 2025 at 10:51 AM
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
`university` varchar(100)
,`center_code` varchar(50)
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
  `center_code` varchar(50) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_mode` varchar(50) DEFAULT NULL,
  `transaction_date` date DEFAULT NULL,
  `ref_id` varchar(100) DEFAULT NULL,
  `session` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `university`, `center_code`, `amount`, `payment_mode`, `transaction_date`, `ref_id`, `session`, `created_at`) VALUES
(161, 'SGVU', '211', 5000.00, 'CASH', '2025-08-06', '79878989789', 'JAN 2023', '2025-10-27 08:14:59'),
(162, 'SGVU', '212', 5000.00, 'ONLINE', '2025-08-07', '79878989790', 'JAN 2023', '2025-10-27 08:14:59'),
(163, 'SGVU', '2213', 5000.00, 'CASH', '2025-08-08', '74239878989791', 'JAN 2023', '2025-10-27 08:14:59'),
(164, 'SGVU', '22455', 5000.00, 'ONLINE', '2025-08-09', '740008989792', 'JAN 2023', '2025-10-27 08:14:59'),
(165, 'SGVU', '7857', 5000.00, 'CASH', '2025-08-10', '7879987897878', 'JAN 2023', '2025-10-27 08:14:59'),
(166, 'SGVU', '87578', 5000.00, 'ONLINE', '2025-08-11', '887965798', 'JAN 2023', '2025-10-27 08:14:59'),
(167, 'SGVU', '785', 5000.00, 'CASH', '2025-08-12', '15645451132', 'JAN 2023', '2025-10-27 08:14:59'),
(168, 'SGVU', '5785785', 4456454.00, 'ONLINE', '2025-08-13', '455464654556', 'JAN 2023', '2025-10-27 08:14:59'),
(169, 'SGVU', '555465', 4664.00, '6', '2025-08-14', '644564', 'JAN 2023', '2025-10-27 08:14:59'),
(170, 'SGVU', '4646', 446445.00, 'ewfwe', '2025-08-15', '46464454', 'JAN 2023', '2025-10-27 08:14:59'),
(171, 'SGVU', '46445', 4654.00, 'efwfwefw', '2025-08-16', '5546', 'JAN 2023', '2025-10-27 08:14:59'),
(172, 'SGVU', '86456566', 64456.00, 'efwefw', '2025-08-17', '44564', 'JAN 2023', '2025-10-27 08:14:59'),
(173, 'SGVU', '789887', 97789.00, 'khyttrtyft', '0000-00-00', '4877', 'JAN 2023', '2025-10-27 08:14:59'),
(174, 'SGVU', '894645', 67861567.00, 'jweuweif', '0000-00-00', '8764616', 'JAN 2023', '2025-10-27 08:14:59'),
(175, 'SGVU', '1266366', 99999999.99, 'efwfwefw', '0000-00-00', '4645645', 'JAN 2023', '2025-10-27 08:14:59'),
(176, 'SGVU', '1638087', 99999999.99, 'efwefw', '0000-00-00', '64654456', 'JAN 2023', '2025-10-27 08:14:59'),
(177, 'SGVU', '2009808', 99999999.99, 'khyttrtyft', '0000-00-00', '6546454786778', 'JAN 2023', '2025-10-27 08:14:59');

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
  `university` varchar(100) DEFAULT NULL,
  `center_code` varchar(50) DEFAULT NULL,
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
(11, 'JULY 2022', 'SGVU', '3', 'dwqdq', '5654d', '4658', 'wefwef', '', '2', '2025-10-27 08:47:29'),
(12, 'JULY 2022', 'SGVU', '4', 'wefewf', '5465', '4659', 'fwef', 'wevwr', '4', '2025-10-27 08:47:29'),
(13, 'JULY 2022', 'SGVU', '5', 'dwqdq', '65767', '4660', 'fw', 'wevwr', '1', '2025-10-27 08:47:29'),
(14, 'JULY 2022', 'SGVU', '6', 'wefewf', '126069', '4661', 'wefwefw', 'wevwr', '5', '2025-10-27 08:47:29'),
(15, 'JULY 2022', 'SGVU', '7', 'wfwfwe', '78789798', '454466', 'efwfwefo', 'wefwiefw', '8', '2025-10-27 08:47:29'),
(16, 'JULY 2022', 'SGVU', '8', 'FWFWEF', '57876768', '57867', 'HTYJTJTY', 'YTJTYT', '9', '2025-10-27 08:47:29');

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
  ADD UNIQUE KEY `unique_ref` (`ref_id`);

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
  ADD PRIMARY KEY (`id`);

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=195;

--
-- AUTO_INCREMENT for table `sessions`
--
ALTER TABLE `sessions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `universities`
--
ALTER TABLE `universities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
