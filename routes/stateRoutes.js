
const express = require("express");
const router = express.Router();

const stateController = require("../API/stateController");
const verifyToken = require("../middleware/verifyToken");

router.get("/all-states", verifyToken, stateController.getAllStates);
router.get("/fill-state-data", verifyToken, stateController.getStateById);
router.post("/save-or-update-state", verifyToken, stateController.saveOrUpdateState);
router.patch("/update-active-status", verifyToken, stateController.updateActiveStatus);
router.delete("/delete-state/:StateID", verifyToken, stateController.deleteState);
router.get("/countries-with-states",verifyToken,stateController.getCountriesWithStates);
module.exports = router;
