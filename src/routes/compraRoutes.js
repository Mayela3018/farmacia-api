const express = require('express');
const router = express.Router();
const { registrarCompra, listarCompras } = require('../controllers/compraController');
const { verificarToken, verificarRol } = require('../middleware/auth');

router.get('/', verificarToken, verificarRol('ADMIN', 'ALMACEN'), listarCompras);
router.post('/', verificarToken, verificarRol('ADMIN', 'ALMACEN'), registrarCompra);

module.exports = router;