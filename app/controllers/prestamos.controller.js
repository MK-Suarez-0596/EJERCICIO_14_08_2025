const db = require("../models");

const Prestamos = db.prestamos;
const Libros = db.libros;

console.log("DEBUG MODELO Prestamos:", Prestamos);
const Op = db.Sequelize.Op;

exports.create = async (req, res) => {
    if (!req.body.libroId) {
        return res.status(400).send({ message: "LibroId es requerido!" });
    }

    const t = await db.sequelize.transaction();  // Iniciar transacción

    try {
        // Verificar disponibilidad con bloqueo de fila
        const libro = await Libros.findByPk(req.body.libroId, {
            lock: t.LOCK.UPDATE,
            transaction: t
        });
        
        if (!libro) {
            await t.rollback();
            return res.status(404).send({ message: "Libro no encontrado" });
        }
        
        if (!libro.disponible) {
            await t.rollback();
            return res.status(400).send({ message: "Libro no disponible" });
        }

        const prestamo = {
            libroId: req.body.libroId,
            estudianteId: req.body.estudianteId,
            fechaPrestamo: req.body.fechaPrestamo || new Date(),
            fechaDevolucion: null
        };

        // Crear préstamo y actualizar libro en la misma transacción
        const data = await Prestamos.create(prestamo, { transaction: t });
        await libro.update({ disponible: false }, { transaction: t });
        
        await t.commit();  // Confirmar todas las operaciones
        res.send(data);
    } catch (err) {
        await t.rollback();
        res.status(500).send({
            message: "Error al data: " + err.message
        });
    }
};

// Obtener todos los prestamos o filtrarlos por libroId
exports.findAll = (req, res) => {
    const estudianteId = req.query.estudianteId;
    var condition = estudianteId ? { estudianteId: { [Op.iLike]: `%${estudianteId}%` } } : null;

    Prestamos.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving contents."
            });
        });
};

// Obtener un solo prestamo por id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamos.findByPk(id)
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

exports.update = async (req, res) => {
    const id = req.params.id;
    const t = await db.sequelize.transaction();

    try {
        const prestamo = await Prestamos.findByPk(id, { transaction: t });
        if (!prestamo) {
            await t.rollback();
            return res.status(404).send({ message: "Préstamo no encontrado" });
        }

        // Si se marca devolución
        if (req.body.fechaDevolucion) {
            await db.libros.update(
                { disponible: true }, 
                { where: { id: prestamo.libroId }, transaction: t }
            );
        }

        await Prestamos.update(req.body, {
            where: { id },
            transaction: t
        });
        
        await t.commit();
        res.send({ message: "Préstamo actualizado" });
    } catch (err) {
        await t.rollback();
        res.status(500).send({
            message: "Error actualizando préstamo: " + err.message
        });
    }
};

// Eliminar un prestamo por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Prestamos.destroy({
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

exports.findByEstudiante = async (req, res) => {
    const estudianteId = req.params.id;
    
    try {
        const data = await db.prestamos.findAll({ 
            where: { estudianteId },
            include: [{
                model: db.libros,
                attributes: ['id', 'titulo', 'autor']
            }]
        });
        
        res.send(data);
    } catch (err) {
        res.status(500).send({
            message: "Error obteniendo préstamos: " + err.message
        });
    }
};
