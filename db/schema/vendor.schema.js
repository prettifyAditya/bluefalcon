
const {mysqlTable, int, varchar, text, tinyint, datetime, } = require("drizzle-orm/mysql-core");
const mstVendorData = mysqlTable("mst_vendordata", {
  VendorID: int("VendorID").autoincrement().primaryKey(),
  CountryID: int("CountryID"),
  StateID: int("StateID"),
  CityID: int("CityID"),
  LocationID: int("LocationID"),
  VendorCode: varchar("VendorCode", { length: 255 }).notNull(),
  VendorName: varchar("VendorName", { length: 255 }).notNull(),
  VendorEmailID: varchar("VendorEmailID", { length: 255 }).notNull(),
  VendorPhoneNo: varchar("VendorPhoneNo", { length: 255 }).notNull(),
  VendorCompanyName: varchar("VendorCompanyName", { length: 255 }).notNull(),
  VendorFullAddress: varchar("VendorFullAddress", { length: 1000 }).notNull(),
  VendorImage: varchar("VendorImage", { length: 255 }),
  VendorPanNo: varchar("VendorPanNo", { length: 255 }),
  IsVendorPanNoVerified: int("IsVendorPanNoVerified"),
  VendorAadhaarNo: varchar("VendorAadhaarNo", { length: 255 }),
  IsVendorAadhaarNoVerified: int("IsVendorAadhaarNoVerified"),
  VendorGSTNo: varchar("VendorGSTNo", { length: 255 }),
  IsVendorGSTNoVerified: int("IsVendorGSTNoVerified"),
  ActiveStatus: int("ActiveStatus"),
  PostedDate: datetime("PostedDate"),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstVendorData };
