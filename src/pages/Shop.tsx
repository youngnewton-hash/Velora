import { useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ProductCard from "../components/ProductCard"
import ShopFilters, { type CategoryFilter } from "../components/ShopFilters"
import ShopHero from "../components/ShopHero"
import ShopToolbar from "../components/ShopToolbar"
import ShopChatWidget from "../components/ShopChatWidget"
import Products from "../data/shop"

function Shop() {
    const location = useLocation()
    const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All")
    const [maxPrice, setMaxPrice] = useState<number | null>(null)
    const [search, setSearch] = useState("")
    const [sortOrder, setSortOrder] = useState("featured")

    useEffect(() => {
        const sectionId = decodeURIComponent(location.hash.slice(1))

        if (sectionId) {
            const categoryBySection: Record<string, CategoryFilter> = {
                shirts: "Shirts",
                shoes: "Shoes",
                accessories: "Accessories",
                accesories: "Accessories",
            }
            const category = categoryBySection[sectionId.toLowerCase()]
            if (category) setSelectedCategory(category)
            document.getElementById(sectionId)?.scrollIntoView({ block: "start" })
        } else {
            setSelectedCategory("All")
            window.scrollTo({ top: 0 })
        }
    }, [location.hash, location.pathname])

    const visibleProducts = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase()
        const filteredProducts = Products.filter((product) => {
            const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
            const matchesPrice = maxPrice === null || product.price < maxPrice
            const matchesSearch = !normalizedSearch
                || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(normalizedSearch)

            return matchesCategory && matchesPrice && matchesSearch
        })

        if (sortOrder === "price-low") return filteredProducts.sort((first, second) => first.price - second.price)
        if (sortOrder === "price-high") return filteredProducts.sort((first, second) => second.price - first.price)
        if (sortOrder === "name") return filteredProducts.sort((first, second) => first.name.localeCompare(second.name))
        return filteredProducts
    }, [maxPrice, search, selectedCategory, sortOrder])

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main>
                <ShopHero />
                <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-900">Made to be worn</p>
                            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">The collection</h2>
                        </div>
                        <Link to="/" className="text-sm font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black">
                            Back to home
                        </Link>
                    </div>

                    <div className="grid gap-7 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
                        <ShopFilters
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                            maxPrice={maxPrice}
                            onPriceChange={setMaxPrice}
                        />
                        <div>
                            <ShopToolbar
                                resultCount={visibleProducts.length}
                                search={search}
                                onSearchChange={setSearch}
                                sortOrder={sortOrder}
                                onSortChange={setSortOrder}
                            />
                            <div id="shirts" className="scroll-mt-6" />
                            <div id="shoes" className="scroll-mt-6" />
                            <div id="accesories" className="scroll-mt-6" />
                            <div id="accessories" className="scroll-mt-6" />
                            {visibleProducts.length > 0 ? (
                                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 xl:grid-cols-3">
                                    {visibleProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-lg border border-dashed border-gray-300 px-6 py-16 text-center">
                                    <h3 className="text-lg font-medium text-gray-950">No products found</h3>
                                    <p className="mt-2 text-sm text-gray-600">Try another search or clear your filters to see the collection.</p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedCategory("All")
                                            setMaxPrice(null)
                                            setSearch("")
                                        }}
                                        className="mt-5 rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                                    >
                                        Clear filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <ShopChatWidget />
        </div>
    )
}

export default Shop