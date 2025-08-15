const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER,dbConfig.PASSWORD,{
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    dialectOptions:{
        ssl:{
            require: true,
            rejectUnauthorized: false
        }
    },
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle
    }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.estudiantes = require("./estudiantes.model.js")(sequelize, Sequelize);
db.prestamos = require("./prestamos.model.js")(sequelize, Sequelize);
db.libros = require("./libros.model.js")(sequelize, Sequelize);

db.libros.hasMany(db.prestamos, { foreignKey: 'libroId' });
db.prestamos.belongsTo(db.libros, { foreignKey: 'libroId' });

db.estudiantes.hasMany(db.prestamos, { foreignKey: 'estudianteId' });
db.prestamos.belongsTo(db.estudiantes, { foreignKey: 'estudianteId' });

module.exports = db;