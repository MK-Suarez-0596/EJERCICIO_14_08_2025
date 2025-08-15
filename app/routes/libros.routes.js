module.exports = app => {
    const libros = require("../controllers/libros.controller");
    var router = require("express").Router();

    //create
    router.post("/create/", libros.create);
    //create
    router.delete("/delete/:id", libros.delete);
    //create
    router.get("/", libros.findAll);
    //create
    router.get("/:id", libros.findOne);
    //create
    router.put("/update/:id", libros.update);

    app.use("/api/libros", router);
};