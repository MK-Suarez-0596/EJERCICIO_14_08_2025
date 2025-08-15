module.exports = (sequelize, Sequelize) => {
    const  Libros = sequelize.define("libros",{
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true, 
            autoIncrement: true},
        titulo: {type: Sequelize.STRING},
        autor: {type: Sequelize.STRING},
        anioPublicacion: {type: Sequelize.INTEGER},
        genero: {type: Sequelize.STRING},
        disponible: {type: Sequelize.BOOLEAN}
    });
    return Libros;
};