
const {mysqlTable, int, varchar, text, tinyint, datetime, } = require("drizzle-orm/mysql-core");
const mstBlogData = mysqlTable("mst_blogdata", {
  BlogID: int("BlogID").autoincrement().primaryKey(),
  BlogName: varchar("BlogName", { length: 255 }).notNull(),
  BlogNameURL: varchar("BlogNameURL", { length: 255 }).notNull(),
  BlogImage: varchar("BlogImage", { length: 255 }),
  BlogBannerImage: varchar("BlogBannerImage", { length: 255 }),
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

module.exports = { mstBlogData };
