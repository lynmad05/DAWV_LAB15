const { Category } = require('../models');

const getAll = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json({ success: true, message: 'Categorías obtenidas', data: categories });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al obtener categorías', error: error.message });
    }
};

const create = async (req, res) => {
    try {
        const { nombre } = req.body;
        const category = await Category.create({ nombre });
        res.status(201).json({ success: true, message: 'Categoría creada', data: category });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al crear categoría', error: error.message });
    }
};

const remove = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findByPk(id);
        if (!category) return res.status(404).json({ success: false, message: 'Categoría no encontrada' });
        await category.destroy();
        res.json({ success: true, message: 'Categoría eliminada' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al eliminar categoría', error: error.message });
    }
};

module.exports = { getAll, create, remove };