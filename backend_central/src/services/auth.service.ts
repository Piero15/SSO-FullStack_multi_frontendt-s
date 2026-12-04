import { UserModel } from "../models/user.model";
import { IUser } from "../interfaces/user.interface";

export class AuthService {
  // Buscar usuario por correo
  static async findByEmail(email: string) {
    return await UserModel.findOne({ where: { email } });
  }

  // Crear un nuevo usuario en MariaDB
  static async createUser(userData: IUser) {
    return await UserModel.create(userData);
  }

  // Buscar usuario por ID (excluyendo la contraseña)
  static async findById(id: number) {
    return await UserModel.findByPk(id, {
      attributes: ["id", "username", "email", "address", "createdAt"],
    });
  }
}
