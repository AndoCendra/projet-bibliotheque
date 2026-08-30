const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Livre = require("./Livre");
const Adherent = require("./Adherent");

const Emprunt = sequelize.define("Emprunt", {
  dateEmprunt: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  dateRetour: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
});

// Relation foreign keys
Emprunt.belongsTo(Livre, { foreignKey: "livreId" });
Emprunt.belongsTo(Adherent, { foreignKey: "adherentId" });

module.exports = Emprunt;