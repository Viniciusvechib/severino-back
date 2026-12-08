const { buscar, criar, editar, deletar } = require("../controllers/visitanteController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { validarDados } = require("../middlewares/visitanteMiddleware");

const pastaUploads = path.join(__dirname, "..", "..", "uploads");
fs.mkdirSync(pastaUploads, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, pastaUploads);
    },
    filename: (req, file, cb) => {
        const extensao = path.extname(file.originalname).toLowerCase();
        cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${extensao}`);
    }
})

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) {
            return cb(new Error("O arquivo enviado deve ser uma imagem"));
        }
        cb(null, true);
    }
})

const router = require("express").Router();

router.get("/", buscar);
router.post("/", upload.single("foto"), validarDados, criar);
router.put("/:id", upload.single("foto"), validarDados, editar);
router.delete("/:id", deletar);

module.exports = router;