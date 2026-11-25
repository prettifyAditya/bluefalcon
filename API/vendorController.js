const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

const normalizeBoolean = (value) => {
  if (value === true || value === 1 || value === "1") return 1;
  return 0;
};

const normalizeString = (value) => {
  if (value === undefined || value === null) return "";
  return String(value).trim();
};

const parseVendorStores = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string") return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

const safeNumber = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

const generateVendorCode = () => `V-${Date.now().toString().slice(-8)}`;
const generateStoreCode = () => `VS-${Date.now().toString().slice(-8)}`;

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

const validateVendorPayload = (payload) => {
  const errors = {};

  if (!normalizeString(payload.VendorName)) {
    errors.VendorName = "Vendor name is required.";
  }

  if (!normalizeString(payload.VendorEmailID)) {
    errors.VendorEmailID = "Vendor email is required.";
  } else if (!validateEmail(payload.VendorEmailID)) {
    errors.VendorEmailID = "Please enter a valid vendor email.";
  }

  if (!normalizeString(payload.VendorPhoneNo)) {
    errors.VendorPhoneNo = "Vendor phone number is required.";
  } else if (normalizeString(payload.VendorPhoneNo).replace(/\D/g, "").length < 10) {
    errors.VendorPhoneNo = "Vendor phone number must be at least 10 digits.";
  }

  if (!normalizeString(payload.VendorCompanyName)) {
    errors.VendorCompanyName = "Vendor company name is required.";
  }

  if (!normalizeString(payload.VendorFullAddress)) {
    errors.VendorFullAddress = "Vendor address is required.";
  }

  if (!payload.vendorStores || !Array.isArray(payload.vendorStores) || payload.vendorStores.length === 0) {
    errors.vendorStores = "At least one store is required.";
  }

  return errors;
};

const validateStorePayload = (store) => {
  const errors = {};

  if (!normalizeString(store.VendorStoreName)) {
    errors.VendorStoreName = "Store name is required.";
  }

  if (!normalizeString(store.VendorStoreEmailID)) {
    errors.VendorStoreEmailID = "Store email is required.";
  } else if (!validateEmail(store.VendorStoreEmailID)) {
    errors.VendorStoreEmailID = "Please enter a valid store email.";
  }

  if (!normalizeString(store.VendorStorePhoneNo)) {
    errors.VendorStorePhoneNo = "Store phone number is required.";
  } else if (normalizeString(store.VendorStorePhoneNo).replace(/\D/g, "").length < 10) {
    errors.VendorStorePhoneNo = "Store phone number must be at least 10 digits.";
  }

  if (!normalizeString(store.VendorFullAddress)) {
    errors.VendorFullAddress = "Store address is required.";
  }

  if (!normalizeString(store.VendorMapLink)) {
    errors.VendorMapLink = "Store map link is required.";
  }

  if (!normalizeString(store.VendorMapIframe)) {
    errors.VendorMapIframe = "Store map iframe is required.";
  }

  return errors;
};

exports.getAllVendors = async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT
        ROW_NUMBER() OVER (ORDER BY v.VendorID DESC) AS SerialNo,
        v.VendorID,
        v.CountryID,
        v.StateID,
        v.CityID,
        v.LocationID,
        v.VendorCode,
        v.VendorName,
        v.VendorEmailID,
        v.VendorPhoneNo,
        v.VendorCompanyName,
        v.VendorFullAddress,
        v.VendorImage,
        v.VendorPanNo,
        v.IsVendorPanNoVerified,
        v.VendorAadhaarNo,
        v.IsVendorAadhaarNoVerified,
        v.VendorGSTNo,
        v.IsVendorGSTNoVerified,
        v.ActiveStatus,
        v.PostedDate,
        v.CreateBy,
        v.CreateOn,
        v.UpdatedBy,
        v.UpdatedOn,
        COUNT(vs.VendorStoreID) AS TotalStores
      FROM mst_vendordata v
      LEFT JOIN mst_vendorstoredata vs ON vs.VendorID = v.VendorID
      GROUP BY
        v.VendorID,
        v.CountryID,
        v.StateID,
        v.CityID,
        v.LocationID,
        v.VendorCode,
        v.VendorName,
        v.VendorEmailID,
        v.VendorPhoneNo,
        v.VendorCompanyName,
        v.VendorFullAddress,
        v.VendorImage,
        v.VendorPanNo,
        v.IsVendorPanNoVerified,
        v.VendorAadhaarNo,
        v.IsVendorAadhaarNoVerified,
        v.VendorGSTNo,
        v.IsVendorGSTNoVerified,
        v.ActiveStatus,
        v.PostedDate,
        v.CreateBy,
        v.CreateOn,
        v.UpdatedBy,
        v.UpdatedOn
      ORDER BY v.VendorID DESC
    `);

    return res.json({
      success: true,
      data: result[0],
    });
  } catch (err) {
    console.error("[getAllVendors]", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

exports.getVendorById = async (req, res) => {
  const { VendorID } = req.query;

  if (!VendorID || !Number.isInteger(Number(VendorID)) || Number(VendorID) <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid VendorID is required",
    });
  }

  try {
    const vendorResult = await db.execute(sql`
      SELECT *
      FROM mst_vendordata
      WHERE VendorID = ${Number(VendorID)}
      LIMIT 1
    `);

    const vendorRows = vendorResult[0];

    if (!vendorRows || vendorRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    const storeResult = await db.execute(sql`
      SELECT *
      FROM mst_vendorstoredata
      WHERE VendorID = ${Number(VendorID)}
      ORDER BY VendorStoreID ASC
    `);

    return res.json({
      success: true,
      data: {
        ...vendorRows[0],
        vendorStores: storeResult[0],
      },
    });
  } catch (err) {
    console.error("[getVendorById]", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

exports.saveOrUpdateVendor = async (req, res) => {
  const rawPayload = req.body || {};
  const payload = {
    ...rawPayload,
    vendorStores: parseVendorStores(rawPayload.vendorStores),
    VendorImage: req.files?.VendorImage?.[0]?.filename || rawPayload.VendorImage || null,
    VendorPanNo: req.files?.VendorPanNoFile?.[0]?.filename || rawPayload.VendorPanNo || null,
    VendorAadhaarNo: req.files?.VendorAadhaarNoFile?.[0]?.filename || rawPayload.VendorAadhaarNo || null,
    VendorGSTNo: req.files?.VendorGSTNoFile?.[0]?.filename || rawPayload.VendorGSTNo || null,
  };

  const vendorErrors = validateVendorPayload(payload);

  if (Object.keys(vendorErrors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: vendorErrors,
    });
  }

  const vendorStores = Array.isArray(payload.vendorStores) ? payload.vendorStores : [];
  const storeValidationErrors = vendorStores.map((store) => validateStorePayload(store));

  if (storeValidationErrors.some((storeErr) => Object.keys(storeErr).length > 0)) {
    return res.status(400).json({
      success: false,
      message: "Store validation failed",
      errors: {
        vendorStores: storeValidationErrors,
      },
    });
  }

  const currentTime = new Date();
  const vendorName = normalizeString(payload.VendorName);
  const vendorEmail = normalizeString(payload.VendorEmailID).toLowerCase();
  const vendorCode = normalizeString(payload.VendorCode) || generateVendorCode();
  const activeStatus = normalizeBoolean(payload.ActiveStatus);
  const vendorID = payload.VendorID ? Number(payload.VendorID) : null;

  try {
    const duplicateResult = await db.execute(sql`
      SELECT VendorID
      FROM mst_vendordata
      WHERE (
        LOWER(VendorCode) = LOWER(${vendorCode})
        OR LOWER(VendorEmailID) = LOWER(${vendorEmail})
      )
      ${vendorID ? sql`AND VendorID != ${vendorID}` : sql``}
      LIMIT 1
    `);

    const duplicateRows = duplicateResult[0];

    if (duplicateRows && duplicateRows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Vendor code or email already exists",
      });
    }

    let targetVendorID = vendorID;

    if (vendorID) {
      const existingResult = await db.execute(sql`
        SELECT VendorID
        FROM mst_vendordata
        WHERE VendorID = ${vendorID}
        LIMIT 1
      `);

      const existingRows = existingResult[0];

      if (!existingRows || existingRows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Vendor not found",
        });
      }

      await db.execute(sql`
        UPDATE mst_vendordata
        SET
          CountryID = ${safeNumber(payload.CountryID)},
          StateID = ${safeNumber(payload.StateID)},
          CityID = ${safeNumber(payload.CityID)},
          LocationID = ${safeNumber(payload.LocationID)},
          VendorCode = ${vendorCode},
          VendorName = ${vendorName},
          VendorEmailID = ${vendorEmail},
          VendorPhoneNo = ${normalizeString(payload.VendorPhoneNo)},
          VendorCompanyName = ${normalizeString(payload.VendorCompanyName)},
          VendorFullAddress = ${normalizeString(payload.VendorFullAddress)},
          VendorImage = ${normalizeString(payload.VendorImage) || null},
          VendorPanNo = ${normalizeString(payload.VendorPanNo) || null},
          IsVendorPanNoVerified = ${normalizeBoolean(payload.IsVendorPanNoVerified)},
          VendorAadhaarNo = ${normalizeString(payload.VendorAadhaarNo) || null},
          IsVendorAadhaarNoVerified = ${normalizeBoolean(payload.IsVendorAadhaarNoVerified)},
          VendorGSTNo = ${normalizeString(payload.VendorGSTNo) || null},
          IsVendorGSTNoVerified = ${normalizeBoolean(payload.IsVendorGSTNoVerified)},
          ActiveStatus = ${activeStatus},
          UpdatedBy = ${normalizeString(payload.UpdatedBy) || null},
          UpdatedOn = ${currentTime}
        WHERE VendorID = ${vendorID}
      `);
    } else {
      const createdResult = await db.execute(sql`
        INSERT INTO mst_vendordata (
          CountryID,
          StateID,
          CityID,
          LocationID,
          VendorCode,
          VendorName,
          VendorEmailID,
          VendorPhoneNo,
          VendorCompanyName,
          VendorFullAddress,
          VendorImage,
          VendorPanNo,
          IsVendorPanNoVerified,
          VendorAadhaarNo,
          IsVendorAadhaarNoVerified,
          VendorGSTNo,
          IsVendorGSTNoVerified,
          ActiveStatus,
          PostedDate,
          CreateBy,
          CreateOn
        )
        VALUES (
          ${safeNumber(payload.CountryID)},
          ${safeNumber(payload.StateID)},
          ${safeNumber(payload.CityID)},
          ${safeNumber(payload.LocationID)},
          ${vendorCode},
          ${vendorName},
          ${vendorEmail},
          ${normalizeString(payload.VendorPhoneNo)},
          ${normalizeString(payload.VendorCompanyName)},
          ${normalizeString(payload.VendorFullAddress)},
          ${normalizeString(payload.VendorImage) || null},
          ${normalizeString(payload.VendorPanNo) || null},
          ${normalizeBoolean(payload.IsVendorPanNoVerified)},
          ${normalizeString(payload.VendorAadhaarNo) || null},
          ${normalizeBoolean(payload.IsVendorAadhaarNoVerified)},
          ${normalizeString(payload.VendorGSTNo) || null},
          ${normalizeBoolean(payload.IsVendorGSTNoVerified)},
          ${activeStatus},
          ${currentTime},
          ${normalizeString(payload.CreateBy) || null},
          ${currentTime}
        )
      `);

      const vendorInsertResult = createdResult && createdResult[0] ? createdResult[0] : [];
      const insertedId = vendorInsertResult.insertId || vendorInsertResult[0]?.insertId;
      targetVendorID = insertedId ? Number(insertedId) : null;

      if (!targetVendorID) {
        return res.status(500).json({
          success: false,
          message: "Could not create vendor record",
        });
      }
    }

    if (!targetVendorID) {
      return res.status(400).json({
        success: false,
        message: "Vendor ID is missing",
      });
    }

    await db.execute(sql`DELETE FROM mst_vendorstoredata WHERE VendorID = ${targetVendorID}`);

    for (const store of vendorStores) {
      const storeCode = normalizeString(store.VendorStoreCode) || generateStoreCode();
      const storePayload = {
        VendorID: targetVendorID,
        CountryID: safeNumber(store.CountryID),
        StateID: safeNumber(store.StateID),
        CityID: safeNumber(store.CityID),
        LocationID: safeNumber(store.LocationID),
        VendorStoreCode: storeCode,
        VendorStoreName: normalizeString(store.VendorStoreName),
        VendorStoreEmailID: normalizeString(store.VendorStoreEmailID).toLowerCase(),
        VendorStorePhoneNo: normalizeString(store.VendorStorePhoneNo),
        VendorFullAddress: normalizeString(store.VendorFullAddress),
        VendorMapLink: normalizeString(store.VendorMapLink),
        VendorMapIframe: normalizeString(store.VendorMapIframe),
        VendorStoreLatitude: normalizeString(store.VendorStoreLatitude) || null,
        VendorStoreLongitude: normalizeString(store.VendorStoreLongitude) || null,
        ActiveStatus: normalizeBoolean(store.ActiveStatus),
      };

      await db.execute(sql`
        INSERT INTO mst_vendorstoredata (
          VendorID,
          CountryID,
          StateID,
          CityID,
          LocationID,
          VendorStoreCode,
          VendorStoreName,
          VendorStoreEmailID,
          VendorStorePhoneNo,
          VendorFullAddress,
          VendorMapLink,
          VendorMapIframe,
          VendorStoreLatitude,
          VendorStoreLongitude,
          ActiveStatus,
          PostedDate,
          CreateBy,
          CreateOn
        )
        VALUES (
          ${storePayload.VendorID},
          ${storePayload.CountryID},
          ${storePayload.StateID},
          ${storePayload.CityID},
          ${storePayload.LocationID},
          ${storePayload.VendorStoreCode},
          ${storePayload.VendorStoreName},
          ${storePayload.VendorStoreEmailID},
          ${storePayload.VendorStorePhoneNo},
          ${storePayload.VendorFullAddress},
          ${storePayload.VendorMapLink},
          ${storePayload.VendorMapIframe},
          ${storePayload.VendorStoreLatitude},
          ${storePayload.VendorStoreLongitude},
          ${storePayload.ActiveStatus},
          ${currentTime},
          ${normalizeString(payload.CreateBy) || normalizeString(payload.UpdatedBy) || null},
          ${currentTime}
        )
      `);
    }

    return res.status(vendorID ? 200 : 201).json({
      success: true,
      message: vendorID ? "Vendor updated successfully" : "Vendor created successfully",
    });
  } catch (err) {
    console.error("[saveOrUpdateVendor]", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

exports.updateActiveStatus = async (req, res) => {
  const { VendorID, ActiveStatus, UpdatedBy } = req.body;

  if (!VendorID || ActiveStatus === undefined || ![0, 1].includes(Number(ActiveStatus))) {
    return res.status(400).json({
      success: false,
      message: "Missing or invalid Vendor ID/Status",
    });
  }

  try {
    await db.execute(sql`
      UPDATE mst_vendordata
      SET
        ActiveStatus = ${Number(ActiveStatus)},
        UpdatedBy = ${UpdatedBy || null},
        UpdatedOn = NOW()
      WHERE VendorID = ${Number(VendorID)}
    `);

    return res.json({
      success: true,
      message: "Vendor status updated successfully",
    });
  } catch (err) {
    console.error("[updateVendorActiveStatus]", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

exports.deleteVendor = async (req, res) => {
  const id = Number(req.params.VendorID);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid VendorID is required",
    });
  }

  try {
    const result = await db.execute(sql`
      SELECT VendorID
      FROM mst_vendordata
      WHERE VendorID = ${id}
      LIMIT 1
    `);

    const rows = result[0];

    if (!rows || rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    await db.execute(sql`DELETE FROM mst_vendorstoredata WHERE VendorID = ${id}`);
    await db.execute(sql`DELETE FROM mst_vendordata WHERE VendorID = ${id}`);

    return res.json({
      success: true,
      message: "Vendor deleted successfully",
    });
  } catch (err) {
    console.error("[deleteVendor]", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};
