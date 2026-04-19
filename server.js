require("dotenv").config({ quiet: true });

const chalk = require("chalk");
const { sequelize } = require("./models");
const app = require("./app");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log(chalk.green("[DB] Connected successfully."));

    app.listen(PORT, () => {
      console.log(chalk.blue(`[SERVER] Running on http://localhost:${PORT}`));
    });
  } catch (error) {
    console.error(chalk.red("[BOOT ERROR] Failed to start server."));
    console.error(chalk.red(error.message));
    process.exit(1);
  }
};

startServer();
