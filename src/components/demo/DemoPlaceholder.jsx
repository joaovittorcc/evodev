function DemoPlaceholder({ label }) {
  return (
    <div className="h-full flex items-center justify-center bg-[#F5F5F5] text-center px-6">
      <div>
        <div className="text-5xl mb-4">🛠️</div>
        <h2 className="text-xl font-semibold text-[#042C53] mb-2">Demonstração em construção</h2>
        <p className="text-gray-500 text-sm max-w-xs mx-auto">
          A demo interativa de {label} ainda está sendo preparada. Volte em breve!
        </p>
      </div>
    </div>
  )
}

export default DemoPlaceholder
