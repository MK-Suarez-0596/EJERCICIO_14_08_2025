module.exports = (sequelize, Sequelize) => {
    const  Estudiantes = sequelize.define("estudiantes",{
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true, 
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING
        },
        carnet: {
            type: Sequelize.STRING
        },
        correo: {
            type: Sequelize.STRING
        }
    });
    return Estudiantes;
};