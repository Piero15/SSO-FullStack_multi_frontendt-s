import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME || "",
  process.env.DB_USER || "",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST,
    dialect: "mariadb",
    logging: false, // Evita saturar la consola con logs de SQL
  },
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    // sync({ alter: true }) crea la tabla si no existe o la actualiza si cambia
    await sequelize.sync({ alter: true });
    console.log("=> Conectado exitosamente a MariaDB en el servidor externo.");
  } catch (error) {
    console.error("Error al conectar a la base de datos:", error);
    process.exit(1);
  }
};
