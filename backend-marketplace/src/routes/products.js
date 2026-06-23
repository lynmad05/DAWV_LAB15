const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/product.controller');
const { verifyToken, verifyAdmin } = require('../middlewares/auth.middleware');

router.get('/', getAll);           // público
router.get('/:id', getById);       // público
router.post('/', verifyToken, verifyAdmin, create);        // solo ADMIN
router.put('/:id', verifyToken, verifyAdmin, update);      // solo ADMIN
router.delete('/:id', verifyToken, verifyAdmin, remove);   // solo ADMIN

module.exports = router;