export interface IUser {
  id?: number;
  username: string;
  email: string;
  password?: string; // Opcional para cuando ocultemos la contraseña en las respuestas
  address: string;
}
