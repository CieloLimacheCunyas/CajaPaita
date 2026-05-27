import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/auth/Login"
import DashboardLayout from "./components/layout/DashboardLayout"
import Dashboard from "./pages/dashboard/Dashboard"
import Ahorros from "./pages/ahorros/Ahorros"
import Creditos from "./pages/creditos/Creditos"
import Transferencias from "./pages/transferencias/Transferencias"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="ahorros" element={<Ahorros />} />
          <Route path="creditos" element={<Creditos />} />
          <Route path="transferencias" element={<Transferencias />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
