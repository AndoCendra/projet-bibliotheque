const Adherent = require("../models/Adherent");

exports.create = async (req, res) => {
  try {
    const adherent = await Adherent.create(req.body);
    res.status(201).json(adherent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const adherents = await Adherent.findAll();
    res.json(adherents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const adherent = await Adherent.findByPk(req.params.id);
    if (!adherent) return res.status(404).json({ message: "Adhérent introuvable" });
    res.json(adherent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const adherent = await Adherent.findByPk(req.params.id);
    if (!adherent) return res.status(404).json({ message: "Adhérent introuvable" });
    await adherent.update(req.body);
    res.json(adherent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const adherent = await Adherent.findByPk(req.params.id);
    if (!adherent) return res.status(404).json({ message: "Adhérent introuvable" });
    await adherent.destroy();
    res.json({ message: "Adhérent supprimé" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};