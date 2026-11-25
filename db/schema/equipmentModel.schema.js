const { mysqlTable, int, varchar, tinyint, datetime,} = require("drizzle-orm/mysql-core");

const mstEquipmentModelData = mysqlTable("mst_equipmentmodeldata", {
  EquipmentModelID: int("EquipmentModelID").autoincrement().primaryKey(),
  EquipmentID: int("EquipmentID"),
  EquipmentModelNo: varchar("EquipmentModelNo", { length: 255 }).notNull(),
  EquipmentModelYear: varchar("EquipmentModelYear", { length: 255 }).notNull(),
  ActiveStatus: tinyint("ActiveStatus").default(1),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstEquipmentModelData };