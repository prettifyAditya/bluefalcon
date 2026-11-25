const path = require("path");
const fs = require("fs");
const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

const deleteOldImage = (imagePath) => {
  if (!imagePath) return;
  const fullPath = path.join(__dirname, "../uploads/OnlineImages/PageImages", imagePath);
  fs.unlink(fullPath, (err) => {
    if (err && err.code !== "ENOENT") {
      console.error("Error deleting old image:", err);
    }
  });
};

exports.getAllStatics = async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT ROW_NUMBER() OVER (ORDER BY StaticID DESC) AS SerialNo,
      StaticID, StaticName, StaticNameURL, ActiveStatus,
      DATE_FORMAT(PostedDate, '%d %b %Y') AS PostedDate
      FROM mst_staticdata
      ORDER BY StaticID DESC
    `);
    const rows = result[0];
    res.json(rows);
  } catch (err) {
    console.error("[getAllStatics]", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.getStaticById = async (req, res) => {
  const StaticID = req.query.StaticID;
  if (!StaticID) {
    return res.status(400).json({ success: false, message: "Missing Static ID" });
  }
  try {
    const result = await db.execute(sql`SELECT * FROM mst_staticdata WHERE StaticID = ${StaticID} LIMIT 1`);
    const rows = result[0];
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Static not found" });
    }
    return res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error("[getStaticById]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.saveOrUpdateStatic = async (req, res) => {
  const {
    StaticID,
    StaticName,
    StaticNameURL,
    ActiveStatus = 1,
    StaticAddress = null,
    StaticPhoneNumber = null,
    StaticEmail = null,
    StaticMapIrameLink = null,
    StaticTwitterLink = null,
    StaticFacebookLink = null,
    StaticInstagramLink = null,
    StaticLinkedInLink = null,
    StaticYouTubeLink = null,
    StaticWhatsAppLink = null,
    MetaTitle = null,
    MetaKeywords = null,
    MetaDescriptions = null,
    MetaSchema = null,
    CreateBy = null,
    UpdatedBy = null,
  } = req.body;

  const parseMediaValue = (fieldName, oldData) => {
    if (req.files?.[fieldName]?.[0]?.filename) {
      return req.files[fieldName][0].filename;
    }
    if (req.body[fieldName] !== undefined) {
      const val = req.body[fieldName];
      if (val === "" || val === "null" || val === null) return null;
      return val;
    }
    if (oldData && oldData[fieldName] !== undefined && oldData[fieldName] !== null) {
      return oldData[fieldName];
    }
    return null;
  };

  const currentTime = new Date();

  try {
    const dupResult = await db.execute(
      sql`SELECT StaticID FROM mst_staticdata WHERE (StaticName = ${StaticName} OR StaticNameURL = ${StaticNameURL}) ${StaticID ? sql`AND StaticID != ${StaticID}` : sql``}`
    );
    const dupRows = dupResult[0];
    if (dupRows.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Static with the same name or URL already exists",
      });
    }

    if (StaticID) {
      const fetchResult = await db.execute(sql`
        SELECT StaticImage FROM mst_staticdata WHERE StaticID = ${StaticID}
      `);
      const fetchRows = fetchResult[0];
      if (fetchRows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Invalid StaticID: no record found for ID " + StaticID,
        });
      }
      const oldData = fetchRows[0];
      const StaticImage = parseMediaValue("StaticImage", oldData);

      if (oldData.StaticImage && oldData.StaticImage !== StaticImage) {
        deleteOldImage(oldData.StaticImage);
      }

      await db.execute(sql`
        UPDATE mst_staticdata SET
          StaticName = ${StaticName},
          StaticNameURL = ${StaticNameURL},
          StaticImage = ${StaticImage},
          StaticPhoneNumber = ${StaticPhoneNumber},
          StaticEmail = ${StaticEmail},
          StaticAddress = ${StaticAddress},
          StaticMapIrameLink = ${StaticMapIrameLink},
          StaticTwitterLink = ${StaticTwitterLink},
          StaticFacebookLink = ${StaticFacebookLink},
          StaticInstagramLink = ${StaticInstagramLink},
          StaticLinkedInLink = ${StaticLinkedInLink},
          StaticYouTubeLink = ${StaticYouTubeLink},
          StaticWhatsAppLink = ${StaticWhatsAppLink},
          ActiveStatus = ${ActiveStatus},
          MetaTitle = ${MetaTitle},
          MetaKeywords = ${MetaKeywords},
          MetaDescriptions = ${MetaDescriptions},
          MetaSchema = ${MetaSchema},
          UpdatedBy = ${UpdatedBy},
          UpdatedOn = ${currentTime}
        WHERE StaticID = ${StaticID}
      `);
      return res.json({ success: true, message: "Static updated successfully" });
    } else {
      const StaticImage = parseMediaValue("StaticImage", null);

      await db.execute(sql`
        INSERT INTO mst_staticdata (
          StaticName, StaticNameURL, StaticImage,
          StaticPhoneNumber, StaticEmail, StaticAddress,
          StaticMapIrameLink,
          StaticTwitterLink, StaticFacebookLink, StaticInstagramLink,
          StaticLinkedInLink, StaticYouTubeLink, StaticWhatsAppLink,
          ActiveStatus,
          MetaTitle, MetaKeywords, MetaDescriptions, MetaSchema,
          PostedDate, CreateBy, UpdatedBy, UpdatedOn
        )
        VALUES (
          ${StaticName}, ${StaticNameURL}, ${StaticImage},
          ${StaticPhoneNumber}, ${StaticEmail}, ${StaticAddress},
          ${StaticMapIrameLink},
          ${StaticTwitterLink}, ${StaticFacebookLink}, ${StaticInstagramLink},
          ${StaticLinkedInLink}, ${StaticYouTubeLink}, ${StaticWhatsAppLink},
          ${ActiveStatus},
          ${MetaTitle}, ${MetaKeywords}, ${MetaDescriptions}, ${MetaSchema},
          ${currentTime}, ${CreateBy || UpdatedBy}, ${UpdatedBy}, ${currentTime}
        )
      `);
      return res.json({ success: true, message: "Static created successfully" });
    }
  } catch (err) {
    console.error("[saveOrUpdateStatic]", err);
    return res.status(500).json({
      success: false,
      message: err.sqlMessage || err.message || "Database error",
    });
  }
};

exports.deleteStatic = async (req, res) => {
  const StaticID = req.params.StaticID;
  try {
    const fetchResult = await db.execute(sql`
      SELECT StaticImage FROM mst_staticdata WHERE StaticID = ${StaticID} LIMIT 1
    `);
    const rows = fetchResult[0];
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Static not found" });
    }
    const oldData = rows[0];
    await db.execute(sql`DELETE FROM mst_staticdata WHERE StaticID = ${StaticID}`);
    deleteOldImage(oldData.StaticImage);
    res.json({ success: true, message: "Static deleted successfully" });
  } catch (err) {
    console.error("[deleteStatic]", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
};

exports.getMataDataById = async (req, res) => {
  const StaticID = req.params.ID;
  if (!StaticID) {
    return res.status(400).json({ success: false, message: "Missing Static ID" });
  }
  try {
    const staticResult = await db.execute(sql`SELECT * FROM mst_staticdata WHERE StaticID = ${StaticID} LIMIT 1`);
    const staticRows = staticResult[0];
    if (staticRows.length === 0) {
      return res.status(404).json({ success: false, message: "Static not found" });
    }
    return res.json({
      success: true,
      data: staticRows[0],
    });
  } catch (err) {
    console.error("[getMataDataById]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.getMataDataByUrl = async (req, res) => {
  const url = req.params.url;
  if (!url) {
    return res.status(400).json({ success: false, message: "Missing URL parameter" });
  }
  try {
    const result = await db.execute(
      sql`SELECT StaticID, MetaTitle, MetaDescriptions, MetaKeywords, MetaSchema, 'static' AS type FROM mst_staticdata WHERE StaticNameURL = ${url} AND ActiveStatus = 1 LIMIT 1`
    );
    const rows = result[0];
    if (rows?.[0]) return res.json({ success: true, data: rows[0] });
    return res.status(404).json({ success: false, message: "Meta data not found" });
  } catch (err) {
    console.error("[getMataDataByUrl]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};