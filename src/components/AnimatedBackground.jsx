function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Grid de linhas */}
      <div className="animate-grid absolute -top-14 left-0 right-0 bottom-0
        bg-[linear-gradient(rgba(55,138,221,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(55,138,221,0.13)_1px,transparent_1px)]
        bg-[size:56px_56px]
        [mask-image:radial-gradient(ellipse_90%_75%_at_50%_35%,black_25%,transparent_78%)]" />
      {/* Nós pulsando (ocultos em mobile por performance) */}
      <div className="animate-nodes hidden md:block absolute -top-[168px] left-0 right-0 bottom-0
        bg-[radial-gradient(circle_2.5px_at_56px_56px,rgba(55,138,221,0.9)_0%,transparent_100%)]
        bg-[size:168px_168px]
        [mask-image:radial-gradient(ellipse_90%_75%_at_50%_35%,black_25%,transparent_78%)]" />
    </div>
  )
}

export default AnimatedBackground
