import express from "express";
const router = express.Router();

import DatapageController from "../controllers/dataPageController.js";

router.get("/", DatapageController.getDataPage);

export default router;