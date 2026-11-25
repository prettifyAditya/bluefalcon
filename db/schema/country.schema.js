const { mysqlTable, int, varchar, tinyint, datetime,} = require("drizzle-orm/mysql-core");

const mstcountry = mysqlTable("mst_countrydata", {
  CountryID: int("CountryID").autoincrement().primaryKey(),
  CountryName: varchar("CountryName", { length: 255 }).notNull(),
  CountryNameUrl: varchar("CountryNameUrl", { length: 255 }).notNull(),
  ActiveStatus: tinyint("ActiveStatus").default(1),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstcountry };