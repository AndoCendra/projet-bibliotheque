const Emprunt = require("../models/Emprunt");
const Livre = require("../models/Livre");

exports.create = async (req, res) => {
  try {
    const { livreId, adherentId, dateEmprunt } = req.body;

    // Vérifier si le livre est disponible
    const livre = await Livre.findByPk(livreId);
    if (!livre) return res.status(404).json({ message: "Livre introuvable" });
    if (!livre.disponible) return res.status(400).json({ message: "Livre déjà emprunté" });

    // Créer l'emprunt
    const emprunt = await Emprunt.create({ livreId, adherentId, dateEmprunt });

    // Mettre le livre indisponible
    await livre.update({ disponible: false });

    res.status(201).json(emprunt);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getAll = async (req, res) => {
  const emprunts = await Emprunt.findAll({ include: [Livre, "Adherent"] });
  res.json(emprunts);
};

exports.returnBook = async (req, res) => {
  try {
    const emprunt = await Emprunt.findByPk(req.params.id, { include: [Livre] });
    if (!emprunt) return res.status(404).json({ message: "Emprunt introuvable" });

    // Mettre à jour dateRetour
    emprunt.dateRetour = new Date();
    await emprunt.save();

    // Remettre le livre disponible
    await emprunt.Livre.update({ disponible: true });

    res.json(emprunt);
  } catch (error) {
    res.status(500).json(error);
  }
};