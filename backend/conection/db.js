const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("Productos", "root", "Honduras2026", {
  host: "localhost",
  port: 3306,
  dialect: "mysql",
});

sequelize
  .authenticate()
  .then(() => console.log("La conexion fue exitosa"))
  .catch((error) => console.log("error"));

module.exports = sequelize;
