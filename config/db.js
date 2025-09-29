// config/db.js
const { Sequelize } = require("sequelize");

// create connection
const sequelize = new Sequelize("ebook_db", "root", "kimani", {
  host: "localhost",
  dialect: "mysql", // using mysql2 driver
  logging: false,   // disable SQL query logging (optional)
});

module.exports = sequelize;
