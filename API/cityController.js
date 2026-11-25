
const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

// GET: All cities, with optional CountryID and StateID filters
exports.getAllCities = async (req, res) => {
  try {
    const { CountryID, StateID } = req.query;

    const countryId =
      CountryID === undefined || CountryID === ""
        ? null
        : Number(CountryID);

    const stateId =
      StateID === undefined || StateID === ""
        ? null
        : Number(StateID);

    if (
      countryId !== null &&
      (!Number.isInteger(countryId) || countryId <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid CountryID",
      });
    }

    if (
      stateId !== null &&
      (!Number.isInteger(stateId) || stateId <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid StateID",
      });
    }

    const result = await db.execute(sql`
      SELECT
        ROW_NUMBER() OVER (ORDER BY ci.CityID DESC) AS SerialNo,
        ci.CityID,
        ci.CountryID,
        co.CountryName,
        ci.StateID,
        st.StateName,
        ci.CityName,
        ci.CityNameUrl,
        ci.ActiveStatus,
        ci.CreateBy,
        ci.CreateOn,
        ci.UpdatedBy,
        ci.UpdatedOn
      FROM mst_citydata ci
      LEFT JOIN mst_countrydata co
        ON co.CountryID = ci.CountryID
      LEFT JOIN mst_statedata st
        ON st.StateID = ci.StateID
      WHERE 1 = 1
      ${countryId !== null ? sql`AND ci.CountryID = ${countryId}` : sql``}
      ${stateId !== null ? sql`AND ci.StateID = ${stateId}` : sql``}
      ORDER BY ci.CityID DESC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getAllCities]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: City by ID
exports.getCityById = async (req, res) => {
  const id = Number(req.query.CityID);

  if (
    !req.query.CityID ||
    !Number.isInteger(id) ||
    id <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid CityID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT
        ci.*,
        co.CountryName,
        st.StateName
      FROM mst_citydata ci
      LEFT JOIN mst_countrydata co
        ON co.CountryID = ci.CountryID
      LEFT JOIN mst_statedata st
        ON st.StateID = ci.StateID
      WHERE ci.CityID = ${id}
      LIMIT 1
    `);

    const rows = result[0];

    if (!rows || rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    return res.json({
      success: true,
      data: rows[0],
    });
  } catch (err) {
    console.error("[getCityById]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// POST: Create or update city
exports.saveOrUpdateCity = async (req, res) => {
  const {
    CityID,
    CountryID,
    StateID,
    CityName,
    CityNameUrl,
    ActiveStatus = 1,
    CreateBy = null,
    UpdatedBy = null,
  } = req.body;

  const countryId = Number(CountryID);
  const stateId = Number(StateID);

  const cityId =
    CityID === undefined || CityID === null || CityID === ""
      ? null
      : Number(CityID);

  const name = typeof CityName === "string" ? CityName.trim() : "";
  const url =
    typeof CityNameUrl === "string"
      ? CityNameUrl.trim().toLowerCase()
      : "";

  if (!Number.isInteger(countryId) || countryId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid CountryID is required",
    });
  }

  if (!Number.isInteger(stateId) || stateId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid StateID is required",
    });
  }

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "CityName is required",
    });
  }

  if (!url || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url)) {
    return res.status(400).json({
      success: false,
      message: "Valid CityNameUrl is required",
    });
  }

  if (![0, 1, "0", "1"].includes(ActiveStatus)) {
    return res.status(400).json({
      success: false,
      message: "ActiveStatus must be 0 or 1",
    });
  }

  if (
    cityId !== null &&
    (!Number.isInteger(cityId) || cityId <= 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid CityID is required",
    });
  }

  try {
    // Verify that the selected state belongs to the selected country.
    const stateResult = await db.execute(sql`
      SELECT StateID
      FROM mst_statedata
      WHERE StateID = ${stateId}
        AND CountryID = ${countryId}
      LIMIT 1
    `);

    if (!stateResult[0] || stateResult[0].length === 0) {
      return res.status(400).json({
        success: false,
        message: "Selected state does not belong to the selected country",
      });
    }

    // Check duplicate city name or URL within the selected state.
    const duplicateResult = await db.execute(sql`
      SELECT CityID
      FROM mst_citydata
      WHERE StateID = ${stateId}
        AND (
          LOWER(CityName) = LOWER(${name})
          OR LOWER(CityNameUrl) = LOWER(${url})
        )
      ${cityId !== null ? sql`AND CityID <> ${cityId}` : sql``}
      LIMIT 1
    `);

    if (duplicateResult[0]?.length > 0) {
      return res.status(409).json({
        success: false,
        message: "City name or URL already exists in this state",
      });
    }

    if (cityId !== null) {
      const existingResult = await db.execute(sql`
        SELECT CityID
        FROM mst_citydata
        WHERE CityID = ${cityId}
        LIMIT 1
      `);

      if (!existingResult[0]?.length) {
        return res.status(404).json({
          success: false,
          message: "City not found",
        });
      }

      await db.execute(sql`
        UPDATE mst_citydata
        SET
          CountryID = ${countryId},
          StateID = ${stateId},
          CityName = ${name},
          CityNameUrl = ${url},
          ActiveStatus = ${Number(ActiveStatus)},
          UpdatedBy = ${UpdatedBy || null},
          UpdatedOn = NOW()
        WHERE CityID = ${cityId}
      `);

      return res.json({
        success: true,
        message: "City updated successfully",
      });
    }

    await db.execute(sql`
      INSERT INTO mst_citydata (
        CountryID,
        StateID,
        CityName,
        CityNameUrl,
        ActiveStatus,
        CreateBy,
        CreateOn
      )
      VALUES (
        ${countryId},
        ${stateId},
        ${name},
        ${url},
        ${Number(ActiveStatus)},
        ${CreateBy || UpdatedBy || null},
        NOW()
      )
    `);

    return res.status(201).json({
      success: true,
      message: "City created successfully",
    });
  } catch (err) {
    console.error("[saveOrUpdateCity]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// PATCH: Update city active status
exports.updateActiveStatus = async (req, res) => {
  const { CityID, ActiveStatus, UpdatedBy } = req.body;
  const id = Number(CityID);

  if (
    !CityID ||
    !Number.isInteger(id) ||
    id <= 0 ||
    ![0, 1, "0", "1"].includes(ActiveStatus)
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid CityID and ActiveStatus (0 or 1) are required",
    });
  }

  try {
    const existingResult = await db.execute(sql`
      SELECT CityID
      FROM mst_citydata
      WHERE CityID = ${id}
      LIMIT 1
    `);

    if (!existingResult[0]?.length) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    await db.execute(sql`
      UPDATE mst_citydata
      SET
        ActiveStatus = ${Number(ActiveStatus)},
        UpdatedBy = ${UpdatedBy || null},
        UpdatedOn = NOW()
      WHERE CityID = ${id}
    `);

    return res.json({
      success: true,
      message: "City status updated successfully",
    });
  } catch (err) {
    console.error("[updateCityActiveStatus]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// DELETE: City
exports.deleteCity = async (req, res) => {
  const id = Number(req.params.CityID);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid CityID is required",
    });
  }

  try {
    const existingResult = await db.execute(sql`
      SELECT CityID
      FROM mst_citydata
      WHERE CityID = ${id}
      LIMIT 1
    `);

    if (!existingResult[0]?.length) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    await db.execute(sql`
      DELETE FROM mst_citydata
      WHERE CityID = ${id}
    `);

    return res.json({
      success: true,
      message: "City deleted successfully",
    });
  } catch (err) {
    console.error("[deleteCity]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: States for a selected country
exports.getStatesByCountry = async (req, res) => {
  const countryId = Number(req.query.CountryID);

  if (
    !req.query.CountryID ||
    !Number.isInteger(countryId) ||
    countryId <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid CountryID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT
        StateID,
        CountryID,
        StateName
      FROM mst_statedata
      WHERE CountryID = ${countryId}
        AND ActiveStatus = 1
      ORDER BY StateName ASC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getStatesByCountry]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: Countries that have cities
exports.getCountriesWithCities = async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT DISTINCT
        co.CountryID,
        co.CountryName
      FROM mst_countrydata co
      INNER JOIN mst_citydata ci
        ON ci.CountryID = co.CountryID
      WHERE co.ActiveStatus = 1
      ORDER BY co.CountryName ASC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getCountriesWithCities]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: States that have cities
exports.getStatesWithCities = async (req, res) => {
  try {
    const countryId =
      req.query.CountryID === undefined || req.query.CountryID === ""
        ? null
        : Number(req.query.CountryID);

    if (
      countryId !== null &&
      (!Number.isInteger(countryId) || countryId <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid CountryID",
      });
    }

    const result = await db.execute(sql`
      SELECT DISTINCT
        st.StateID,
        st.CountryID,
        st.StateName
      FROM mst_statedata st
      INNER JOIN mst_citydata ci
        ON ci.StateID = st.StateID
      WHERE st.ActiveStatus = 1
      ${countryId !== null ? sql`AND st.CountryID = ${countryId}` : sql``}
      ORDER BY st.StateName ASC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getStatesWithCities]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};
