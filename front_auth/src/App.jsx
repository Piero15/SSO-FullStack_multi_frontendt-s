import { Routes, Route } from "react-router-dom";
import Register from "./Pages/Register/page.jsx";
import Login from "./Pages/Login/page.jsx";
import Dashboard from "./Pages/Dashboard/page.jsx";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
