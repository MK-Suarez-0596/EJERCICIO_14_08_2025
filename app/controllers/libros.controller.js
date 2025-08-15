const db = require("../models");

const Libros = db.libros;
console.log("DEBUG MODELO Libros:", Libros);
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.titulo) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const libro = {
        id: req.body.id,
        titulo: req.body.titulo,
        autor: req.body.autor,
        anioPublicacion: req.body.anioPublicacion,
        genero: req.body.genero,
        disponible: req.body.disponible
    };

    Libros.create(libro)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Content."
            });
        });
};

// Obtener todos los libros o filtrarlos por titulo
exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    var condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Libros.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving contents."
            });
        });
};

// Obtener un solo libro por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Libros.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Content with id=${id} not found.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Content with id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Libros.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Content was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Content with id=${id}. Maybe Content was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Content with id=" + id
            });
        });
};

// Eliminar un libro por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Libros.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Content was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Content with id=${id}. El Contenido no fue encontrado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Content with id=" + id
            });
        });
};
