const express = require("express");
const router = express.Router();
const empruntController = require("../controllers/empruntController");

router.post("/", empruntController.create);
router.get("/", empruntController.getAll);
router.put("/return/:id", empruntController.returnBook);

module.exports = router;