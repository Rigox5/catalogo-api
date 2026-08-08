const db = require("../models");
const Contenido = db.contenidos;
const { Op } = require("sequelize");

// POST - CREAR
exports.create = async (req, res) => {
    try {
        const contenido = await Contenido.create({
            nombre: req.body.nombre,
            sinopsis: req.body.sinopsis,
            actores: req.body.actores,
            duracion: req.body.duracion,
            tipo: req.body.tipo,
            categoria: req.body.categoria,
            anio_lanzamiento: req.body.anio_lanzamiento
        });

        return res.status(201).json(contenido);

    } catch (error) {
        return res.status(500).json({
            message: "Error al crear el contenido",
            error: error.message
        });
    }
};

// GET ALL
exports.findAll = async (req, res) => {
    try {
        const datos = await Contenido.findAll();

        return res.status(200).json(datos);

    } catch (error) {
        return res.status(500).json({
            message: "Error al obtener los contenidos",
            error: error.message
        });
    }
};

// GET BY ID
exports.findOne = async (req, res) => {
    try {
        const contenido = await Contenido.findByPk(req.params.id);

        if (!contenido) {
            return res.status(404).json({
                message: "Contenido no encontrado"
            });
        }

        return res.status(200).json(contenido);

    } catch (error) {
        return res.status(500).json({
            message: "Error al buscar el contenido",
            error: error.message
        });
    }
};

// GET BY NAME
exports.findByName = async (req, res) => {
    try {
        const datos = await Contenido.findAll({
            where: {
                nombre: {
                    [Op.iLike]: `%${req.params.nombre}%`
                }
            }
        });

        return res.status(200).json(datos);

    } catch (error) {
        return res.status(500).json({
            message: "Error al buscar por nombre",
            error: error.message
        });
    }
};

// PUT - ACTUALIZAR
exports.update = async (req, res) => {
    try {
        const [actualizados] = await Contenido.update(req.body, {
            where: {
                id: req.params.id
            }
        });

        if (actualizados === 0) {
            return res.status(404).json({
                message: "Contenido no encontrado"
            });
        }

        return res.status(200).json({
            message: "Contenido actualizado correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error al actualizar",
            error: error.message
        });
    }
};

// DELETE - ELIMINAR
exports.delete = async (req, res) => {
    try {
        const eliminados = await Contenido.destroy({
            where: {
                id: req.params.id
            }
        });

        if (eliminados === 0) {
            return res.status(404).json({
                message: "Contenido no encontrado"
            });
        }

        return res.status(200).json({
            message: "Contenido eliminado correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error al eliminar",
            error: error.message
        });
    }
};