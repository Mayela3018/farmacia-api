const { Laboratorio } = require('../models');

const listar = async (req, res) => {
  try {
    const labs = await Laboratorio.findAll();
    res.json(labs);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error', error: err.message });
  }
};

const crear = async (req, res) => {
  try {
    const lab = await Laboratorio.create(req.body);
    res.status(201).json({ mensaje: 'Laboratorio creado', lab });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error', error: err.message });
  }
};

module.exports = { listar, crear };