"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(
      "ALTER TABLE `Orders` ADD CONSTRAINT `orders_quantity_min_1` CHECK (`quantity` >= 1);"
    );

    await queryInterface.sequelize.query(
      "ALTER TABLE `Orders` ADD CONSTRAINT `orders_price_min_0` CHECK (`price` >= 0);"
    );
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      "ALTER TABLE `Orders` DROP CHECK `orders_price_min_0`;"
    );

    await queryInterface.sequelize.query(
      "ALTER TABLE `Orders` DROP CHECK `orders_quantity_min_1`;"
    );
  },
};
