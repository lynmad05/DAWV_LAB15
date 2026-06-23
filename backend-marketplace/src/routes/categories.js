const express = require('express');
const router = express.Router();
const { getAll, create, remove } = require('../controllers/category.controller');
const { verifyToken, verifyAdmin } = require('../middlewares/auth.middleware');

router.get('/', getAll);                              // público
router.post('/', verifyToken, verifyAdmin, create);   // solo ADMIN
router.delete('/:id', verifyToken, verifyAdmin, remove); // solo ADMIN

module.exports = router;