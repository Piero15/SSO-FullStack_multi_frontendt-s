import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT_BACK || 3000;

// Middlewares
app.use(cors()); // Permite conexiones externas (como las de React)
app.use(express.json()); // Permite recibir formato JSON en el body

// Rutas
app.use("/api/auth", authRoutes);

// Iniciar base de datos y servidor
const startServer = async () => {
  await connectDB(); // Conecta a la otra computadora
  app.listen(PORT, () => {
    console.log(`=>BACK corriendo en http://localhost:${PORT}`);
    console.log(`=>BD corriendo en http://${process.env.DB_HOST}`);
  });
};

startServer();
