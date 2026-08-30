const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Livre = sequelize.define("Livre", {
  titre: {
    type: DataTypes.STRING,
    allowNull: false
  },

  auteur: {
    type: DataTypes.STRING,
    allowNull: false
  },

  isbn: {
    type: DataTypes.STRING,
    unique: true
  },

  disponible: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

module.exports = Livre;