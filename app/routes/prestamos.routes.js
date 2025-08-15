module.exports = app => {
    const prestamos = require("../controllers/prestamos.controller");
    var router = require("express").Router();

    //create
    router.post("/create/", prestamos.create);
    //create
    router.delete("/delete/:id", prestamos.delete);
    //create
    router.get("/", prestamos.findAll);
    //create
    router.get("/:id", prestamos.findOne);
    //create
    router.put("/update/:id", prestamos.update);

    app.use("/api/prestamos", router);
};