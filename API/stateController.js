
const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

// GET: All States (optional CountryID filter)
exports.getAllStates = async (req, res) => {
  try {
    const { CountryID } = req.query;

    if (
      CountryID !== undefined &&
      (!Number.isInteger(Number(CountryID)) || Number(CountryID) <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid CountryID",
      });
    }

    const result = await db.execute(sql`
      SELECT
        ROW_NUMBER() OVER (ORDER BY s.StateID DESC) AS SerialNo,
        s.StateID,
        s.CountryID,
        c.CountryName,
        s.StateName,
        s.StateNameUrl,
        s.ActiveStatus,
        s.CreateBy,
        s.CreateOn,
        s.UpdatedBy,
        s.UpdatedOn
      FROM mst_statedata s
      LEFT JOIN mst_countrydata c ON c.CountryID = s.CountryID
      ${CountryID !== undefined ? sql`WHERE s.CountryID = ${Number(CountryID)}` : sql``}
      ORDER BY s.StateID DESC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getAllStates]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: State by ID
exports.getStateById = async (req, res) => {
  const { StateID } = req.query;
  const id = Number(StateID);

  if (!StateID || !Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid StateID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT
        s.*,
        c.CountryName
      FROM mst_statedata s
      LEFT JOIN mst_countrydata c ON c.CountryID = s.CountryID
      WHERE s.StateID = ${id}
      LIMIT 1
    `);

    const rows = result[0];

    if (!rows || rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    return res.json({
      success: true,
      data: rows[0],
    });
  } catch (err) {
    console.error("[getStateById]", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// POST: Create or update state
exports.saveOrUpdateState = async (req, res) => {
  const {
    StateID,
    CountryID,
    StateName,
    StateNameUrl,
    ActiveStatus = 1,
    CreateBy = null,
    UpdatedBy = null,
  } = req.body;

  const countryId = Number(CountryID);
  const stateId = StateID === undefined || StateID === null || StateID === ""
    ? null
    : Number(StateID);

  if (!Number.isInteger(countryId) || countryId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid CountryID is required",
    });
  }

  if (!StateName || !StateName.trim()) {
    return res.status(400).json({
      success: false,
      message: "StateName is required",
    });
  }

  if (!StateNameUrl || !StateNameUrl.trim()) {
    return res.status(400).json({
      success: false,
      message: "StateNameUrl is required",
    });
  }

  if (![0, 1, "0", "1"].includes(ActiveStatus)) {
    return res.status(400).json({
      success: false,
      message: "ActiveStatus must be 0 or 1",
    });
  }

  if (stateId !== null && (!Number.isInteger(stateId) || stateId <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Valid StateID is required",
    });
  }

  const name = StateName.trim();
  const url = StateNameUrl.trim().toLowerCase();
  const status = Number(ActiveStatus);

  try {
    // Validate country
    const countryResult = await db.execute(sql`
      SELECT CountryID
      FROM mst_countrydata
      WHERE CountryID = ${countryId}
      LIMIT 1
    `);

    if (!countryResult[0] || countryResult[0].length === 0) {
      return res.status(400).json({
        success: false,
        message: "Selected country does not exist",
      });
    }

    // Check duplicate state name or URL within the same country
    const duplicateResult = await db.execute(sql`
      SELECT StateID
      FROM mst_statedata
      WHERE CountryID = ${countryId}
        AND (
          LOWER(StateName) = LOWER(${name})
          OR LOWER(StateNameUrl) = LOWER(${url})
        )
        ${stateId !== null ? sql`AND StateID <> ${stateId}` : sql``}
      LIMIT 1
    `);

    if (duplicateResult[0] && duplicateResult[0].length > 0) {
      return res.status(409).json({
        success: false,
        message: "State name or URL already exists in this country",
      });
    }

    // Update existing state
    if (stateId !== null) {
      const existingResult = await db.execute(sql`
        SELECT StateID
        FROM mst_statedata
        WHERE StateID = ${stateId}
        LIMIT 1
      `);

      if (!existingResult[0] || existingResult[0].length === 0) {
        return res.status(404).json({
          success: false,
          message: "State not found",
        });
      }

      await db.execute(sql`
        UPDATE mst_statedata
        SET
          CountryID = ${countryId},
          StateName = ${name},
          StateNameUrl = ${url},
          ActiveStatus = ${status},
          UpdatedBy = ${UpdatedBy || null},
          UpdatedOn = NOW()
        WHERE StateID = ${stateId}
      `);

      return res.json({
        success: true,
        message: "State updated successfully",
      });
    }

    // Insert new state
    await db.execute(sql`
      INSERT INTO mst_statedata (
        CountryID,
        StateName,
        StateNameUrl,
        ActiveStatus,
        CreateBy,
        CreateOn
      )
      VALUES (
        ${countryId},
        ${name},
        ${url},
        ${status},
        ${CreateBy || UpdatedBy || null},
        NOW()
      )
    `);

    return res.status(201).json({
      success: true,
      message: "State created successfully",
    });
  } catch (err) {
    console.error("[saveOrUpdateState]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// PATCH: Update state status
exports.updateActiveStatus = async (req, res) => {
  const { StateID, ActiveStatus, UpdatedBy } = req.body;
  const id = Number(StateID);

  if (
    !StateID ||
    !Number.isInteger(id) ||
    id <= 0 ||
    ![0, 1, "0", "1"].includes(ActiveStatus)
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid StateID and ActiveStatus (0 or 1) are required",
    });
  }

  try {
    const existingResult = await db.execute(sql`
      SELECT StateID
      FROM mst_statedata
      WHERE StateID = ${id}
      LIMIT 1
    `);

    if (!existingResult[0] || existingResult[0].length === 0) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    await db.execute(sql`
      UPDATE mst_statedata
      SET
        ActiveStatus = ${Number(ActiveStatus)},
        UpdatedBy = ${UpdatedBy || null},
        UpdatedOn = NOW()
      WHERE StateID = ${id}
    `);

    return res.json({
      success: true,
      message: "State status updated successfully",
    });
  } catch (err) {
    console.error("[updateStateActiveStatus]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// DELETE: State
exports.deleteState = async (req, res) => {
  const id = Number(req.params.StateID);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid StateID is required",
    });
  }

  try {
    const existingResult = await db.execute(sql`
      SELECT StateID
      FROM mst_statedata
      WHERE StateID = ${id}
      LIMIT 1
    `);

    if (!existingResult[0] || existingResult[0].length === 0) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    await db.execute(sql`
      DELETE FROM mst_statedata
      WHERE StateID = ${id}
    `);

    return res.json({
      success: true,
      message: "State deleted successfully",
    });
  } catch (err) {
    console.error("[deleteState]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: Countries that have states
exports.getCountriesWithStates = async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT DISTINCT
        c.CountryID,
        c.CountryName
      FROM mst_countrydata c
      INNER JOIN mst_statedata s
        ON s.CountryID = c.CountryID
      WHERE c.ActiveStatus = 1
      ORDER BY c.CountryName ASC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getCountriesWithStates]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};