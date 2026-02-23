import cron from "node-cron";
import { fetchBoxTariffs } from "../modules/wb/wb.clients.js";
import { upsertTariffs } from "#modules/tariffs/tariff.service.js";

function today() {
    return new Date().toISOString().split("T")[0];
}

export function startWbJob() {
    cron.schedule("0 * * * *", async () => {
        console.log("Fetching WB tariffs...");

        const date = today();

        const result = await fetchBoxTariffs(date);

        const data = result.response?.data ?? [];

        await upsertTariffs(date, data);

        console.log("WB tariffs updated");
    });
}