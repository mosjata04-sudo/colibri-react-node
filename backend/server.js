const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.json({mensaje:"Backend de colibri funcionando correctamente"});
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en puerto ${PORT}`);
});