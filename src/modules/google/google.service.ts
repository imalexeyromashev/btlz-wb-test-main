import { google } from "googleapis";
import knex from "#postgres/knex.js";
import env from "#config/env/env.js";

const auth = new google.auth.JWT(
    env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    undefined,
    env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    ["https://www.googleapis.com/auth/spreadsheets"]
);

export async function updateSpreadsheet(spreadsheetId: string) {
    const sheets = google.sheets({ version: "v4", auth });

    const tariffs = await knex("tariffs")
        .select("*")
        .orderBy("delivery_coef", "asc");

    const values = [
        [
            "date",
            "warehouse_id",
            "warehouse_name",
            "box_type_id",
            "storage_coef",
            "delivery_coef",
        ],
        ...tariffs.map((t) => [
            t.date,
            t.warehouse_id,
            t.warehouse_name,
            t.box_type_id,
            t.storage_coef,
            t.delivery_coef,
        ]),
    ];

    await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: "stocks_coefs!A1",
        valueInputOption: "RAW",
        requestBody: { values },
    });
}