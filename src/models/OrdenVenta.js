const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrdenVenta = sequelize.define('OrdenVenta', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fecha: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  total: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }
});

module.exports = OrdenVenta;