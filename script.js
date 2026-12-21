import { connectToMongoDB } from "./conexion.js";
import { Router } from "express";

const router = Router();

router.post("/", async (req, res) => {
  const nombre = req.body.nombre;
  const opinion = req.body.opinion;

  const conexion = await connectToMongoDB();

  const baseDatos = conexion.db("proyecto-electron");

  await baseDatos.collection("datos-formulario").insertOne({
    nombre: nombre,
    opinion: opinion,
  });

  res.json({
    status: 200,
    mensaje: "los datos han sido enviados correctamente",
  });
});

export default router;
