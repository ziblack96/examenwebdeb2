const express = require("express");
const cors = require("cors");
const Productos = require("./Modelos/Productos");
const sequelize = require("./conection/db");

const app = express();

app.use(cors());
app.use(express.json());

// Representar a través de un gráfico Lineal (Line Chart) el valor promedio de productos por
// categoría

app.get("/promediocategoria", async (req, res) => {
  try {
    const result = await Productos.findAll({
      attributes: [
        "category_code",
        [sequelize.fn("AVG", sequelize.col("VALUE")), "Valor Promedio"],
      ],
      group: ["category_code"],
    });

    if (result.length > 0) {
      res.status(200).json(result);
    } else {
      res.status(400).json({
        error: error,
        message: "No se pudo obtener informacion deseada",
      });
    }
  } catch (error) {
    return res.status(500).json({
      error: "Erorr al obtener los valores solicitados",
      error: error.message,
    });
  }
});

app.listen(3000, () => console.log("Ejecutando Backend"));
