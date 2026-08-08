module.exports = (sequelize, Sequelize) => {
    const Contenido = sequelize.define("contenido", {

        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },

        sinopsis: {
            type: Sequelize.TEXT,
            allowNull: false
        },

        actores: {
            type: Sequelize.STRING,
            allowNull: false
        },

        duracion: {
            type: Sequelize.INTEGER,
            allowNull: false
        },

        tipo: {
            type: Sequelize.STRING,
            allowNull: false
        },

        categoria: {
            type: Sequelize.STRING,
            allowNull: false
        },

        anio_lanzamiento: {
            type: Sequelize.INTEGER,
            allowNull: false
        }

    });

    return Contenido;
};