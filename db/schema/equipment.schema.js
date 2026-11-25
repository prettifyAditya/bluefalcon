
const {mysqlTable, int, varchar, text, tinyint, datetime, } = require("drizzle-orm/mysql-core");
const mstEquipmentData = mysqlTable("mst_equipmentdata", {
  EquipmentID: int("EquipmentID").autoincrement().primaryKey(),
  EquipmentName: varchar("EquipmentName", { length: 255 }).notNull(),
  EquipmentNameURL: varchar("EquipmentNameURL", { length: 255 }).notNull(),
  EquipmentImage: varchar("EquipmentImage", { length: 255 }),
  EquipmentBannerImage: varchar("EquipmentBannerImage", { length: 255 }),
  SmallDescription: varchar("SmallDescription", { length: 1000 }),
  Description: text("Description"),
  ActiveStatus: int("ActiveStatus").default(1),
  DisplayOrder: int("DisplayOrder").default(0),
  MetaTitle: varchar("MetaTitle", { length: 255 }),
  MetaKeywords: varchar("MetaKeywords", { length: 255 }),
  MetaDescriptions: text("MetaDescriptions"),
  MetaSchema: text("MetaSchema"),
  PostedDate: datetime("PostedDate"),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("CreateOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstEquipmentData };
