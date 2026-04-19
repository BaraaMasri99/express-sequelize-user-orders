require("dotenv").config({ quiet: true });

const baseConfig = {
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "user_orders_db",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3307,
  dialect: process.env.DB_DIALECT || "mysql",
  logging: false,
};

module.exports = {
  development: baseConfig,
  test: {
    ...baseConfig,
    database: process.env.DB_TEST_NAME || `${baseConfig.database}_test`,
  },
  production: {
    ...baseConfig,
  },
};
