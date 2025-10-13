const { Sequelize } = require('sequelize');
const path = require('path');

// Configure Sequelize instance to use SQLite for local development
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '..', 'database.sqlite'),
    logging: false
});

module.exports = sequelize;
