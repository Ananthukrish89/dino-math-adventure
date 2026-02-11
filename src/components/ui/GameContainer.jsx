function GameContainer({ children }) {
  return (
    <div className="flex items-center justify-center w-full h-full bg-dino-bg p-2 md:p-4 lg:p-6">
      <div className="relative w-full max-w-[1200px] max-h-full aspect-[16/9] bg-dino-cream rounded-3xl shadow-2xl overflow-hidden">
        {children}
      </div>
    </div>
  )
}

export default GameContainer
