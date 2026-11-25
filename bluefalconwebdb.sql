-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 04, 2026 at 10:27 AM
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
-- Database: `bluefalconwebdb`
--

-- --------------------------------------------------------

--
-- Table structure for table `mst_blogdata`
--

CREATE TABLE `mst_blogdata` (
  `BlogID` int(11) NOT NULL,
  `BlogName` varchar(255) NOT NULL,
  `BlogNameURL` varchar(255) NOT NULL,
  `BlogImage` varchar(255) DEFAULT NULL,
  `BlogBannerImage` varchar(255) DEFAULT NULL,
  `SmallDescription` varchar(1000) DEFAULT NULL,
  `Description` text DEFAULT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `DisplayOrder` int(11) DEFAULT 0,
  `MetaTitle` varchar(255) DEFAULT NULL,
  `MetaKeywords` varchar(255) DEFAULT NULL,
  `MetaDescriptions` text DEFAULT NULL,
  `MetaSchema` text DEFAULT NULL,
  `PostedDate` datetime DEFAULT NULL,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_blogdata`
--

INSERT INTO `mst_blogdata` (`BlogID`, `BlogName`, `BlogNameURL`, `BlogImage`, `BlogBannerImage`, `SmallDescription`, `Description`, `ActiveStatus`, `DisplayOrder`, `MetaTitle`, `MetaKeywords`, `MetaDescriptions`, `MetaSchema`, `PostedDate`, `CreateBy`, `CreateOn`, `UpdatedBy`, `UpdatedOn`) VALUES
(1, 'Blog Test', 'blog-test', 'blog-test.webp', 'blog-test-banner.webp', NULL, '<p>&nbsp;&nbsp;&nbsp;&nbsp;<br></p>', 1, 1, 'Blog Test | Blue Falcon', '', '', '', '2026-11-02 11:53:37', 'Blue Falcon', '2026-11-02 11:53:37', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `mst_citydata`
--

CREATE TABLE `mst_citydata` (
  `CityID` int(11) NOT NULL,
  `CountryID` int(11) DEFAULT NULL,
  `StateID` int(11) DEFAULT NULL,
  `CityName` varchar(255) NOT NULL,
  `CityNameUrl` varchar(255) NOT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_citydata`
--

INSERT INTO `mst_citydata` (`CityID`, `CountryID`, `StateID`, `CityName`, `CityNameUrl`, `ActiveStatus`, `CreateBy`, `CreateOn`, `UpdatedBy`, `UpdatedOn`) VALUES
(1, 1, 1, 'Gurugram', 'gurugram', 1, 'Blue Falcon', '2026-10-28 18:56:52', NULL, NULL),
(2, 1, 2, 'New Delhi', 'new-delhi', 1, 'Blue Falcon', '2026-10-28 18:59:12', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `mst_contact_us`
--

CREATE TABLE `mst_contact_us` (
  `ContactID` int(11) NOT NULL,
  `FullName` varchar(255) NOT NULL,
  `EmailID` varchar(255) DEFAULT NULL,
  `PhoneNo` varchar(50) DEFAULT NULL,
  `CompanyName` varchar(255) DEFAULT NULL,
  `EquipmentModel` varchar(255) DEFAULT NULL,
  `EquipmentMake` varchar(255) DEFAULT NULL,
  `Message` text DEFAULT NULL,
  `MessageReply` text DEFAULT NULL,
  `EnquiryStatus` varchar(100) DEFAULT 'New',
  `EnquiryType` varchar(100) DEFAULT NULL,
  `EnquiryFor` varchar(100) DEFAULT NULL,
  `PageName` varchar(255) DEFAULT '/thank-you',
  `PostedDate` datetime DEFAULT NULL,
  `IsRead` tinyint(4) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_contact_us`
--

INSERT INTO `mst_contact_us` (`ContactID`, `FullName`, `EmailID`, `PhoneNo`, `CompanyName`, `EquipmentModel`, `EquipmentMake`, `Message`, `MessageReply`, `EnquiryStatus`, `EnquiryType`, `EnquiryFor`, `PageName`, `PostedDate`, `IsRead`) VALUES
(1, 'Rahul Sharma', 'rahul.sharma@example.com', '9812345670', 'Sharma Constructions', 'JCB 3DX', 'JCB', 'I would like a quotation for renting a backhoe loader for 3 months.', NULL, 'New', 'Rental Enquiry', 'Backhoe Loader', 'https://www.example.com/equipment/backhoe-loader', '2026-10-23 13:30:29', 0),
(2, 'Priya Mehta', 'priya.mehta@example.com', '9898765432', 'Mehta Infra Pvt Ltd', 'PC210', 'Komatsu', 'Please share the technical specifications and price for the excavator.', NULL, 'New', 'Sales Enquiry', 'Excavator', 'https://www.example.com/equipment/excavator', '2026-10-24 13:30:29', 0),
(3, 'Amit Verma', 'amit.verma@example.com', '9765432109', 'Verma Mining Co.', 'HD785', 'Komatsu', 'Need spare parts availability details for the dump truck.', NULL, 'New', 'Spare Parts', 'Dump Truck', 'https://www.example.com/spare-parts', '2026-10-25 13:30:29', 1),
(4, 'Sunita Rathore', 'sunita.rathore@example.com', '9929012345', 'Rathore Builders', 'CAT 320D', 'Caterpillar', 'Looking for annual maintenance contract options for two excavators.', NULL, 'New', 'Service Enquiry', 'Maintenance Contract', 'https://www.example.com/services/maintenance', '2026-10-26 13:30:29', 0),
(5, 'Vikram Singh', 'vikram.singh@example.com', '9414098765', 'Singh Road Works', 'SD110', 'SANY', 'Interested in buying a used road roller. Please send available options.', '<hr />Status:Open<br/>Reply:Testing here<br/>Reply BY:Blue Falcon On 30 Oct 2026, 01:36 pm', 'Open', 'Sales Enquiry', 'Road Roller', 'https://www.example.com/contact-us', '2026-10-27 13:30:29', 0);

-- --------------------------------------------------------

--
-- Table structure for table `mst_countrydata`
--

CREATE TABLE `mst_countrydata` (
  `CountryID` int(11) NOT NULL,
  `CountryName` varchar(255) NOT NULL,
  `CountryNameUrl` varchar(255) NOT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_countrydata`
--

INSERT INTO `mst_countrydata` (`CountryID`, `CountryName`, `CountryNameUrl`, `ActiveStatus`, `CreateBy`, `CreateOn`, `UpdatedBy`, `UpdatedOn`) VALUES
(1, 'India', 'india', 1, 'Blue Falcon', '2026-10-28 17:36:17', 'Blue Falcon', '2026-10-28 18:04:01');

-- --------------------------------------------------------

--
-- Table structure for table `mst_locationdata`
--

CREATE TABLE `mst_locationdata` (
  `LocationID` int(11) NOT NULL,
  `CountryID` int(11) DEFAULT NULL,
  `StateID` int(11) DEFAULT NULL,
  `CityID` int(11) DEFAULT NULL,
  `LocationName` varchar(255) NOT NULL,
  `LocationCode` varchar(10) NOT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_locationdata`
--

INSERT INTO `mst_locationdata` (`LocationID`, `CountryID`, `StateID`, `CityID`, `LocationName`, `LocationCode`, `ActiveStatus`, `CreateBy`, `CreateOn`, `UpdatedBy`, `UpdatedOn`) VALUES
(1, 1, 2, 2, 'Connaught Place', '110001', 1, 'Blue Falcon', '2026-11-02 12:17:55', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `mst_statedata`
--

CREATE TABLE `mst_statedata` (
  `StateID` int(11) NOT NULL,
  `CountryID` int(11) DEFAULT NULL,
  `StateName` varchar(255) NOT NULL,
  `StateNameUrl` varchar(255) NOT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_statedata`
--

INSERT INTO `mst_statedata` (`StateID`, `CountryID`, `StateName`, `StateNameUrl`, `ActiveStatus`, `CreateBy`, `CreateOn`, `UpdatedBy`, `UpdatedOn`) VALUES
(1, 1, 'Haryana', 'haryana', 1, 'Blue Falcon', '2026-10-28 18:39:48', NULL, NULL),
(2, 1, 'Delhi', 'delhi', 1, 'Blue Falcon', '2026-10-28 18:58:59', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `mst_staticdata`
--

CREATE TABLE `mst_staticdata` (
  `StaticID` int(11) NOT NULL,
  `StaticName` varchar(255) NOT NULL,
  `StaticNameURL` varchar(255) NOT NULL,
  `StaticImage` varchar(255) DEFAULT NULL,
  `StaticPhoneNumber` varchar(50) DEFAULT NULL,
  `StaticEmail` varchar(255) DEFAULT NULL,
  `StaticAddress` varchar(500) DEFAULT NULL,
  `StaticMapIrameLink` text DEFAULT NULL,
  `StaticTwitterLink` varchar(255) DEFAULT NULL,
  `StaticFacebookLink` varchar(255) DEFAULT NULL,
  `StaticInstagramLink` varchar(255) DEFAULT NULL,
  `StaticLinkedInLink` varchar(255) DEFAULT NULL,
  `StaticYouTubeLink` varchar(255) DEFAULT NULL,
  `StaticWhatsAppLink` varchar(255) DEFAULT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `MetaTitle` varchar(255) DEFAULT NULL,
  `MetaKeywords` varchar(255) DEFAULT NULL,
  `MetaDescriptions` text DEFAULT NULL,
  `MetaSchema` text DEFAULT NULL,
  `PostedDate` datetime DEFAULT NULL,
  `CreateBy` varchar(255) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_staticdata`
--

INSERT INTO `mst_staticdata` (`StaticID`, `StaticName`, `StaticNameURL`, `StaticImage`, `StaticPhoneNumber`, `StaticEmail`, `StaticAddress`, `StaticMapIrameLink`, `StaticTwitterLink`, `StaticFacebookLink`, `StaticInstagramLink`, `StaticLinkedInLink`, `StaticYouTubeLink`, `StaticWhatsAppLink`, `ActiveStatus`, `MetaTitle`, `MetaKeywords`, `MetaDescriptions`, `MetaSchema`, `PostedDate`, `CreateBy`, `UpdatedOn`, `UpdatedBy`) VALUES
(1, 'Home', 'home', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Welcome Blue Falcon', '', '', '', '2026-10-28 16:02:50', 'Admin Panel', '2026-10-28 16:02:50', 'Admin Panel'),
(2, 'About Us', 'about-us', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'About Us | Blue Falcon', '', '', '', '2026-10-28 16:03:01', 'Admin Panel', '2026-10-28 16:03:01', 'Admin Panel'),
(3, 'Blogs', 'blogs', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Our Blogs | Blue Falcon', '', '', '', '2026-10-28 16:03:16', 'Admin Panel', '2026-10-28 16:03:16', 'Admin Panel'),
(4, 'Contact Us', 'contact-us', NULL, '1234567890', 'test@bluefalcon.com', '8th Floor, TOWER-B, Unitech Business Zone, Office No. 804, Sector 50', NULL, 'https://x.com', 'https://www.facebook.com', 'https://www.instagram.com', 'https://www.linkedin.com', 'https://www.youtube.com', '', 1, 'Contact Us | Blue Falcon', '', '', '', '2026-10-28 16:03:29', 'Admin Panel', '2026-10-28 16:13:25', 'Admin Panel'),
(5, 'Product', 'product', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Our Products | Blue Falcon', '', '', '', '2026-10-28 16:15:18', 'Admin Panel', '2026-10-28 16:15:18', 'Admin Panel'),
(6, 'Cart', 'cart', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Cart | Blue Falcon', '', '', '', '2026-10-28 16:16:11', 'Admin Panel', '2026-10-28 16:16:11', 'Admin Panel'),
(7, 'Delivery', 'delivery', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Delivery | Blue Falcon', '', '', '', '2026-10-28 16:16:21', 'Admin Panel', '2026-10-28 16:16:21', 'Admin Panel'),
(8, 'Pay Now', 'pay-now', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Pay Now | Blue Falcon', '', '', '', '2026-10-28 16:16:58', 'Admin Panel', '2026-10-28 16:16:58', 'Admin Panel'),
(9, 'Privacy Policy', 'privacy-policy', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Privacy Policy | Blue Falcon', '', '', '', '2026-10-28 16:17:11', 'Admin Panel', '2026-10-28 16:17:11', 'Admin Panel'),
(10, 'Terms and Conditions', 'terms-and-conditions', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Terms and Conditions | Blue Falcon', '', '', '', '2026-10-28 16:18:45', 'Admin Panel', '2026-10-28 16:18:45', 'Admin Panel'),
(11, 'Shipping & Delivery', 'shipping-delivery', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Shipping & Delivery | Blue Falcon', '', '', '', '2026-10-28 16:19:02', 'Admin Panel', '2026-10-28 16:19:02', 'Admin Panel'),
(12, 'Returns & Exchanges', 'returns-exchanges', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Returns & Exchanges | Blue Falcon', '', '', '', '2026-10-28 16:19:11', 'Admin Panel', '2026-10-28 16:19:11', 'Admin Panel'),
(13, 'My Dashbord', 'my-dashbord', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'My Dashbord | Blue Falcon', '', '', '', '2026-10-28 16:19:36', 'Admin Panel', '2026-10-28 16:19:36', 'Admin Panel'),
(14, 'My Wishlist', 'my-wishlist', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'My Wishlist | Blue Falcon', '', '', '', '2026-10-28 16:20:04', 'Admin Panel', '2026-10-28 16:20:04', 'Admin Panel'),
(15, 'My Order', 'my-order', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'My Order | Blue Falcon', '', '', '', '2026-10-28 16:20:22', 'Admin Panel', '2026-10-28 16:20:22', 'Admin Panel'),
(16, 'Become Vendor', 'become-vendor', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Become Vendor | Blue Falcon', '', '', '', '2026-10-28 16:21:56', 'Admin Panel', '2026-10-28 16:21:56', 'Admin Panel'),
(17, 'Vendor Dashboard', 'vendor-dashboard', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Vendor Dashboard | Blue Falcon', '', '', '', '2026-10-28 16:23:15', 'Admin Panel', '2026-10-28 16:23:15', 'Admin Panel'),
(18, 'Vendor Catalogue', 'vendor-profile', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Vendor Catalogue | Blue Falcon', '', '', '', '2026-10-28 16:23:28', 'Admin Panel', '2026-10-28 16:24:15', 'Admin Panel'),
(19, 'Vendor Order', 'vendor-order', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Vendor Catalogue | Blue Falcon', '', '', '', '2026-10-28 16:25:42', 'Admin Panel', '2026-10-28 16:25:42', 'Admin Panel'),
(20, 'Vendor Support', 'vendor-report', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Vendor Support | Blue Falcon', '', '', '', '2026-10-28 16:26:02', 'Admin Panel', '2026-10-28 16:26:32', 'Admin Panel'),
(21, 'Thank You', 'thank-you', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Thank You | Blue Falcon', '', '', '', '2026-10-28 16:26:56', 'Admin Panel', '2026-10-28 16:26:56', 'Admin Panel'),
(22, 'Something Went Wrong', 'something-went-wrong', NULL, '', '', '', NULL, '', '', '', '', '', '', 1, 'Something Went Wrong | Blue Falcon', '', '', '', '2026-10-28 16:27:09', 'Admin Panel', '2026-10-28 16:27:09', 'Admin Panel');

-- --------------------------------------------------------

--
-- Table structure for table `mst_userdata`
--

CREATE TABLE `mst_userdata` (
  `loginID` int(11) NOT NULL,
  `Role` varchar(100) DEFAULT NULL,
  `FullName` varchar(255) DEFAULT NULL,
  `EmailID` varchar(255) DEFAULT NULL,
  `PhoneNumber` varchar(50) DEFAULT NULL,
  `ProfileImage` varchar(255) DEFAULT NULL,
  `UserName` varchar(100) DEFAULT NULL,
  `Passwords` varchar(255) DEFAULT NULL,
  `ActiveStatus` tinyint(4) DEFAULT 1,
  `RegisterDate` datetime DEFAULT NULL,
  `LastLoginDate` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mst_userdata`
--

INSERT INTO `mst_userdata` (`loginID`, `Role`, `FullName`, `EmailID`, `PhoneNumber`, `ProfileImage`, `UserName`, `Passwords`, `ActiveStatus`, `RegisterDate`, `LastLoginDate`, `UpdatedBy`, `UpdatedOn`) VALUES
(1, 'Super Admin', 'Blue Falcon', 'BlueFalcon@gmail.com', '9999999999', NULL, 'Blue.Falcon', 'Blue@Falcon', 1, '2026-04-24 12:29:35', '2026-04-24 12:29:35', 'System', '2026-10-28 13:04:18');

-- --------------------------------------------------------

--
-- Table structure for table `mst_userpagespermissions`
--

CREATE TABLE `mst_userpagespermissions` (
  `PermissionID` int(11) NOT NULL,
  `LoginID` int(11) NOT NULL,
  `PageID` int(11) NOT NULL,
  `CanRead` tinyint(4) DEFAULT 0,
  `CanWrite` tinyint(4) DEFAULT 0,
  `CanDelete` tinyint(4) DEFAULT 0,
  `CanAdd` tinyint(4) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `mst_vendordata`
--

CREATE TABLE `mst_vendordata` (
  `VendorID` int(11) NOT NULL,
  `CountryID` int(11) DEFAULT NULL,
  `StateID` int(11) DEFAULT NULL,
  `CityID` int(11) DEFAULT NULL,
  `LocationID` int(11) DEFAULT NULL,
  `VendorCode` varchar(255) NOT NULL,
  `VendorName` varchar(255) NOT NULL,
  `VendorEmailID` varchar(255) NOT NULL,
  `VendorPhoneNo` varchar(255) NOT NULL,
  `VendorCompanyName` varchar(255) NOT NULL,
  `VendorFullAddress` varchar(1000) NOT NULL,
  `VendorImage` varchar(255) DEFAULT NULL,
  `VendorPanNo` varchar(255) DEFAULT NULL,
  `IsVendorPanNoVerified` int(11) DEFAULT NULL,
  `VendorAadhaarNo` varchar(255) DEFAULT NULL,
  `IsVendorAadhaarNoVerified` int(11) DEFAULT NULL,
  `VendorGSTNo` varchar(255) DEFAULT NULL,
  `IsVendorGSTNoVerified` int(11) DEFAULT NULL,
  `ActiveStatus` int(11) DEFAULT NULL,
  `PostedDate` datetime DEFAULT NULL,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `mst_vendorstoredata`
--

CREATE TABLE `mst_vendorstoredata` (
  `VendorStoreID` int(11) NOT NULL,
  `VendorID` int(11) DEFAULT NULL,
  `CountryID` int(11) DEFAULT NULL,
  `StateID` int(11) DEFAULT NULL,
  `CityID` int(11) DEFAULT NULL,
  `LocationID` int(11) DEFAULT NULL,
  `VendorStoreCode` varchar(255) NOT NULL,
  `VendorStoreName` varchar(255) NOT NULL,
  `VendorStoreEmailID` varchar(255) NOT NULL,
  `VendorStorePhoneNo` varchar(255) NOT NULL,
  `VendorFullAddress` varchar(2500) NOT NULL,
  `VendorMapLink` varchar(2500) NOT NULL,
  `VendorMapIframe` varchar(2500) NOT NULL,
  `VendorStoreLatitude` varchar(255) DEFAULT NULL,
  `VendorStoreLongitude` varchar(255) DEFAULT NULL,
  `ActiveStatus` int(11) DEFAULT NULL,
  `PostedDate` datetime DEFAULT NULL,
  `CreateBy` varchar(255) DEFAULT NULL,
  `CreateOn` datetime DEFAULT NULL,
  `UpdatedBy` varchar(100) DEFAULT NULL,
  `UpdatedOn` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `__drizzle_migrations`
--

CREATE TABLE `__drizzle_migrations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `hash` text NOT NULL,
  `created_at` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `__drizzle_migrations`
--

INSERT INTO `__drizzle_migrations` (`id`, `hash`, `created_at`) VALUES
(1, '95011cac49d16f58f25cdebfde146018e65004c57a86cc3ca0ae0387ca6de09d', 1793353269619),
(2, '4c20027a1e84bc1925ac50f998eba30d8962f6615846f3b3292c2dc70754f415', 1793701383504);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `mst_blogdata`
--
ALTER TABLE `mst_blogdata`
  ADD PRIMARY KEY (`BlogID`);

--
-- Indexes for table `mst_citydata`
--
ALTER TABLE `mst_citydata`
  ADD PRIMARY KEY (`CityID`);

--
-- Indexes for table `mst_contact_us`
--
ALTER TABLE `mst_contact_us`
  ADD PRIMARY KEY (`ContactID`);

--
-- Indexes for table `mst_countrydata`
--
ALTER TABLE `mst_countrydata`
  ADD PRIMARY KEY (`CountryID`);

--
-- Indexes for table `mst_locationdata`
--
ALTER TABLE `mst_locationdata`
  ADD PRIMARY KEY (`LocationID`);

--
-- Indexes for table `mst_statedata`
--
ALTER TABLE `mst_statedata`
  ADD PRIMARY KEY (`StateID`);

--
-- Indexes for table `mst_staticdata`
--
ALTER TABLE `mst_staticdata`
  ADD PRIMARY KEY (`StaticID`);

--
-- Indexes for table `mst_userdata`
--
ALTER TABLE `mst_userdata`
  ADD PRIMARY KEY (`loginID`);

--
-- Indexes for table `mst_userpagespermissions`
--
ALTER TABLE `mst_userpagespermissions`
  ADD PRIMARY KEY (`PermissionID`);

--
-- Indexes for table `mst_vendordata`
--
ALTER TABLE `mst_vendordata`
  ADD PRIMARY KEY (`VendorID`);

--
-- Indexes for table `mst_vendorstoredata`
--
ALTER TABLE `mst_vendorstoredata`
  ADD PRIMARY KEY (`VendorStoreID`);

--
-- Indexes for table `__drizzle_migrations`
--
ALTER TABLE `__drizzle_migrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `mst_blogdata`
--
ALTER TABLE `mst_blogdata`
  MODIFY `BlogID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `mst_citydata`
--
ALTER TABLE `mst_citydata`
  MODIFY `CityID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `mst_contact_us`
--
ALTER TABLE `mst_contact_us`
  MODIFY `ContactID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `mst_countrydata`
--
ALTER TABLE `mst_countrydata`
  MODIFY `CountryID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `mst_locationdata`
--
ALTER TABLE `mst_locationdata`
  MODIFY `LocationID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `mst_statedata`
--
ALTER TABLE `mst_statedata`
  MODIFY `StateID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `mst_staticdata`
--
ALTER TABLE `mst_staticdata`
  MODIFY `StaticID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `mst_userdata`
--
ALTER TABLE `mst_userdata`
  MODIFY `loginID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `mst_userpagespermissions`
--
ALTER TABLE `mst_userpagespermissions`
  MODIFY `PermissionID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `mst_vendordata`
--
ALTER TABLE `mst_vendordata`
  MODIFY `VendorID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `mst_vendorstoredata`
--
ALTER TABLE `mst_vendorstoredata`
  MODIFY `VendorStoreID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `__drizzle_migrations`
--
ALTER TABLE `__drizzle_migrations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
