import { useEffect, useState } from "react"

const Eyes = () => {
  const [rotate, setRotate] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseX = e.clientX
      const mouseY = e.clientY

      const deltaX = mouseX - window.innerWidth / 2
      const deltaY = mouseY - window.innerHeight / 2

      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI)
      setRotate(angle - 180)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div className="eyes w-full h-screen overflow-hidden bg-zinc-900">
      <div data-scroll data-scroll-speed="-.7"
        className="relative w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")`,
        }}
        >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="flex items-center justify-center gap-8 md:gap-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="flex items-center justify-center w-[12vw] h-[12vw] min-w-[120px] min-h-[120px] max-w-[200px] max-h-[200px] rounded-full bg-zinc-100 shadow-2xl">
            <div className="relative w-[65%] h-[65%] rounded-full bg-zinc-950">
              <div
                style={{
                  transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                }}
                className="line absolute top-1/2 left-1/2 w-full h-8 transition-transform duration-100 ease-out"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-zinc-100 shadow-lg"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center w-[12vw] h-[12vw] min-w-[120px] min-h-[120px] max-w-[200px] max-h-[200px] rounded-full bg-zinc-100 shadow-2xl">
            <div className="relative w-[65%] h-[65%] rounded-full bg-zinc-950">
              <div
                style={{
                  transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                }}
                className="line absolute top-1/2 left-1/2 w-full h-8 transition-transform duration-100 ease-out"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-zinc-100 shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">EYES</h1>
          <p className="text-lg md:text-xl opacity-80 mt-2">Follow the cursor</p>
        </div>
      </div>
    </div>
  )
}

export default Eyes