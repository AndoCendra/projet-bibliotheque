const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Adherent = sequelize.define("Adherent", {
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  telephone: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: "adherents",
  timestamps: true
});

module.exports = Adherent;