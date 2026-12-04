import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  //const [loading, setLoading] = useState(true);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      setUser(storedUser);
      console.log("Usuario cargado desde localStorage:", storedUser);
    } catch (error) {
      console.error("No se pudo leer el usuario:", error);
      setUser(null);
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 p-6 text-white">
        <p>Cargando usuario...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Título */}
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>

      {/* Tarjeta del usuario */}
      <div className="max-w-md bg-gray-800 rounded-xl shadow-md overflow-hidden border-2 border-blue-300">
        <div className="p-6 flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300"
            alt={user.username || "Usuario"}
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
          />

          <h2 className="mt-4 text-2xl font-semibold text-white">
            {user.username || "Usuario"}
          </h2>

          <div className="mt-4 w-full space-y-3">
            <div>
              <p className="text-sm text-white">Correo electrónico</p>
              <p className="font-medium text-white">
                {user.email || "Datos no encontrados"}
              </p>
            </div>

            <div>
              <p className="text-sm text-white">Dirección</p>
              <p className="font-medium text-white">
                {user.address || "Datos no encontrados"}
              </p>
            </div>
            <button
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              onClick={logout}
            >
              Salir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
