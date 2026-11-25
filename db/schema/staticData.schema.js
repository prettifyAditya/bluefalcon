const { mysqlTable, int, varchar, text, tinyint, datetime } = require("drizzle-orm/mysql-core");

const mstStaticData = mysqlTable("mst_staticdata", {
  StaticID: int("StaticID").autoincrement().primaryKey(),
  StaticName: varchar("StaticName", { length: 255 }).notNull(),
  StaticNameURL: varchar("StaticNameURL", { length: 255 }).notNull(),
  StaticImage: varchar("StaticImage", { length: 255 }),
  StaticPhoneNumber: varchar("StaticPhoneNumber", { length: 50 }),
  StaticEmailID: varchar("StaticEmail", { length: 255 }),
  StaticFullAddress: varchar("StaticAddress", { length: 255 }),
  StaticMaplink: varchar("StaticAddress", { length: 500 }),
  StaticMapIrameLink: text("StaticMapIrameLink"),
  StaticTwitterLink: varchar("StaticTwitterLink", { length: 255 }),
  StaticFacebookLink: varchar("StaticFacebookLink", { length: 255 }),
  StaticInstagramLink: varchar("StaticInstagramLink", { length: 255 }),
  StaticLinkedInLink: varchar("StaticLinkedInLink", { length: 255 }),
  StaticYouTubeLink: varchar("StaticYouTubeLink", { length: 255 }),
  StaticWhatsAppLink: varchar("StaticWhatsAppLink", { length: 255 }),
  ActiveStatus: tinyint("ActiveStatus").default(1),
  MetaTitle: varchar("MetaTitle", { length: 255 }),
  MetaKeywords: varchar("MetaKeywords", { length: 255 }),
  MetaDescriptions: text("MetaDescriptions"),
  MetaSchema: text("MetaSchema"),
  PostedDate: datetime("PostedDate"),
  CreateBy: varchar("CreateBy", { length: 255 }),
  CreateOn: datetime("UpdatedOn"),
  UpdatedBy: varchar("UpdatedBy", { length: 100 }),
  UpdatedOn: datetime("UpdatedOn"),
});

module.exports = { mstStaticData };
