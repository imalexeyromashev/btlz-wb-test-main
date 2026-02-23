/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable("tariffs", (table) => {
        table.increments("id").primary();

        table.date("date").notNullable();

        table.integer("warehouse_id").notNullable().defaultTo(0);
        table.string("warehouse_name").notNullable();

        table.integer("box_type_id").notNullable().defaultTo(1);

        table.float("storage_coef_expr").notNullable().defaultTo(0);
        table.float("delivery_coef_expr").notNullable().defaultTo(0);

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
