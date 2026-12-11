import { ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

function ShopHero() {
    return (
        <section className="relative isolate overflow-hidden bg-[#f3f0e9]">
            <img
                src="/photos/hero-img2.webp"
                alt=""
                className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-90"
            />
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-gray-600">
                    <Link to="/" className="transition-colors text-white hover:text-black">Home</Link>
                    <ChevronRight aria-hidden="true" size={15} />
                    <span aria-current="page" className="font-medium text-white">Shop</span>
                </nav>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-green-500">The Velora collection</p>
                <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Pieces for your everyday.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-white sm:text-lg">
                    Thoughtful wardrobe essentials, easy-to-wear styles, and the details that make a look your own.
                </p>
            </div>
        </section>
    )
}

export default ShopHero
