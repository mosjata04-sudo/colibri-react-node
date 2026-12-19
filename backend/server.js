const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());


// LISTAR APARTAMENTOS
app.get("/api/apartamentos", (req, res) => {

    conexion.query(
        "SELECT * FROM apartamentos",
        (error, resultados) => {

            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            res.json(resultados);
        }
    );

});


// CREAR APARTAMENTO
app.post("/api/apartamentos", (req, res) => {

    const { Numero, Torre, Estado } = req.body;

    conexion.query(
        "INSERT INTO apartamentos (Numero, Torre, Estado) VALUES (?, ?, ?)",
        [Numero, Torre, Estado],
        (error, resultado) => {

            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            res.json({
                mensaje: "Apartamento creado correctamente"
            });

        }
    );

});

app.delete("/api/apartamentos/:id", (req, res) => {
    const id = req.params.id;

    conexion.query("DELETE FROM apartamentos WHERE ID = ?", 
        [id], (error, resultado) => {
            if (error) { 
                return res.status(500).json ({
                    error: error.message
                });
            }
            res.json({mensaje: "Aparatamento eliminado correctamente"});
        } );
});

app.put("/api/apartamentos/:id", (req, res) => {
    const id = req.params.id;
    const { Numero, Torre, Estado } = req.body;

    conexion.query (`UPDATE apartamentos
        SET Numero = ?, Torre = ?, Estado = ? WHERE ID = ?`,
        [Numero, Torre, Estado, id], 
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    error: error.message
                });
            }

            res.json({mensaje: "Apartamento actualizado correctamente"});
        }
    );
});

app.get("/api/residentes", (req, res) => {
    conexion.query("SELECT * FROM residentes", (error, resultados) =>{
        if (error){
            return res.status(500).json({
                error: error.message
            });
        }
        res.json(resultados);
    }
);
});

app.post("/api/residentes", (req, res) => {
    const {
        Nombre,
        Email,
        Telefono,
        Apartamento_ID } = req.body;

        if (!Nombre || !Apartamento_ID) {
        return res.status(400).json({
            error: "Nombre y apartamento son obligatorios"
        });
    }

        conexion.query(
            "INSERT INTO residentes (Nombre, Email, Telefono, Apartamento_ID) VALUES (?, ?, ?, ?)",
            [Nombre,
                Email,
                Telefono,
                Apartamento_ID
            ],
            (error, resultado) => {
                if (error) {
                    console.error("Error SQL al guardar residente:", error);

                    return res.status(500).json({
                        error: error.message
                });
            }
            res.json({
                mensaje:"Residente creado correctamente"
            });
        }
        );
});

//ELIMINAR RESIDENTE
app.delete("/api/residentes/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "ID del residente no es valido"
        });
    } 

    conexion.query("DELETE FROM residentes WHERE ID = ?", [id], (error, resultado) => {
        if (error) {
            console.error("Error al eliminar residente", error);
            return res.status(500).json ({
                error: "No se pudo eliminar el residente"
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json ({
                error:"Residente no encontrado"
            });
        }

        res.json ({mensaje: "Residente eliminado correctamente"})
    })
})

//ACTUALIZAR RESIDENTE
app.put("/api/residentes/:id", (req, res) => {
    const id = Number(req.params.id);
    const {
        Nombre,
        Email,
        Telefono,
        Apartamento_ID
    } = req.body;

    //Validar el ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json ({error: "ID del residente no es valido"
        });
    }

        //VAlidar los datos
        if ( !Nombre?.trim() ||
             !Email?.trim() ||
             !Telefono.trim() ||
             !Number.isInteger(Number(Apartamento_ID)) ||
             Number(Apartamento_ID) <= 0) {

                return res.status(400).json({
                    error:"Introduce datos validos en todos los campos"
                });
             }

             conexion.query("UPDATE residentes SET Nombre = ?, Email = ?, Telefono = ?, Apartamento_ID = ? WHERE ID = ?",
                [Nombre, Email, Telefono, Number(Apartamento_ID), id],
                (error, resultado) => {
                    if (error) {
                        console.error("Error al actualizar residente:", error);
                        return res.status(500).json({
                            error:"No se puede actualizar el residente"
                        });
                    }

                    if (resultado.affectedRows === 0) {
                        return res.status(404).json ({
                            error:"Residente no encontrado"
                        });
                    }

                    res.json({
                        mensaje:"Residente actualizado correctamente"
                    });
                }
             );  
});


// RUTA PRINCIPAL
app.get("/", (req, res) => {

    res.json({
        mensaje: "Backend de Colibri funcionando correctamente"
    });

});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en puerto ${PORT}`);
});