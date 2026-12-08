const express = require("express")
const cors = require("cors")
const app = express()
const path = require("path")
const condominioRoutes = require("./src/routes/condominioRoutes");
const reservaRoutes = require("./src/routes/reservaRoutes");
const espacoRoutes = require("./src/routes/espacoRoutes");
const avisoRoutes = require("./src/routes/avisoRoutes");
const usuarioRoutes = require("./src/routes/usuarioRoutes");
const visitanteRoutes = require("./src/routes/visitanteRoutes");
const encomendaRoutes = require("./src/routes/encomendaRoutes");
const nivelRoutes = require("./src/routes/nivelRoutes");
const { rotaProtegida } = require("./src/middlewares");
const { login, dashboard } = require("./src/controllers/usuarioController");

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.post("/login", login);

app.get("/dashboard", rotaProtegida, dashboard);
app.use("/condominios",rotaProtegida, condominioRoutes);
app.use("/reservas", rotaProtegida, reservaRoutes);
app.use("/espacos", rotaProtegida, espacoRoutes);
app.use("/avisos", rotaProtegida, avisoRoutes);
app.use("/usuarios", rotaProtegida, usuarioRoutes);
app.use("/visitantes", rotaProtegida, visitanteRoutes);
app.use("/encomendas", rotaProtegida, encomendaRoutes);
app.use("/niveis", rotaProtegida, nivelRoutes);




app.listen(8000, () => {
    console.log("http://localhost:8000");
    
})