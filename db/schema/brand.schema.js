
const {mysqlTable, int, varchar, text, tinyint, datetime, } = require("drizzle-orm/mysql-core");
const mstBrandData = mysqlTable("mst_branddata", {
  BrandID: int("BrandID").autoincrement().primaryKey(),
  BrandName: varchar("BrandName", { length: 255 }).notNull(),
  BrandNameURL: varchar("BrandNameURL", { length: 255 }).notNull(),
  BrandImage: varchar("BrandImage", { length: 255 }),
  ActiveStatus: int("ActiveStatus").default(1),
  DisplayOrder: int("DisplayOrder").default(0),
  PostedDate: datetime("PostedDate"),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstBrandData };
