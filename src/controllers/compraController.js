const { OrdenCompra, DetalleCompra, Medicamento, Laboratorio } = require('../models');

const registrarCompra = async (req, res) => {
  try {
    const { laboratorioId, detalles } = req.body;
    // detalles: [{ medicamentoId, cantidad, precio_unitario }]

    const laboratorio = await Laboratorio.findByPk(laboratorioId);
    if (!laboratorio) return res.status(404).json({ mensaje: 'Laboratorio no encontrado' });

    let total = 0;
    const orden = await OrdenCompra.create({ laboratorioId, total });

    for (const d of detalles) {
      await DetalleCompra.create({
        ordenCompraId: orden.id,
        medicamentoId: d.medicamentoId,
        cantidad: d.cantidad,
        precio_unitario: d.precio_unitario
      });
      total += d.cantidad * d.precio_unitario;

      // Actualizar stock
      const med = await Medicamento.findByPk(d.medicamentoId);
      if (med) await med.update({ stock: med.stock + d.cantidad });
    }

    await orden.update({ total });
    res.status(201).json({ mensaje: 'Compra registrada', ordenId: orden.id, total });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al registrar compra', error: err.message });
  }
};

const listarCompras = async (req, res) => {
  try {
    const compras = await OrdenCompra.findAll({ include: ['Laboratorio'] });
    res.json(compras);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar', error: err.message });
  }
};

module.exports = { registrarCompra, listarCompras };