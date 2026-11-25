
const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

// GET: All Countries
exports.getAllCountries = async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT
        ROW_NUMBER() OVER (ORDER BY CountryID DESC) AS SerialNo,
        CountryID,
        CountryName,
        CountryNameUrl,
        ActiveStatus,
        CreateBy,
        CreateOn,
        UpdatedBy,
        UpdatedOn
      FROM mst_countrydata
      ORDER BY CountryID DESC
    `);

    const rows = result[0];

    return res.json({
      success: true,
      data: rows,
    });
  } catch (err) {
    console.error("[getAllCountries]", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: Country By ID
exports.getCountryById = async (req, res) => {
  const { CountryID } = req.query;

  if (!CountryID || !Number.isInteger(Number(CountryID)) || Number(CountryID) <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid CountryID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT *
      FROM mst_countrydata
      WHERE CountryID = ${Number(CountryID)}
      LIMIT 1
    `);

    const rows = result[0];

    if (!rows || rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    return res.json({
      success: true,
      data: rows[0],
    });
  } catch (err) {
    console.error("[getCountryById]", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// POST: Create Country / Update Country
exports.saveOrUpdateCountry = async (req, res) => {
  const {
    CountryID,
    CountryName,
    CountryNameUrl,
    ActiveStatus = 1,
    CreateBy = null,
    UpdatedBy = null,
  } = req.body;

  if (!CountryName || !CountryName.trim()) {
    return res.status(400).json({
      success: false,
      message: "CountryName is required",
    });
  }

  if (!CountryNameUrl || !CountryNameUrl.trim()) {
    return res.status(400).json({
      success: false,
      message: "CountryNameUrl is required",
    });
  }

  if (![0, 1, "0", "1"].includes(ActiveStatus)) {
    return res.status(400).json({
      success: false,
      message: "ActiveStatus must be 0 or 1",
    });
  }

  const currentTime = new Date();

  try {
    // Check duplicate CountryName or CountryNameUrl
    const duplicateResult = await db.execute(sql`
      SELECT CountryID
      FROM mst_countrydata
      WHERE (
        LOWER(CountryName) = LOWER(${CountryName.trim()})
        OR LOWER(CountryNameUrl) = LOWER(${CountryNameUrl.trim()})
      )
      ${CountryID ? sql`AND CountryID != ${Number(CountryID)}` : sql``}
      LIMIT 1
    `);

    const duplicateRows = duplicateResult[0];

    if (duplicateRows && duplicateRows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Country name or URL already exists",
      });
    }

    // UPDATE Country
    if (CountryID) {
      const id = Number(CountryID);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
          success: false,
          message: "Valid CountryID is required",
        });
      }

      const existingResult = await db.execute(sql`
        SELECT CountryID
        FROM mst_countrydata
        WHERE CountryID = ${id}
        LIMIT 1
      `);

      const existingRows = existingResult[0];

      if (!existingRows || existingRows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Country not found",
        });
      }

      await db.execute(sql`
        UPDATE mst_countrydata
        SET
          CountryName = ${CountryName.trim()},
          CountryNameUrl = ${CountryNameUrl.trim()},
          ActiveStatus = ${Number(ActiveStatus)},
          UpdatedBy = ${UpdatedBy},
          UpdatedOn = ${currentTime}
        WHERE CountryID = ${id}
      `);

      return res.json({
        success: true,
        message: "Country updated successfully",
      });
    }

    // INSERT Country
    await db.execute(sql`
      INSERT INTO mst_countrydata (
        CountryName,
        CountryNameUrl,
        ActiveStatus,
        CreateBy,
        CreateOn
      )
      VALUES (
        ${CountryName.trim()},
        ${CountryNameUrl.trim()},
        ${Number(ActiveStatus)},
        ${CreateBy},
        ${currentTime}
      )
    `);

    return res.status(201).json({
      success: true,
      message: "Country created successfully",
    });
  } catch (err) {
    console.error("[saveOrUpdateCountry]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

exports.updateActiveStatus = async (req, res) => {
  const { CountryID, ActiveStatus, UpdatedBy } = req.body;

  if (
    !CountryID ||
    ActiveStatus === undefined ||
    ![0, 1].includes(Number(ActiveStatus))
  ) {
    return res.status(400).json({
      success: false,
      message: "Missing or invalid Country ID/Status",
    });
  }

  try {
    const result = await db.execute(sql`
      UPDATE mst_countrydata
      SET
        ActiveStatus = ${Number(ActiveStatus)},
        UpdatedBy = ${UpdatedBy || null},
        UpdatedOn = NOW()
      WHERE CountryID = ${Number(CountryID)}
    `);

    return res.json({
      success: true,
      message: "Country status updated successfully",
    });
  } catch (err) {
    console.error("[updateCountryActiveStatus]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// DELETE: Country
exports.deleteCountry = async (req, res) => {
  const id = Number(req.params.CountryID);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid CountryID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT CountryID
      FROM mst_countrydata
      WHERE CountryID = ${id}
      LIMIT 1
    `);

    const rows = result[0];

    if (!rows || rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    await db.execute(sql`
      DELETE FROM mst_countrydata
      WHERE CountryID = ${id}
    `);

    return res.json({
      success: true,
      message: "Country deleted successfully",
    });
  } catch (err) {
    console.error("[deleteCountry]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};
