import { getDataPage } from "../models/dataPageModel.js";

export default class DatapageController {
    static getDataPage(req, res) {
        try {
            const data = getDataPage();
            res.json(data);
        } catch (error) {
            console.error("Error fetching data:", error);
            res.status(500).json({ error: "Failed to fetch data" });
        }
    }
};