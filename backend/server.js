const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());
app.get("/api/apartamentos", (req, res) =>{
    conexion.query("SELECT * FROM apartamentos", (error, resultados) =>{
        if (error) {
            return res.status(500).json({error: error.message});
            }
            res.json(resultados);
        }
    );
});

app.post("/api/apartamentos", (req, res) =>{
    const { Numero, Torre, Estado } = req.body;
    conexion.query("INSERT INTO apartamentos (Numero, Torre, Estado) VALUES (?, ?, ?)",
        [NUmero, Torre, Estado], 
        (error, resultado) =>{
            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }
            res.json({mensaje:"Apartamento creado correctamente"});
        }
    );
});

app.get("/", (req, res) => {
    res.json({mensaje:"Backend de colibri funcionando correctamente"});
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en puerto ${PORT}`);
});