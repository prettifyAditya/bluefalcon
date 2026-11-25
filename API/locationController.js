
const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

// GET: All Locations
exports.getAllLocations = async (req, res) => {
  try {
    const { CountryID, StateID, CityID, ActiveStatus } = req.query;

    const conditions = [];

    const addFilter = (value, column, name) => {
      if (value !== undefined && value !== "") {
        const id = Number(value);

        if (!Number.isInteger(id) || id <= 0) {
          throw new Error(`Invalid ${name}`);
        }

        conditions.push(sql`${column} = ${id}`);
      }
    };

    addFilter(CountryID, sql`l.CountryID`, "CountryID");
    addFilter(StateID, sql`l.StateID`, "StateID");
    addFilter(CityID, sql`l.CityID`, "CityID");

    if (ActiveStatus !== undefined && ActiveStatus !== "") {
      if (!["0", "1"].includes(String(ActiveStatus))) {
        return res.status(400).json({
          success: false,
          message: "Invalid ActiveStatus",
        });
      }

      conditions.push(sql`l.ActiveStatus = ${Number(ActiveStatus)}`);
    }

    const whereClause = conditions.length
      ? sql`WHERE ${sql.join(conditions, sql` AND `)}`
      : sql``;

    const result = await db.execute(sql`
      SELECT
        ROW_NUMBER() OVER (ORDER BY l.LocationID DESC) AS SerialNo,
        l.LocationID,
        l.CountryID,
        l.StateID,
        l.CityID,
        l.LocationName,
        l.LocationCode,
        l.ActiveStatus,
        l.CreateBy,
        l.CreateOn,
        l.UpdatedBy,
        l.UpdatedOn,
        c.CountryName,
        s.StateName,
        ct.CityName AS ParentCityName
      FROM mst_locationdata l
      LEFT JOIN mst_countrydata c
        ON c.CountryID = l.CountryID
      LEFT JOIN mst_statedata s
        ON s.StateID = l.StateID
      LEFT JOIN mst_citydata ct
        ON ct.CityID = l.CityID
      ${whereClause}
      ORDER BY l.LocationID DESC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getAllLocations]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// GET: Location By ID
exports.getLocationById = async (req, res) => {
  const id = Number(req.query.LocationID);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid LocationID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT
        l.*,
        c.CountryName,
        s.StateName,
        ct.CityName AS ParentCityName
      FROM mst_locationdata l
      LEFT JOIN mst_countrydata c
        ON c.CountryID = l.CountryID
      LEFT JOIN mst_statedata s
        ON s.StateID = l.StateID
      LEFT JOIN mst_citydata ct
        ON ct.CityID = l.CityID
      WHERE l.LocationID = ${id}
      LIMIT 1
    `);

    if (!result[0]?.length) {
      return res.status(404).json({
        success: false,
        message: "Location not found",
      });
    }

    return res.json({
      success: true,
      data: result[0][0],
    });
  } catch (err) {
    console.error("[getLocationById]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// POST: Save Or Update Location
exports.saveOrUpdateLocation = async (req, res) => {
  const {
    LocationID,
    CountryID,
    StateID,
    CityID,
    LocationName,
    LocationCode,
    ActiveStatus = 1,
    CreateBy = null,
    UpdatedBy = null,
  } = req.body;

  // IDs
  const id =
    LocationID === undefined || LocationID === null || LocationID === ""
      ? null
      : Number(LocationID);

  const countryId = Number(CountryID);
  const stateId = Number(StateID);
  const cityId = Number(CityID);

  // FORM VALUES
  const name = String(LocationName || "").trim();
  const code = String(LocationCode ?? "").trim();
  const status = Number(ActiveStatus);

  // VALIDATE LOCATION ID
  if (id !== null && (!Number.isInteger(id) || id <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Invalid LocationID",
    });
  }

  // VALIDATE COUNTRY, STATE AND CITY
  if (
    !Number.isInteger(countryId) || countryId <= 0 ||
    !Number.isInteger(stateId) || stateId <= 0 ||
    !Number.isInteger(cityId) || cityId <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Please select a valid country, state and city",
    });
  }

  // VALIDATE LOCATION NAME
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "LocationName is required",
    });
  }

  if (name.length > 255) {
    return res.status(400).json({
      success: false,
      message: "LocationName cannot exceed 255 characters",
    });
  }

  // VALIDATE 6 DIGIT PIN CODE
  if (!/^\d{6}$/.test(code)) {
    return res.status(400).json({
      success: false,
      message: "LocationCode must be a valid 6-digit PIN code",
    });
  }

  // VALIDATE STATUS
  if (![0, 1].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "ActiveStatus must be 0 or 1",
    });
  }

  try {
    // VALIDATE COUNTRY, STATE AND CITY RELATIONSHIP
    const parentResult = await db.execute(sql`
      SELECT ct.CityID
      FROM mst_citydata ct
      INNER JOIN mst_statedata s
        ON s.StateID = ct.StateID
      WHERE ct.CityID = ${cityId}
        AND ct.CountryID = ${countryId}
        AND ct.StateID = ${stateId}
        AND s.CountryID = ${countryId}
      LIMIT 1
    `);

    if (!parentResult[0]?.length) {
      return res.status(400).json({
        success: false,
        message: "Selected country, state and city do not match",
      });
    }

    // CHECK DUPLICATE LOCATION NAME WITHIN SAME CITY
    const duplicateResult = await db.execute(sql`
      SELECT LocationID
      FROM mst_locationdata
      WHERE CityID = ${cityId}
        AND LOWER(LocationName) = LOWER(${name})
        ${id !== null ? sql`AND LocationID <> ${id}` : sql``}
      LIMIT 1
    `);

    if (duplicateResult[0]?.length) {
      return res.status(409).json({
        success: false,
        message: "Location name already exists in this city",
      });
    }

    // UPDATE LOCATION
    if (id !== null) {
      const existingResult = await db.execute(sql`
        SELECT LocationID
        FROM mst_locationdata
        WHERE LocationID = ${id}
        LIMIT 1
      `);

      if (!existingResult[0]?.length) {
        return res.status(404).json({
          success: false,
          message: "Location not found",
        });
      }

      await db.execute(sql`
        UPDATE mst_locationdata
        SET
          CountryID = ${countryId},
          StateID = ${stateId},
          CityID = ${cityId},
          LocationName = ${name},
          LocationCode = ${code},
          ActiveStatus = ${status},
          UpdatedBy = ${UpdatedBy || null},
          UpdatedOn = NOW()
        WHERE LocationID = ${id}
      `);

      return res.json({
        success: true,
        message: "Location updated successfully",
      });
    }

    // INSERT NEW LOCATION
    await db.execute(sql`
      INSERT INTO mst_locationdata (
        CountryID,
        StateID,
        CityID,
        LocationName,
        LocationCode,
        ActiveStatus,
        CreateBy,
        CreateOn
      )
      VALUES (
        ${countryId},
        ${stateId},
        ${cityId},
        ${name},
        ${code},
        ${status},
        ${CreateBy || UpdatedBy || null},
        NOW()
      )
    `);

    return res.status(201).json({
      success: true,
      message: "Location created successfully",
    });

  } catch (err) {
    console.error("[saveOrUpdateLocation]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};


// PATCH: Update Active Status
exports.updateActiveStatus = async (req, res) => {
  const { LocationID, ActiveStatus, UpdatedBy } = req.body;

  const id = Number(LocationID);
  const status = Number(ActiveStatus);

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    ![0, 1].includes(status) ||
    ActiveStatus === undefined
  ) {
    return res.status(400).json({
      success: false,
      message: "Valid LocationID and ActiveStatus are required",
    });
  }

  try {
    const existing = await db.execute(sql`
      SELECT LocationID
      FROM mst_locationdata
      WHERE LocationID = ${id}
      LIMIT 1
    `);

    if (!existing[0]?.length) {
      return res.status(404).json({
        success: false,
        message: "Location not found",
      });
    }

    await db.execute(sql`
      UPDATE mst_locationdata
      SET
        ActiveStatus = ${status},
        UpdatedBy = ${UpdatedBy || null},
        UpdatedOn = NOW()
      WHERE LocationID = ${id}
    `);

    return res.json({
      success: true,
      message: "Location status updated successfully",
    });
  } catch (err) {
    console.error("[updateActiveStatus]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

// DELETE: Location
exports.deleteLocation = async (req, res) => {
  const id = Number(req.params.LocationID);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid LocationID is required",
    });
  }

  try {
    const existing = await db.execute(sql`
      SELECT LocationID
      FROM mst_locationdata
      WHERE LocationID = ${id}
      LIMIT 1
    `);

    if (!existing[0]?.length) {
      return res.status(404).json({
        success: false,
        message: "Location not found",
      });
    }

    await db.execute(sql`
      DELETE FROM mst_locationdata
      WHERE LocationID = ${id}
    `);

    return res.json({
      success: true,
      message: "Location deleted successfully",
    });
  } catch (err) {
    console.error("[deleteLocation]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

exports.getAllLocationDropDown = async (req, res) => {
  try {
    const [countryResult, stateResult, cityResult] = await Promise.all([
      // COUNTRIES
      db.execute(sql`
        SELECT
          CountryID,
          CountryName,
          ActiveStatus
        FROM mst_countrydata
        ORDER BY CountryName ASC
      `),

      // STATES
      db.execute(sql`
        SELECT
          StateID,
          CountryID,
          StateName,
          ActiveStatus
        FROM mst_statedata
        ORDER BY StateName ASC
      `),

      // CITIES
      db.execute(sql`
        SELECT
          CityID,
          CountryID,
          StateID,
          CityName,
          ActiveStatus
        FROM mst_citydata
        ORDER BY CityName ASC
      `),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        countries: countryResult[0] || [],
        states: stateResult[0] || [],
        cities: cityResult[0] || [],
      },
    });
  } catch (err) {
    console.error("[getAllLocationDropDown]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};
