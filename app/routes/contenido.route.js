module.exports = app => {
    const contenidos = require("../controllers/contenido.controller.js");
    const router = require("express").Router();

    router.post("/", contenidos.create);
    router.get("/", contenidos.findAll);
    router.get("/nombre/:nombre", contenidos.findByName);
    router.get("/:id", contenidos.findOne);
    router.put("/:id", contenidos.update);
    router.delete("/:id", contenidos.delete);

    app.use("/api/contenidos", router);
};