import fs from "fs";
import path from "path";

// eslint-disable-next-line no-undef
const dataPath = path.join(process.cwd(), "app_data", "data.json");
const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

export const dataConnection = {
  getData: () => {
    return data;
  },
};