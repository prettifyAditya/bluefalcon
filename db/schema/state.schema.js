const { mysqlTable, int, varchar, tinyint, datetime,} = require("drizzle-orm/mysql-core");

const mststate = mysqlTable("mst_statedata", {
  StateID: int("StateID").autoincrement().primaryKey(),
  CountryID: int("CountryID"),
  StateName: varchar("StateName", { length: 255 }).notNull(),
  StateNameUrl: varchar("StateNameUrl", { length: 255 }).notNull(),
  ActiveStatus: tinyint("ActiveStatus").default(1),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mststate };