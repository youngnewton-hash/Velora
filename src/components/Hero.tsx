// import type { Link } from "react-router-dom"
import { Link } from "react-router-dom"

function Hero() {
  return (
    <div className="relative overflow-hidden lg:h-[100svh]">
      <img
        src="/photos/hero-img.webp"
        alt="Hero"
        className="block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-cover"
      />

      <div className="w-full p-6 text-left lg:absolute lg:right-22 lg:top-1/2 lg:w-auto lg:max-w-md lg:-translate-y-1/2 lg:p-0">
        <div className="mt-4 flex items-center gap-3">
          <p className="text-sm font-semibold text-black">PREMIUM FASHION STORE</p>
          <span className="block h-0.5 w-20 bg-black"></span>
        </div>
        <h1 className="text-5xl font-bold text-black sm:text-6xl">Dress Better.</h1>
        <h1 className="text-5xl font-bold text-green-900 sm:text-6xl">Live Bolder.</h1>
        <p className="mt-4 text-lg text-black">Discover premium fashion pieces designed for the modern man.</p>
        
        
        
        <div className="flex justify-start items-center pt-4 gap-4">
          <Link to="/shop" className="bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800">
            Shop Now
          </Link>
          < Link to="/shop#categories" className="border border-black text-black py-2 px-4 rounded-lg hover:bg-gray-200">
            View Collection
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Hero