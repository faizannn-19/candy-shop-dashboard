const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  "candy_shop",
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: "localhost",
    dialect: "mysql",
  },
);

module.exports = sequelize;
