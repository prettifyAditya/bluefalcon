
const {mysqlTable, int, varchar, text, tinyint, datetime, } = require("drizzle-orm/mysql-core");
const mstVendorStoreData = mysqlTable("mst_vendorstoredata", {
  VendorStoreID: int("VendorStoreID").autoincrement().primaryKey(),
  VendorID: int("VendorID"),
  CountryID: int("CountryID"),
  StateID: int("StateID"),
  CityID: int("CityID"),
  LocationID: int("LocationID"),
  VendorStoreCode: varchar("VendorStoreCode", { length: 255 }).notNull(),
  VendorStoreName: varchar("VendorStoreName", { length: 255 }).notNull(),
  VendorStoreEmailID: varchar("VendorStoreEmailID", { length: 255 }).notNull(),
  VendorStorePhoneNo: varchar("VendorStorePhoneNo", { length: 255 }).notNull(),
  VendorFullAddress: varchar("VendorFullAddress", { length: 2500 }).notNull(),
  VendorMapLink: varchar("VendorMapLink", { length: 2500 }).notNull(),
  VendorMapIframe: varchar("VendorMapIframe", { length: 2500 }).notNull(),
  VendorStoreLatitude: varchar("VendorStoreLatitude", { length: 255 }),
  VendorStoreLongitude: varchar("VendorStoreLongitude", { length: 255 }),
  ActiveStatus: int("ActiveStatus"),
  PostedDate: datetime("PostedDate"),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstVendorStoreData };
