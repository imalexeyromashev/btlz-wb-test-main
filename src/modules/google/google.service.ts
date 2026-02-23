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
        .orderBy("delivery_coef_expr", "asc");

    const values = [
        [
            "date",
            "warehouse_name",
            "storage_coef_expr",
            "delivery_coef_expr",
        ],
        ...tariffs.map((t) => [
            t.date,
            t.warehouse_name,
            t.storage_coef_expr,
            t.delivery_coef_expr,
        ]),
    ];

    await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: "stocks_coefs!A1",
        valueInputOption: "RAW",
        requestBody: { values },
    });
}