const { mysqlTable, int, varchar, tinyint, datetime,} = require("drizzle-orm/mysql-core");

const mstcity = mysqlTable("mst_citydata", {
  CityID: int("CityID").autoincrement().primaryKey(),
  CountryID: int("CountryID"),
  StateID: int("StateID"),
  CityName: varchar("CityName", { length: 255 }).notNull(),
  CityNameUrl: varchar("CityNameUrl", { length: 255 }).notNull(),
  ActiveStatus: tinyint("ActiveStatus").default(1),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstcity };