
import knex from "#postgres/knex.js";

// Интерфейс лежит здесь просто для удобства, понятное дело что в реальном коде его тут не будет

interface WbBoxTariff {
    warehouseID: number;
    warehouseName: string;
    boxTypeID: number;
    storageCoef: number;
    deliveryCoef: number;
}

export async function upsertTariffs(date: string, data: WbBoxTariff[]) {
    for (const item of data) {
        await knex("tariffs")
            .insert({
                date,
                warehouse_id: item.warehouseID,
                warehouse_name: item.warehouseName,
                box_type_id: item.boxTypeID,
                storage_coef: item.storageCoef,
                delivery_coef: item.deliveryCoef,
            })
            .onConflict(["date", "warehouse_id", "box_type_id"])
            .merge();
    }
}
