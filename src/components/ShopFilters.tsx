import type { ProductCategory } from "../data/shop"

export type CategoryFilter = "All" | ProductCategory

type ShopFiltersProps = {
    selectedCategory: CategoryFilter
    onCategoryChange: (category: CategoryFilter) => void
    maxPrice: number | null
    onPriceChange: (maxPrice: number | null) => void
}

function ShopFilters({ selectedCategory, onCategoryChange, maxPrice, onPriceChange }: ShopFiltersProps) {
    return (
        <aside aria-label="Shop filters" className="border-b border-gray-200 pb-6 lg:border-b-0 lg:pb-0">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between lg:sticky lg:top-6 lg:block lg:space-y-9">
                <fieldset id="categories" className="min-w-0 scroll-mt-6">
                    <legend className="mb-3 text-sm font-semibold text-gray-950">Category</legend>
                    <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
                        {(["All", "Shirts", "Shoes", "Accessories"] as const).map((category) => (
                            <button
                                key={category}
                                type="button"
                                aria-pressed={selectedCategory === category}
                                onClick={() => onCategoryChange(category)}
                                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors lg:w-full lg:rounded-md lg:px-3 lg:text-left ${selectedCategory === category ? "bg-black text-white lg:bg-gray-100 lg:font-medium lg:text-black" : "bg-gray-100 text-gray-700 hover:bg-gray-200 lg:bg-transparent"}`}
                            >
                                {category === "All" ? "All products" : category}
                            </button>
                        ))}
                    </div>
                </fieldset>

                <div className="w-full sm:max-w-48 lg:max-w-none">
                    <label htmlFor="shop-price" className="mb-3 block text-sm font-semibold text-gray-950">
                        Price
                    </label>
                    <select
                        id="shop-price"
                        value={maxPrice ?? ""}
                        onChange={(event) => onPriceChange(event.target.value ? Number(event.target.value) : null)}
                        className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-black focus:ring-1 focus:ring-black"
                    >
                        <option value="">All prices</option>
                        <option value="25000">Under ₦25,000</option>
                        <option value="35000">Under ₦35,000</option>
                        <option value="50000">Under ₦50,000</option>
                    </select>
                </div>
            </div>
        </aside>
    )
}

export default ShopFilters
