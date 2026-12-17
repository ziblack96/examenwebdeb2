const { DataTypes } = require("sequelize");
const sequelize = require("../conection/db");

const Productos = sequelize.define(
  "Productos",
  {
    partnumber: {
      type: DataTypes.STRING,
    },
    productType: {
      type: DataTypes.STRING,
    },
    category_code: {
      type: DataTypes.STRING,
    },
    brand_code: {
      type: DataTypes.STRING,
    },
    family_code: {
      type: DataTypes.STRING,
    },
    line_code: {
      type: DataTypes.STRING,
    },
    productSegment_code: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.STRING,
    },
    value: {
      type: DataTypes.DOUBLE,
    },
    valueCurrency: {
      type: DataTypes.STRING,
    },
    productname: {
      type: DataTypes.STRING,
    },
    description: {
      type: DataTypes.STRING,
    },
    plannerCode: {
      type: DataTypes.STRING,
    },
    sourceLink: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "productos",
    timestamps: false,
  },
);
