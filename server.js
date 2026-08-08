const dotenv = require("dotenv");
dotenv.config({ path: ".env.development" });

const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const db = require("./app/models");

db.sequelize.sync()
    .then(() => {
        console.log("Base de datos sincronizada correctamente.");
    })
    .catch(err => {
        console.log("Error al sincronizar:");
        console.log(err.message);
    });

app.get("/", (req, res) => {
    res.status(200).json({
        message: "API Catálogo funcionando correctamente"
    });
});

// Rutas
require("./app/routes/contenido.route.js")(app);

const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});