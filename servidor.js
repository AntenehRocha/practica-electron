import Router from "express";
import express from "express";
import mandarDatos from "./script.js";

const app = express();
const router = Router();

app.use(express.json());

app.use(router);

app.use(express.static(`${import.meta.dirname}/public`));

router.use("/mandarDatos", mandarDatos);

app.listen(3000, () => {
  console.log("el servidor esta en el puerto 3000");
});
