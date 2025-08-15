module.exports = app => {
    const estudiantes = require("../controllers/estudiantes.controller");
    const prestamosCtrl = require("../controllers/prestamos.controller"); // Importar controlador de préstamos
    var router = require("express").Router();

    //create
    router.post("/create/", estudiantes.create);
    //delete
    router.delete("/delete/:id", estudiantes.delete);
    //get all
    router.get("/", estudiantes.findAll);
    //get by id
    router.get("/:id", estudiantes.findOne);
    //update
    router.put("/update/:id", estudiantes.update);
    router.get("/:id/prestamos", prestamosCtrl.findByEstudiante); // Usar función específica

    app.use("/api/estudiantes", router);
};