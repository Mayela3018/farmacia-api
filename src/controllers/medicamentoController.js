const { Medicamento } = require('../models');

const listar = async (req, res) => {
  try {
    const medicamentos = await Medicamento.findAll();
    res.json(medicamentos);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al listar', error: err.message });
  }
};

const crear = async (req, res) => {
  try {
    const { nombre, precio, stock, fecha_vencimiento } = req.body;
    const medicamento = await Medicamento.create({ nombre, precio, stock, fecha_vencimiento });
    res.status(201).json({ mensaje: 'Medicamento creado', medicamento });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al crear', error: err.message });
  }
};

const actualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const medicamento = await Medicamento.findByPk(id);
    if (!medicamento) return res.status(404).json({ mensaje: 'No encontrado' });
    await medicamento.update(req.body);
    res.json({ mensaje: 'Medicamento actualizado', medicamento });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar', error: err.message });
  }
};

const eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    const medicamento = await Medicamento.findByPk(id);
    if (!medicamento) return res.status(404).json({ mensaje: 'No encontrado' });
    await medicamento.destroy();
    res.json({ mensaje: 'Medicamento eliminado' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar', error: err.message });
  }
};

module.exports = { listar, crear, actualizar, eliminar };