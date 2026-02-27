import express from "express";

const app = express();
//import viewRoutes from "../routes/viewRoutes.js";
import dataPageRoutes from "./routes/dataPageRoutes.js";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//app.use("/", viewRoutes);
app.use("/api/data", dataPageRoutes);

export default app;