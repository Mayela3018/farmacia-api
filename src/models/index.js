const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Medicamento = require('./Medicamento');
const Laboratorio = require('./Laboratorio');
const OrdenCompra = require('./OrdenCompra');
const DetalleCompra = require('./DetalleCompra');
const OrdenVenta = require('./OrdenVenta');
const DetalleVenta = require('./DetalleVenta');

// Asociaciones
Laboratorio.hasMany(OrdenCompra, { foreignKey: 'laboratorioId' });
OrdenCompra.belongsTo(Laboratorio, { foreignKey: 'laboratorioId' });

OrdenCompra.hasMany(DetalleCompra, { foreignKey: 'ordenCompraId' });
DetalleCompra.belongsTo(OrdenCompra, { foreignKey: 'ordenCompraId' });
DetalleCompra.belongsTo(Medicamento, { foreignKey: 'medicamentoId' });

Usuario.hasMany(OrdenVenta, { foreignKey: 'usuarioId' });
OrdenVenta.belongsTo(Usuario, { foreignKey: 'usuarioId' });

OrdenVenta.hasMany(DetalleVenta, { foreignKey: 'ordenVentaId' });
DetalleVenta.belongsTo(OrdenVenta, { foreignKey: 'ordenVentaId' });
DetalleVenta.belongsTo(Medicamento, { foreignKey: 'medicamentoId' });

module.exports = {
  sequelize,
  Usuario,
  Medicamento,
  Laboratorio,
  OrdenCompra,
  DetalleCompra,
  OrdenVenta,
  DetalleVenta
};