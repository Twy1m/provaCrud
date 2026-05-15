const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Beneficio = db.define('beneficio', {
    codigo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_do_colaborador: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    cargo: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    salario_base: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    horas_mes_HO: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    categoria_aux: {
        type: DataTypes.STRING(8),
        allowNull: false
    },
    beneficio: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
},{
    timestamps: false
})

module.exports = Beneficio