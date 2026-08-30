const router = require("express").Router();

const livreController =
require("../controllers/livreController");

router.get("/", livreController.getAll);

router.get("/:id", livreController.getOne);

router.post("/", livreController.create);

router.put("/:id", livreController.update);

router.delete("/:id", livreController.delete);

module.exports = router;