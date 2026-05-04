const express = require('express');
const router = express.Router();
const { registrarVenta, listarVentas } = require('../controllers/ventaController');
const { verificarToken, verificarRol } = require('../middleware/auth');

router.get('/', verificarToken, verificarRol('ADMIN', 'VENDEDOR'), listarVentas);
router.post('/', verificarToken, verificarRol('ADMIN', 'VENDEDOR'), registrarVenta);

module.exports = router;