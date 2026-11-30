const express = require('express');
const router = express.Router();

const onibusController = require('../controllers/onibusController');

router.get('/onibus', onibusController.listar);
router.get('/onibus/cadastrar', onibusController.formularioCadastro);
router.post('/onibus/cadastrar', onibusController.cadastrar);
router.get('/onibus/editar/:id', onibusController.formularioEdicao);
router.post('/onibus/editar/:id', onibusController.editar);
router.post('/onibus/excluir/:id', onibusController.excluir);

module.exports = router;