const { sql } = require("drizzle-orm");
const { db } = require("../db/dbconnection");

exports.getAllLeads = async (req, res) => {
    try {
        const result = await db.execute(sql`
            SELECT 
                ROW_NUMBER() OVER (ORDER BY ContactID DESC) AS SerialNo,
                ContactID, FullName, EmailID, PhoneNo,
                CompanyName, EquipmentModel, EquipmentMake,
                Message, MessageReply, MessageReply AS LeadReply,
                EnquiryStatus, EnquiryStatus AS LeadStatus,
                EnquiryType, EnquiryFor,
                PageName,
                DATE_FORMAT(PostedDate, '%d %b %Y') AS PostedDate, IsRead
            FROM mst_contact_us 
            ORDER BY ContactID DESC
        `);
        const rows = result[0];
        res.json(rows);
    } catch (err) {
        console.error("[getAllLeads]", err);
        res.status(500).json({ error: "Database error", details: err.message });
    }
};

exports.saveNewEnquiry = async (req, res) => {
    try {
        const {
            FullName,
            EmailID = null,
            PhoneNo = null,
            CompanyName = null,
            EquipmentModel = null,
            EquipmentMake = null,
            Message = null,
            MessageReply = null,
            EnquiryStatus = "New",
            EnquiryType = null,
            EnquiryFor = null,
            PageName = "/thank-you",
        } = req.body;

        const currentTime = new Date();
        const IsRead = 0;
        const result = await db.execute(sql`
            INSERT INTO mst_contact_us (
                FullName, EmailID, PhoneNo, CompanyName,
                EquipmentModel, EquipmentMake, Message, MessageReply,
                EnquiryStatus, EnquiryType, EnquiryFor, PageName,
                PostedDate, IsRead
            ) VALUES (
                ${FullName}, ${EmailID}, ${PhoneNo}, ${CompanyName},
                ${EquipmentModel}, ${EquipmentMake}, ${Message}, ${MessageReply},
                ${EnquiryStatus}, ${EnquiryType}, ${EnquiryFor}, ${PageName},
                ${currentTime}, ${IsRead}
            )
        `);
        res.json({
            success: true,
            message: "Enquiry submitted successfully!",
            contactId: result[0].insertId,
        });
    } catch (err) {
        console.error("[saveNewEnquiry]", err);
        res.status(500).json({
            success: false,
            message: "Failed to save enquiry",
            error: err.message,
        });
    }
};

exports.updateLeadStatus = async (req, res) => {
  try {
    const { ContactID, LeadStatus, Remark } = req.body;

    const id = Number(ContactID);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid ContactID is required",
      });
    }

    if (!LeadStatus || !String(LeadStatus).trim()) {
      return res.status(400).json({
        success: false,
        message: "LeadStatus is required",
      });
    }

    if (!Remark || !String(Remark).trim()) {
      return res.status(400).json({
        success: false,
        message: "Remark is required",
      });
    }

    const existing = await db.execute(sql`
      SELECT ContactID
      FROM mst_contact_us
      WHERE ContactID = ${id}
      LIMIT 1
    `);

    if (!existing[0]?.length) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    await db.execute(sql`
      UPDATE mst_contact_us
      SET
        EnquiryStatus = ${String(LeadStatus).trim()},
        MessageReply = ${String(Remark).trim()}
      WHERE ContactID = ${id}
    `);

    return res.json({
      success: true,
      message: "Lead status updated successfully",
    });

  } catch (err) {
    console.error("[updateLeadStatus]", err);

    return res.status(500).json({
      success: false,
      message: err.message || "Database error",
    });
  }
};

exports.deleteEnquiry = async (req, res) => {
    try {
        const ContactID = req.params.ContactID;
        const result = await db.execute(sql`DELETE FROM mst_contact_us WHERE ContactID = ${ContactID}`);
        if (result[0].affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Enquiry not found" });
        }
        res.json({ success: true, message: "Enquiry deleted successfully" });
    } catch (err) {
        console.error("[deleteEnquiry]", err);
        res.status(500).json({ success: false, message: "Database error" });
    }
};