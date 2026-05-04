const express = require('express');
const router = express.Router();
const { listar, crear } = require('../controllers/laboratorioController');
const { verificarToken, verificarRol } = require('../middleware/auth');

router.get('/', verificarToken, listar);
router.post('/', verificarToken, verificarRol('ADMIN', 'ALMACEN'), crear);

module.exports = router;