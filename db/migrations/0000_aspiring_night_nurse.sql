CREATE TABLE `mst_blogdata` (
	`BlogID` int AUTO_INCREMENT NOT NULL,
	`BlogName` varchar(255) NOT NULL,
	`BlogNameURL` varchar(255) NOT NULL,
	`BlogImage` varchar(255),
	`BlogBannerImage` varchar(255),
	`SmallDescription` varchar(1000),
	`Description` text,
	`ActiveStatus` tinyint DEFAULT 1,
	`DisplayOrder` int DEFAULT 0,
	`MetaTitle` varchar(255),
	`MetaKeywords` varchar(255),
	`MetaDescriptions` text,
	`MetaSchema` text,
	`PostedDate` datetime,
	`CreateBy` varchar(255),
	`CreateOn` datetime,
	`UpdatedBy` varchar(100),
	`UpdatedOn` datetime,
	CONSTRAINT `mst_blogdata_BlogID` PRIMARY KEY(`BlogID`)
);
--> statement-breakpoint
CREATE TABLE `mst_citydata` (
	`CityID` int AUTO_INCREMENT NOT NULL,
	`CountryID` int,
	`StateID` int,
	`CityName` varchar(255) NOT NULL,
	`CityNameUrl` varchar(255) NOT NULL,
	`ActiveStatus` tinyint DEFAULT 1,
	`CreateBy` varchar(255),
	`CreateOn` datetime,
	`UpdatedBy` varchar(100),
	`UpdatedOn` datetime,
	CONSTRAINT `mst_citydata_CityID` PRIMARY KEY(`CityID`)
);
--> statement-breakpoint
CREATE TABLE `mst_contact_us` (
	`ContactID` int AUTO_INCREMENT NOT NULL,
	`FullName` varchar(255) NOT NULL,
	`EmailID` varchar(255),
	`PhoneNo` varchar(50),
	`CompanyName` varchar(255),
	`EquipmentModel` varchar(255),
	`EquipmentMake` varchar(255),
	`Message` text,
	`MessageReply` text,
	`EnquiryStatus` varchar(100) DEFAULT 'New',
	`EnquiryType` varchar(100),
	`EnquiryFor` varchar(100),
	`PageName` varchar(255) DEFAULT '/thank-you',
	`PostedDate` datetime,
	`IsRead` tinyint DEFAULT 0,
	CONSTRAINT `mst_contact_us_ContactID` PRIMARY KEY(`ContactID`)
);
--> statement-breakpoint
CREATE TABLE `mst_countrydata` (
	`CountryID` int AUTO_INCREMENT NOT NULL,
	`CountryName` varchar(255) NOT NULL,
	`CountryNameUrl` varchar(255) NOT NULL,
	`ActiveStatus` tinyint DEFAULT 1,
	`CreateBy` varchar(255),
	`CreateOn` datetime,
	`UpdatedBy` varchar(100),
	`UpdatedOn` datetime,
	CONSTRAINT `mst_countrydata_CountryID` PRIMARY KEY(`CountryID`)
);
--> statement-breakpoint
CREATE TABLE `mst_locationdata` (
	`LocationID` int AUTO_INCREMENT NOT NULL,
	`CountryID` int,
	`StateID` int,
	`CityID` int,
	`LocationName` varchar(255) NOT NULL,
	`LocationCode` varchar(10) NOT NULL,
	`ActiveStatus` tinyint DEFAULT 1,
	`CreateBy` varchar(255),
	`CreateOn` datetime,
	`UpdatedBy` varchar(100),
	`UpdatedOn` datetime,
	CONSTRAINT `mst_locationdata_LocationID` PRIMARY KEY(`LocationID`)
);
--> statement-breakpoint
CREATE TABLE `mst_statedata` (
	`StateID` int AUTO_INCREMENT NOT NULL,
	`CountryID` int,
	`StateName` varchar(255) NOT NULL,
	`StateNameUrl` varchar(255) NOT NULL,
	`ActiveStatus` tinyint DEFAULT 1,
	`CreateBy` varchar(255),
	`CreateOn` datetime,
	`UpdatedBy` varchar(100),
	`UpdatedOn` datetime,
	CONSTRAINT `mst_statedata_StateID` PRIMARY KEY(`StateID`)
);
--> statement-breakpoint
CREATE TABLE `mst_staticdata` (
	`StaticID` int AUTO_INCREMENT NOT NULL,
	`StaticName` varchar(255) NOT NULL,
	`StaticNameURL` varchar(255) NOT NULL,
	`StaticImage` varchar(255),
	`StaticPhoneNumber` varchar(50),
	`StaticEmail` varchar(255),
	`StaticAddress` varchar(500),
	`StaticMapIrameLink` text,
	`StaticTwitterLink` varchar(255),
	`StaticFacebookLink` varchar(255),
	`StaticInstagramLink` varchar(255),
	`StaticLinkedInLink` varchar(255),
	`StaticYouTubeLink` varchar(255),
	`StaticWhatsAppLink` varchar(255),
	`ActiveStatus` tinyint DEFAULT 1,
	`MetaTitle` varchar(255),
	`MetaKeywords` varchar(255),
	`MetaDescriptions` text,
	`MetaSchema` text,
	`PostedDate` datetime,
	`CreateBy` varchar(255),
	`UpdatedOn` datetime,
	`UpdatedBy` varchar(100),
	CONSTRAINT `mst_staticdata_StaticID` PRIMARY KEY(`StaticID`)
);
--> statement-breakpoint
CREATE TABLE `mst_userdata` (
	`loginID` int AUTO_INCREMENT NOT NULL,
	`Role` varchar(100),
	`FullName` varchar(255),
	`EmailID` varchar(255),
	`PhoneNumber` varchar(50),
	`ProfileImage` varchar(255),
	`UserName` varchar(100),
	`Passwords` varchar(255),
	`ActiveStatus` tinyint DEFAULT 1,
	`RegisterDate` datetime,
	`LastLoginDate` datetime,
	`UpdatedBy` varchar(100),
	`UpdatedOn` datetime,
	CONSTRAINT `mst_userdata_loginID` PRIMARY KEY(`loginID`)
);
--> statement-breakpoint
CREATE TABLE `mst_userpagespermissions` (
	`PermissionID` int AUTO_INCREMENT NOT NULL,
	`LoginID` int NOT NULL,
	`PageID` int NOT NULL,
	`CanRead` tinyint DEFAULT 0,
	`CanWrite` tinyint DEFAULT 0,
	`CanDelete` tinyint DEFAULT 0,
	`CanAdd` tinyint DEFAULT 0,
	CONSTRAINT `mst_userpagespermissions_PermissionID` PRIMARY KEY(`PermissionID`)
);
