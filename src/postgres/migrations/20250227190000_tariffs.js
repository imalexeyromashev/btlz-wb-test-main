/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable("tariffs", (table) => {
        table.increments("id").primary();

        table.date("date").notNullable();

        table.integer("warehouse_id").notNullable();
        table.string("warehouse_name").notNullable();

        table.integer("box_type_id").notNullable();

        table.float("storage_coef").notNullable();
        table.float("delivery_coef").notNullable();

        table.timestamps(true, true);

        table.unique(["date", "warehouse_id", "box_type_id"]);
    });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTable("tariffs");
}
