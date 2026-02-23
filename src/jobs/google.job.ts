import cron from "node-cron";
import knex from "#postgres/knex.js";
import { updateSpreadsheet } from "#modules/google/google.service.js";

export function startGoogleJob() {
    cron.schedule("10 * * * *", async () => {
        console.log("Updating Google Sheets...");

        const sheets = await knex("spreadsheets").select("spreadsheet_id");

        for (const sheet of sheets) {
            try {
                await updateSpreadsheet(sheet.spreadsheet_id);
            } catch (error) {
                console.error(`Failed to update sheet ${sheet.spreadsheet_id}:`, error);
            }
        }

        console.log("Google Sheets updated");
    });
}
