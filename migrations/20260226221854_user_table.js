/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
    const exists = await knex.schema.hasTable('users');

    if (!exists) {
        await knex.schema.createTable('users', function(table) {
            table.increments('user_id').primary();
            table.timestamp('created_dt').notNullable().defaultTo(knex.fn.now());
            table.integer('created_by');
            table.timestamp('updated_dt');
            table.integer('updated_by');
            table.integer('app_role_id');
            table.date('start_dt');
            table.date('end_dt');
            table.timestamp('last_login_dt');
            table.string('rt_email', 100);
            table.string('rt_externalidentifier', 100);
            table.string('rt_firstname', 100);
            table.string('rt_lastname', 100);
            table.string('rt_fullname', 200);
            table.integer('rt_id');
            table.string('rt_sid', 100);
        });
    }
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('users');
};
