import { useState, useEffect } from "react"

const movimientos = [
  { id: 1, descripcion: "Deposito en cuenta", monto: "+S/ 1,500.00", fecha: "20/05/2026", tipo: "entrada" },
  { id: 2, descripcion: "Pago de servicio", monto: "-S/ 85.00", fecha: "19/05/2026", tipo: "salida" },
  { id: 3, descripcion: "Transferencia recibida", monto: "+S/ 300.00", fecha: "18/05/2026", tipo: "entrada" },
  { id: 4, descripcion: "Retiro cajero", monto: "-S/ 200.00", fecha: "17/05/2026", tipo: "salida" },
]

function StatCard({ label, value, sub, borderColor, iconBg, icon, delay }) {
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), delay) }, [])
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`bg-white rounded-2xl shadow p-5 border-l-4 ${borderColor} cursor-pointer transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${hovered ? "shadow-xl scale-105" : ""}`}
      style={{ transform: hovered ? "scale(1.03)" : "scale(1)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${iconBg}`}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </div>
  )
}

export default function Dashboard() {
  const [saldoVisible, setSaldoVisible] = useState(true)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  return (
    <div className="flex flex-col gap-6">

      {/* Banner bienvenida */}
      <div className={`relative overflow-hidden bg-gradient-to-r from-red-700 via-paita-red to-red-500 rounded-2xl p-6 text-white shadow-lg transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
        <div className="absolute bottom-0 right-20 w-24 h-24 bg-white opacity-5 rounded-full -mb-8"></div>
        <p className="text-sm opacity-80 font-light">Bienvenida de nuevo</p>
        <h2 className="text-3xl font-extrabold mt-1 tracking-tight">Cielo Limache</h2>
        <p className="text-sm opacity-60 mt-1">Martes, 26 de Mayo 2026</p>
        <div className="mt-4 flex gap-2">
          <span className="bg-white bg-opacity-20 text-white text-xs px-3 py-1 rounded-full">Cuenta activa</span>
          <span className="bg-white bg-opacity-20 text-white text-xs px-3 py-1 rounded-full">Verificada</span>
        </div>
      </div>

      {/* Tarjetas */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard
          delay={100}
          label="Saldo disponible"
          value={saldoVisible ? "S/ 4,250.00" : "S/ ••••••"}
          sub="Cuenta de Ahorros"
          borderColor="border-paita-red"
          iconBg="bg-red-100"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-paita-red" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatCard
          delay={200}
          label="Credito activo"
          value="S/ 12,000.00"
          sub="Prestamo personal"
          borderColor="border-yellow-400"
          iconBg="bg-yellow-100"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>}
        />
        <StatCard
          delay={300}
          label="Proximo pago"
          value="S/ 450.00"
          sub="Vence 30/05/2026"
          borderColor="border-green-400"
          iconBg="bg-green-100"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
        />
      </div>

      {/* Movimientos */}
      <div className={`bg-white rounded-2xl shadow p-5 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-gray-700">Ultimos movimientos</h3>
          <button
            onClick={() => setSaldoVisible(!saldoVisible)}
            className="text-xs text-paita-red border border-paita-red px-3 py-1 rounded-full hover:bg-paita-red hover:text-white transition-all duration-200"
          >
            {saldoVisible ? "Ocultar saldo" : "Mostrar saldo"}
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b">
              <th className="pb-2 font-medium">Descripcion</th>
              <th className="pb-2 font-medium">Fecha</th>
              <th className="pb-2 text-right font-medium">Monto</th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((m, i) => (
              <tr key={m.id} className="border-b last:border-0 hover:bg-red-50 transition-colors duration-150 cursor-pointer group">
                <td className="py-3 text-gray-700 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full transition-transform duration-200 group-hover:scale-125 ${m.tipo === "entrada" ? "bg-green-400" : "bg-red-400"}`}></span>
                  {m.descripcion}
                </td>
                <td className="py-3 text-gray-400">{m.fecha}</td>
                <td className={`py-3 text-right font-bold ${m.tipo === "entrada" ? "text-green-500" : "text-red-500"}`}>
                  {m.monto}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Productos */}
      <div className={`bg-white rounded-2xl shadow p-5 transition-all duration-700 delay-500 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
        <h3 className="text-base font-bold text-gray-700 mb-4">Productos activos</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-paita-red to-red-800 rounded-2xl p-5 text-white shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full -mr-6 -mt-6"></div>
            <p className="text-xs opacity-60 mb-3 font-light">CajaPaita</p>
            <p className="font-bold text-base">Tarjeta Paita Cash</p>
            <p className="text-xs opacity-60 mt-4 tracking-widest">**** **** **** 4521</p>
            <div className="flex justify-end mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl p-5 text-white shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full -mr-6 -mt-6"></div>
            <p className="text-xs opacity-60 mb-3 font-light">CajaPaita</p>
            <p className="font-bold text-base">Cuenta de Ahorros</p>
            <p className="text-xs opacity-60 mt-4 tracking-widest">N 00123456789</p>
            <div className="flex justify-end mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
