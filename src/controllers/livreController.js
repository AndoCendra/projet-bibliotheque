const Livre = require("../models/Livre");

// ✅ CREATE
exports.create = async (req, res) => {
  try {
    const livre = await Livre.create(req.body);
    res.status(201).json(livre);
  } catch (error) {
    console.error("Erreur CREATE Livre:", error);
    res.status(500).json({
      message: "Erreur serveur lors de la création du livre",
      error: error.message
    });
  }
};

// ✅ GET ALL
exports.getAll = async (req, res) => {
  try {
    const livres = await Livre.findAll();
    res.json(livres);
  } catch (error) {
    console.error("Erreur GET ALL Livres:", error);
    res.status(500).json({
      message: "Erreur serveur lors de la récupération des livres",
      error: error.message
    });
  }
};

// ✅ GET ONE
exports.getOne = async (req, res) => {
  try {
    const livre = await Livre.findByPk(req.params.id);

    if (!livre) {
      return res.status(404).json({ message: "Livre introuvable" });
    }

    res.json(livre);
  } catch (error) {
    console.error("Erreur GET ONE Livre:", error);
    res.status(500).json({
      message: "Erreur serveur lors de la récupération du livre",
      error: error.message
    });
  }
};

// ✅ UPDATE
exports.update = async (req, res) => {
  try {
    const livre = await Livre.findByPk(req.params.id);

    if (!livre) {
      return res.status(404).json({ message: "Livre introuvable" });
    }

    await livre.update(req.body);

    res.json(livre);
  } catch (error) {
    console.error("Erreur UPDATE Livre:", error);
    res.status(500).json({
      message: "Erreur serveur lors de la mise à jour du livre",
      error: error.message
    });
  }
};

// ✅ DELETE
exports.delete = async (req, res) => {
  try {
    const livre = await Livre.findByPk(req.params.id);

    if (!livre) {
      return res.status(404).json({ message: "Livre introuvable" });
    }

    await livre.destroy();

    res.json({ message: "Livre supprimé" });
  } catch (error) {
    console.error("Erreur DELETE Livre:", error);
    res.status(500).json({
      message: "Erreur serveur lors de la suppression du livre",
      error: error.message
    });
  }
};