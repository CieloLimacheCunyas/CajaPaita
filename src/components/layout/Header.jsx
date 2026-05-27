export default function Header({ titulo }) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <h1 className="text-lg font-semibold text-gray-700">{titulo}</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">Bienvenido, Usuario</span>
        <div className="w-8 h-8 bg-paita-red rounded-full flex items-center justify-center text-white text-sm font-bold">
          U
        </div>
      </div>
    </div>
  )
}
