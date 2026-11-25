const { mysqlTable, int, varchar, tinyint, datetime,} = require("drizzle-orm/mysql-core");

const mstlocation = mysqlTable("mst_locationdata", {
  LocationID: int("LocationID").autoincrement().primaryKey(),
  CountryID: int("CountryID"),
  StateID: int("StateID"),
  CityID: int("CityID"),
  LocationName: varchar("LocationName", { length: 255 }).notNull(),
  LocationCode: varchar("LocationCode", { length: 10 }).notNull(),
  ActiveStatus: tinyint("ActiveStatus").default(1),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstlocation };