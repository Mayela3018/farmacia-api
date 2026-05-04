const { OrdenVenta, DetalleVenta, Medicamento } = require('../models');

const registrarVenta = async (req, res) => {
  try {
    const { detalles } = req.body;
    const usuarioId = req.usuario.id;

    // Validar stock primero
    for (const d of detalles) {
      const med = await Medicamento.findByPk(d.medicamentoId);
      if (!med) return res.status(404).json({ mensaje: `Medicamento ${d.medicamentoId} no encontrado` });
      if (med.stock < d.cantidad) {
        return res.status(400).json({ mensaje: `Stock insuficiente para ${med.nombre}. Stock actual: ${med.stock}` });
      }
    }

    let total = 0;
    const orden = await OrdenVenta.create({ usuarioId, total });

    for (const d of detalles) {
      const med = await Medicamento.findByPk(d.medicamentoId);
      await DetalleVenta.create({
        ordenVentaId: orden.id,
        medicamentoId: d.medicamentoId,
        cantidad: d.cantidad,
        precio_unitario: med.precio
      });
      total += d.cantidad * Number(med.precio);
      await med.update({ stock: med.stock - d.cantidad });
    }

    await orden.update({ total });
    res.status(201).json({ mensaje: 'Venta registrada', ordenId: orden.id, total });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al registrar venta', error: err.message });
  }
};

const listarVentas = async (req, res) => {
  try {
    const ventas = await OrdenVenta.findAll();
    res.json(ventas);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar', error: err.message });
  }
};

module.exports = { registrarVenta, listarVentas };