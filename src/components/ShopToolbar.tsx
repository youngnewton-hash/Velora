import { Search } from "lucide-react"

type ShopToolbarProps = {
    resultCount: number
    search: string
    onSearchChange: (search: string) => void
    sortOrder: string
    onSortChange: (sortOrder: string) => void
}

function ShopToolbar({ resultCount, search, onSearchChange, sortOrder, onSortChange }: ShopToolbarProps) {
    return (
        <div className="mb-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p aria-live="polite" className="text-sm text-gray-600">
                    Showing <span className="font-semibold text-gray-950">{resultCount}</span> {resultCount === 1 ? "product" : "products"}
                </p>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="whitespace-nowrap">Sort by</span>
                    <select
                        value={sortOrder}
                        onChange={(event) => onSortChange(event.target.value)}
                        className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-black focus:ring-1 focus:ring-black"
                    >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to high</option>
                        <option value="price-high">Price: High to low</option>
                        <option value="name">Name</option>
                    </select>
                </label>
            </div>
            <label className="relative block">
                <span className="sr-only">Search products</span>
                <Search aria-hidden="true" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                    type="search"
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search the collection"
                    className="w-full rounded-md border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none placeholder:text-gray-500 focus:border-black focus:ring-1 focus:ring-black"
                />
            </label>
        </div>
    )
}

export default ShopToolbar
