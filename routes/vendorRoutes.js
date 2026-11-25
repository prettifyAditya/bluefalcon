const express = require("express");
const router = express.Router();
const vendorController = require("../API/vendorController");
const verifyToken = require("../middleware/verifyToken");
const upload = require("../middleware/upload");

router.get("/all-vendors", verifyToken, vendorController.getAllVendors);
router.get("/fill-vendor-data", verifyToken, vendorController.getVendorById);
router.post(
  "/save-or-update-vendor",
  verifyToken,
  upload.fields([
    { name: "VendorImage", maxCount: 1 },
    { name: "VendorPanNoFile", maxCount: 1 },
    { name: "VendorAadhaarNoFile", maxCount: 1 },
    { name: "VendorGSTNoFile", maxCount: 1 },
  ]),
  vendorController.saveOrUpdateVendor,
);
router.patch("/update-active-status", verifyToken, vendorController.updateActiveStatus);
router.delete("/delete-vendor/:VendorID", verifyToken, vendorController.deleteVendor);

module.exports = router;
