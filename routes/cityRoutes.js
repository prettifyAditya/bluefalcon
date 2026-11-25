
const express = require("express");
const router = express.Router();

const cityController = require("../API/cityController");
const verifyToken = require("../middleware/verifyToken");

router.get("/all-cities", verifyToken, cityController.getAllCities);
router.get("/fill-city-data", verifyToken, cityController.getCityById);
router.get("/states-by-country", verifyToken, cityController.getStatesByCountry);
router.get("/countries-with-cities", verifyToken, cityController.getCountriesWithCities);
router.get("/states-with-cities", verifyToken, cityController.getStatesWithCities);
router.post("/save-or-update-city", verifyToken, cityController.saveOrUpdateCity);
router.patch("/update-city-status", verifyToken, cityController.updateActiveStatus);
router.delete("/delete-city/:CityID", verifyToken, cityController.deleteCity);
module.exports = router;
