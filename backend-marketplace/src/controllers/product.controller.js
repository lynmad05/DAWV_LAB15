const { Product, Category } = require('../models');

const getAll = async (req, res) => {
    try {
        const where = {};
        if (req.query.categoryId) where.CategoryId = req.query.categoryId;

        const products = await Product.findAll({
            where,
            include: [{ model: Category, as: 'category', attributes: ['id', 'nombre'] }],
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, message: 'Productos obtenidos', data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al obtener productos', error: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ model: Category, as: 'category', attributes: ['id', 'nombre'] }]
        });
        if (!product) return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        res.json({ success: true, message: 'Producto obtenido', data: product });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al obtener producto', error: error.message });
    }
};

const create = async (req, res) => {
    try {
        const { nombre, precio, descripcion, imageUrl, CategoryId } = req.body;
        const product = await Product.create({ nombre, precio, descripcion, imageUrl, CategoryId });
        res.status(201).json({ success: true, message: 'Producto creado', data: product });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Error al crear producto', error: error.message });
    }
};

const update = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        const { nombre, precio, descripcion, imageUrl, CategoryId } = req.body;
        await product.update({ nombre, precio, descripcion, imageUrl, CategoryId });
        res.json({ success: true, message: 'Producto actualizado', data: product });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Error al actualizar producto', error: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        await product.destroy();
        res.json({ success: true, message: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al eliminar producto', error: error.message });
    }
};

module.exports = { getAll, getById, create, update, remove };