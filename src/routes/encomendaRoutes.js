const { buscar, criar, editar, deletar } = require("../controllers/encomendaController");
const { acessoAdmin } = require("../middlewares");

const router = require("express").Router();

router.get("/", buscar);
router.post("/", criar);
router.put("/:id", editar);
router.delete("/:id", deletar);

module.exports = router;