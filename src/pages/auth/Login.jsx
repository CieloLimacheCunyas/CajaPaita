import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TECLADO = [
  [8, 3, 5],
  [9, 1, 7],
  [0, 6, 4],
  [2, null, null],
]

export default function Login() {
  const [tipoTarjeta, setTipoTarjeta] = useState('cash')
  const [numeroTarjeta, setNumeroTarjeta] = useState('')
  const [clave, setClave] = useState('')
  const navigate = useNavigate()

  const handleTecla = (num) => {
    if (clave.length < 6) setClave(prev => prev + num)
  }

  const handleLimpiar = () => setClave('')

  const handleIngresar = () => {
    if (numeroTarjeta && clave) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Banner */}
      <div className="bg-white shadow-sm px-8 py-4 flex items-center gap-3">
        <div className="bg-paita-red text-white rounded px-3 py-1 font-bold text-xl">🏦</div>
        <span className="text-paita-red font-bold text-2xl">CajaPaita</span>
      </div>

      {/* Contenido */}
      <div className="flex justify-center items-center min-h-[calc(100vh-80px)] px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">

          <h2 className="text-gray-700 text-lg font-semibold mb-6 text-center">
            Banca por Internet
          </h2>

          {/* Tipo de tarjeta */}
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">
              Seleccione el tipo de tarjeta:
            </label>
            <select
              value={tipoTarjeta}
              onChange={e => setTipoTarjeta(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-paita-red"
            >
              <option value="cash">Tarjeta Paita Cash</option>
              <option value="debito">Tarjeta de Débito</option>
            </select>
          </div>

          {/* Número de tarjeta */}
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">
              Ingresa tu número de tarjeta:
            </label>
            <input
              type="text"
              value={numeroTarjeta}
              onChange={e => setNumeroTarjeta(e.target.value)}
              maxLength={16}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-paita-red"
              placeholder="Número de tarjeta"
            />
          </div>

          {/* Teclado virtual */}
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">
              Ingresa tu clave secreta usando el teclado virtual:
            </label>

            <div className="flex gap-3 items-start">
              {/* Grid teclado */}
              <div className="grid grid-cols-3 gap-1">
                {TECLADO.map((fila, i) =>
                  fila.map((num, j) => {
                    if (num === null) return <div key={`${i}-${j}`} />
                    return (
                      <button
                        key={`${i}-${j}`}
                        onClick={() => handleTecla(num)}
                        className="bg-paita-red text-white w-10 h-10 rounded text-sm font-bold hover:bg-red-700 transition"
                      >
                        {num}
                      </button>
                    )
                  })
                )}
              </div>

              {/* Campo clave y botones */}
              <div className="flex flex-col gap-2 flex-1">
                <input
                  type="password"
                  value={clave}
                  readOnly
                  className="border border-gray-300 rounded px-3 py-2 text-sm w-full"
                  placeholder="••••••"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleLimpiar}
                    className="flex-1 bg-gray-400 text-white py-2 rounded text-sm hover:bg-gray-500 transition"
                  >
                    Limpiar
                  </button>
                  <button
                    onClick={handleIngresar}
                    className="flex-1 bg-paita-red text-white py-2 rounded text-sm hover:bg-red-700 transition"
                  >
                    Ingresar
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Link */}
          <div className="text-center mt-2">
            <a href="#" className="text-paita-red text-sm hover:underline">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}