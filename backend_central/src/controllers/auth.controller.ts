import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AuthService } from "../services/auth.service";

export const register = async (req: Request, res: Response): Promise<any> => {
  try {
    const { username, email, password, address } = req.body;

    if (!username || !email || !password || !address) {
      return res
        .status(400)
        .json({ message: "Todos los campos son obligatorios." });
    }

    const userExists = await AuthService.findByEmail(email);
    if (userExists) {
      return res
        .status(400)
        .json({ message: "El correo electrónico ya está registrado." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await AuthService.createUser({
      username,
      email,
      password: hashedPassword,
      address,
    });

    return res.status(201).json({
      message: "Usuario registrado con éxito.",
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        address: newUser.address,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error en el registro." });
  }
};

export const login = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email y contraseña requeridos." });
    }

    const user = await AuthService.findByEmail(email);
    if (!user || !user.password) {
      return res.status(401).json({ message: "Credenciales inválidas " });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas." });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || "secret_fallback",
      { expiresIn: "1h" },
    );

    return res.status(200).json({
      message: "Inicio de sesión exitoso.",
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error en el login." });
  }
};

export const getDashboardData = async (
  req: Request,
  res: Response,
): Promise<any> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No autorizado, falta token." });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret_fallback",
    );

    const user = await AuthService.findById(decoded.id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    return res.status(200).json({
      message: "Datos obtenidos.",
      user,
    });
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado." });
  }
};
