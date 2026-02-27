import { dataConnection } from "../config/dataAppConfig.js";

export function getDataPage() {
    return dataConnection.getData();
}