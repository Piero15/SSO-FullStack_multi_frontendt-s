import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";
import { IUser } from "../interfaces/user.interface";

// Definimos una clase que extienda de Model y use la interfaz
export class UserModel extends Model<IUser> implements IUser {
  declare id: number;
  declare username: string;
  declare email: string;
  declare password: string;
  declare address: string;
}

UserModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // No permite emails duplicados
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "users",
  },
);
