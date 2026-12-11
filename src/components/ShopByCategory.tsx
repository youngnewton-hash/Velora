import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const categories = [
    {
        name: "Shirts",
        image: "/photos/plainTee-1.webp",
        imageAlt: "Shirts hanging on a clothing rack",
        to: "/shop#shirts",
    },
    {
        name: "Shoes",
        image: "/photos/home-Shoe.jpeg",
        imageAlt: "Perfect shoes for any occassion",
        to: "/shop#shoes",
    },
    {
        name: "Accessories",
        image: "/photos/Home-watch.jpeg",
        imageAlt: "A wristwatch from the Velora accessories collection",
        to: "/shop#accessories",
    },
]

function ShopByCategory() {
    return (
        <section className="bg-white">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 xl:grid xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:items-center xl:gap-12 xl:py-16">
                <div className="hidden xl:block">
                    <div className="flex items-center gap-3">
                        <p className="text-base font-semibold text-black">Shop By Category</p>
                        <span className="block h-0.5 w-20 bg-black"></span>
                    </div>
                    <h2 className="mt-2 text-4xl font-semibold text-black">Find Your Style</h2>
                    <p className="mt-2 text-xl text-black">
                        Explore our diverse range of categories, from casual wear to formal outfits.
                    </p>
                    <Link to="/shop" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-900">
                        <span>View All Categories</span>
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                <div>
                    <div className="mb-5 flex items-center justify-between xl:hidden">
                        <p className="text-base font-semibold text-black">Shop By Category</p>
                        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-gray-600">
                            <span>See All</span>
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {categories.map((category) => (
                            <Link key={category.name} to={category.to} className="group block min-w-0">
                                <div className="aspect-[3/2] overflow-hidden bg-gray-100">
                                    <img
                                        src={category.image}
                                        alt={category.imageAlt}
                                        className="h-full w-full object-cover object-left transition-transform duration-300 rounded-lg group-hover:scale-[1.03]"
                                    />
                                </div>
                                <span className="mt-3 flex min-w-0 items-center justify-between gap-1 text-xs font-semibold text-black sm:text-sm">
                                    <span className="min-w-0 break-words">{category.name}</span>
                                    <ArrowRight aria-hidden="true" className="h-3 w-3 shrink-0 sm:h-4 sm:w-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ShopByCategory