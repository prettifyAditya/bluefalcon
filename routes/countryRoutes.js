
const express = require("express");
const router = express.Router();
const countryController = require("../API/countryController");
const verifyToken = require("../middleware/verifyToken");

router.get("/all-countrys", verifyToken, countryController.getAllCountries);
router.get("/fill-country-data", verifyToken, countryController.getCountryById);
router.post("/save-or-update-country", verifyToken, countryController.saveOrUpdateCountry);
router.patch("/update-active-status", verifyToken, countryController.updateActiveStatus);
router.delete("/delete-country/:CountryID", verifyToken, countryController.deleteCountry);

module.exports = router;
