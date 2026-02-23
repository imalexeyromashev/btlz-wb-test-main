import knex from "#postgres/knex.js";

// Интерфейс лежит здесь просто для удобства, понятное дело что в реальном коде его тут не будет

interface WbBoxTariff {
    warehouseName: string;
    boxDeliveryCoefExpr: string;
    boxStorageCoefExpr: string;
}

export async function upsertTariffs(date: string, data: WbBoxTariff[]) {
    for (const item of data) {
        await knex("tariffs")
            .insert({
                date,
                warehouse_id: 0,
                warehouse_name: item.warehouseName,
                box_type_id: 1,
                storage_coef_expr: parseFloat(item.boxStorageCoefExpr?.replace(',', '.') || '0'),
                delivery_coef_expr: parseFloat(item.boxDeliveryCoefExpr?.replace(',', '.') || '0'),
            })
            .onConflict(["date", "warehouse_id", "box_type_id"])
            .merge();
    }
}