const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

// GET: All Blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const result = await db.execute(sql`
            SELECT ROW_NUMBER() OVER (ORDER BY DisplayOrder ASC, BlogID DESC) AS SerialNo,
                BlogID, BlogName, BlogNameURL, BlogImage, BlogBannerImage, SmallDescription, Description,
                ActiveStatus, DisplayOrder,
                PostedDate, CreateBy, CreateOn, UpdatedBy, UpdatedOn
            FROM mst_blogdata
            ORDER BY DisplayOrder ASC, BlogID DESC
        `);
    return res.json({ success: true, data: result[0] });
  } catch (err) {
    console.error("[getAllBlogs]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};

// GET: Blog By ID
exports.getBlogById = async (req, res) => {
  try {
    const id = Number(req.query.BlogID);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: "Valid BlogID is required" });
    }
    const result = await db.execute(sql`SELECT * FROM mst_blogdata WHERE BlogID = ${id} LIMIT 1`);
    const rows = result[0];
    if (!rows || rows.length === 0) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error("[getBlogById]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};

// POST: Add / Update Blog (multipart: BlogImage, BlogBannerImage)
exports.saveOrUpdateBlog = async (req, res) => {
  try {
    const body = req.body || {};
    const {
      BlogID, BlogName, BlogNameURL,
      SmallDescription = null, Description = null,
      ActiveStatus = 1, DisplayOrder,
      MetaTitle = null, MetaKeywords = null, MetaDescriptions = null, MetaSchema = null,
      PostedDate = null, CreateBy = null, UpdatedBy = null,
    } = body;

    // image filenames come from the uploaded files, not the body
    const BlogImage = req.files?.BlogImage?.[0]?.filename ?? null;
    const BlogBannerImage = req.files?.BlogBannerImage?.[0]?.filename ?? null;

    const id = BlogID === undefined || BlogID === null || BlogID === "" ? null : Number(BlogID);
    const name = String(BlogName || "").trim();
    const url = String(BlogNameURL || "").trim().toLowerCase();
    const status = Number(ActiveStatus);

    if (id !== null && (!Number.isInteger(id) || id <= 0)) {
      return res.status(400).json({ success: false, message: "Invalid BlogID" });
    }
    if (!name) {
      return res.status(400).json({ success: false, message: "Blog name is required" });
    }
    if (!url) {
      return res.status(400).json({ success: false, message: "Blog URL is required" });
    }
    if (![0, 1].includes(status)) {
      return res.status(400).json({ success: false, message: "ActiveStatus must be 0 or 1" });
    }

    // Duplicate BlogNameURL check
    const duplicateResult = await db.execute(sql`
            SELECT BlogID FROM mst_blogdata
            WHERE LOWER(BlogNameURL) = ${url} ${id !== null ? sql`AND BlogID <> ${id}` : sql``}
            LIMIT 1
        `);
    if (duplicateResult[0]?.length) {
      return res.status(409).json({ success: false, message: "Blog URL already exists" });
    }

    // UPDATE
    if (id !== null) {
      const existingResult = await db.execute(sql`SELECT BlogID FROM mst_blogdata WHERE BlogID = ${id} LIMIT 1`);
      if (!existingResult[0]?.length) {
        return res.status(404).json({ success: false, message: "Blog not found" });
      }

      await db.execute(sql`
                UPDATE mst_blogdata SET
                    BlogName = ${name},
                    BlogNameURL = ${url},
                    BlogImage = COALESCE(${BlogImage}, BlogImage),
                    BlogBannerImage = COALESCE(${BlogBannerImage}, BlogBannerImage),
                    SmallDescription = COALESCE(${SmallDescription}, SmallDescription),
                    Description = ${Description},
                    ActiveStatus = ${status},
                    DisplayOrder = ${DisplayOrder === undefined || DisplayOrder === "" ? sql`DisplayOrder` : Number(DisplayOrder)},
                    MetaTitle = ${MetaTitle},
                    MetaKeywords = ${MetaKeywords},
                    MetaDescriptions = ${MetaDescriptions},
                    MetaSchema = ${MetaSchema},
                    UpdatedBy = ${UpdatedBy || null},
                    UpdatedOn = NOW()
                WHERE BlogID = ${id}
            `);
      return res.json({ success: true, message: "Blog updated successfully" });
    }

    // INSERT: auto-generate display order
    const orderResult = await db.execute(sql`
            SELECT COALESCE(MAX(DisplayOrder), 0) + 1 AS NextDisplayOrder FROM mst_blogdata
        `);
    const nextDisplayOrder = Number(orderResult[0]?.[0]?.NextDisplayOrder) || 1;

    await db.execute(sql`
            INSERT INTO mst_blogdata (
                BlogName, BlogNameURL, BlogImage, BlogBannerImage, SmallDescription, Description,
                ActiveStatus, DisplayOrder, MetaTitle, MetaKeywords, MetaDescriptions, MetaSchema,
                CreateBy, CreateOn, PostedDate
            ) VALUES (
                ${name}, ${url}, ${BlogImage}, ${BlogBannerImage}, ${SmallDescription}, ${Description},
                ${status}, ${nextDisplayOrder}, ${MetaTitle}, ${MetaKeywords}, ${MetaDescriptions}, ${MetaSchema},
                ${CreateBy || UpdatedBy || null}, NOW(), NOW()
            )
        `);
    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      DisplayOrder: nextDisplayOrder,
    });
  } catch (err) {
    console.error("[saveOrUpdateBlog]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};

// PATCH: Update Blog Active Status
exports.updateActiveStatus = async (req, res) => {
  try {
    const { BlogID, ActiveStatus, UpdatedBy } = req.body || {};
    const id = Number(BlogID);
    if (!Number.isInteger(id) || id <= 0 || ![0, 1, "0", "1"].includes(ActiveStatus)) {
      return res.status(400).json({ success: false, message: "Valid BlogID and ActiveStatus are required" });
    }
    const result = await db.execute(sql`
            UPDATE mst_blogdata
            SET ActiveStatus = ${Number(ActiveStatus)}, UpdatedBy = ${UpdatedBy || null}, UpdatedOn = NOW()
            WHERE BlogID = ${id}
        `);
    if (result[0].affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }
    return res.json({ success: true, message: "Blog status updated successfully" });
  } catch (err) {
    console.error("[updateActiveStatus]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};

// DELETE: Blog
exports.deleteBlog = async (req, res) => {
  try {
    const id = Number(req.params.BlogID);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ success: false, message: "Valid BlogID is required" });
    }
    const result = await db.execute(sql`DELETE FROM mst_blogdata WHERE BlogID = ${id}`);
    if (result[0].affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Blog not found" });
    }
    return res.json({ success: true, message: "Blog deleted successfully" });
  } catch (err) {
    console.error("[deleteBlog]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};

// GET: Max Display Order
exports.getMaxDisplayOrder = async (req, res) => {
  try {
    const result = await db.execute(sql`SELECT COALESCE(MAX(DisplayOrder), 0) AS maxOrder FROM mst_blogdata`);
    const maxOrder = Number(result[0]?.[0]?.maxOrder ?? 0);
    return res.json({ success: true, maxOrder });
  } catch (err) {
    console.error("[getMaxDisplayOrder]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};

// PATCH: Update Multiple Blog Display Orders
exports.updateBlogDisplayOrders = async (req, res) => {
  try {
    const { Blogs, UpdatedBy } = req.body || {};
    if (!Array.isArray(Blogs) || Blogs.length === 0) {
      return res.status(400).json({ success: false, message: "Blog display order data is required" });
    }

    const seenIDs = new Set();
    const seenOrders = new Set();
    for (const item of Blogs) {
      const blogId = Number(item.BlogID);
      const order = Number(item.DisplayOrder);
      if (!Number.isInteger(blogId) || blogId <= 0 || !Number.isInteger(order) || order <= 0) {
        return res.status(400).json({ success: false, message: "Valid BlogID and DisplayOrder are required" });
      }
      if (seenIDs.has(blogId)) {
        return res.status(400).json({ success: false, message: `Duplicate BlogID: ${blogId}` });
      }
      if (seenOrders.has(order)) {
        return res.status(400).json({ success: false, message: `Duplicate DisplayOrder: ${order}` });
      }
      seenIDs.add(blogId);
      seenOrders.add(order);
    }

    await db.transaction(async (tx) => {
      for (const item of Blogs) {
        await tx.execute(sql`
                    UPDATE mst_blogdata
                    SET DisplayOrder = ${Number(item.DisplayOrder)}, UpdatedBy = ${UpdatedBy || null}, UpdatedOn = NOW()
                    WHERE BlogID = ${Number(item.BlogID)}
                `);
      }
    });
    return res.json({ success: true, message: "Blog display orders updated successfully" });
  } catch (err) {
    console.error("[updateBlogDisplayOrders]", err);
    return res.status(500).json({ success: false, message: err.message || "Database error" });
  }
};