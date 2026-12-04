import { Field, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";

const SignUpSchema = Yup.object().shape({
  username: Yup.string().required("Requerido"),
  email: Yup.string()
    .email("Correo electrónico no válido")
    .required("Requerido"),
  password: Yup.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("Requerido"),
  address: Yup.string().required("Requerido"),
});

export default function Register() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center px-6 py-10 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img
          src="/logo_p!er.png"
          alt="Your Company"
          className="mx-auto h-25 w-auto"
        />
        <h2 className="mt-3 text-center text-2xl/9 font-bold tracking-tight text-white">
          Crea una nueva cuenta
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <Formik
          initialValues={{ username: "", email: "", password: "", address: "" }}
          validationSchema={SignUpSchema}
          onSubmit={async (values) => {
            console.log("values", values);
            try {
              const response = await fetch(
                "http://localhost:3306/api/auth/register",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(values),
                },
              );
              console.log("response", await response.json());
              if (response.ok) {
                alert("Usuario registrado exitosamente");
                navigate("/login");
              }
            } catch (error) {
              console.error("Error al registrar usuario:", error);
              alert("Error", error.message);
            }
          }}
        >
          {({ values, handleSubmit, errors }) => (
            <form noValidate onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-100"
                >
                  Nombre de pila
                </label>
                <div className="mt-2">
                  <Field
                    id="username"
                    type="text"
                    name="username"
                    autoComplete="current-user"
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                  />
                </div>
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm/6 font-medium text-gray-100"
                  >
                    Dirección de correo electrónico
                  </label>
                </div>
                <div className="mt-2">
                  <Field
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="current-email"
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                  />
                </div>
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm/6 font-medium text-gray-100"
                  >
                    Contraseña
                  </label>
                </div>
                <div className="mt-2">
                  <Field
                    id="password"
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                  />
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="address"
                    className="block text-sm/6 font-medium text-gray-100"
                  >
                    Domicilio
                  </label>
                </div>
                <div className="mt-2">
                  <Field
                    id="address"
                    type="text"
                    name="address"
                    autoComplete="current-address"
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                  />
                </div>
                <ErrorMessage
                  name="address"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  Crear ahora
                </button>
              </div>
            </form>
          )}
        </Formik>

        <p className="mt-10 text-center text-sm/6 text-gray-400">
          ¿Eres miembro?
          <Link
            to="/login"
            className="font-semibold text-indigo-400 hover:text-indigo-300"
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
