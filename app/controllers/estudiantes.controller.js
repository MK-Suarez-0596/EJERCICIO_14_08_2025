const db = require("../models");

const Estudiantes = db.estudiantes;
console.log("DEBUG MODELO Estudiantes:", Estudiantes);
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const estudiante = {
        id: req.body.id,
        nombre: req.body.nombre,
        carnet: req.body.carnet,
        correo: req.body.correo
    };

    Estudiantes.create(estudiante)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Content."
            });
        });
};

// Obtener todos los estudiantes o filtrarlos por nombre
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Estudiantes.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving contents."
            });
        });
};

// Obtener un solo estudiante por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Estudiantes.findByPk(id)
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

    Estudiantes.update(req.body, {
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

// Eliminar un estudiante por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Estudiantes.destroy({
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
