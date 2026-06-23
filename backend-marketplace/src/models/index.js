const sequelize = require('../config/database');
const Product = require('./Product');
const Category = require('./Category');
const User = require('./User');

// Asociaciones
Category.hasMany(Product, { foreignKey: 'CategoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'CategoryId', as: 'category' });

module.exports = { sequelize, Product, Category, User };