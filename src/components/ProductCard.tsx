import { useState } from "react"
import { Heart, ShoppingBag } from "lucide-react"
import { Link } from "react-router-dom"
import { useCart } from "../context/useCart"
import type { Product } from "../data/shop"
import { formatNaira } from "../utils/currency"

type ProductCardProps = {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    const [isFavorite, setIsFavorite] = useState(false)
    const { items, addItem } = useCart()
    const quantityInCart = items.find((item) => item.productId === product.id)?.quantity ?? 0

    return (
        <article className="group min-w-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#f5f4f1]">
                <Link
                    to={`/product/${product.id}`}
                    aria-label={`View ${product.name} details`}
                    className="block h-full w-full"
                >
                    <img
                        src={`/${product.photo}`}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                </Link>
                <button
                    type="button"
                    aria-label={`${isFavorite ? "Remove" : "Add"} ${product.name} ${isFavorite ? "from" : "to"} favorites`}
                    aria-pressed={isFavorite}
                    onClick={() => setIsFavorite((favorite) => !favorite)}
                    className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white transition-colors hover:bg-black hover:text-white ${isFavorite ? "text-rose-600" : "text-gray-800"}`}
                >
                    <Heart aria-hidden="true" size={17} fill={isFavorite ? "currentColor" : "none"} />
                </button>
            </div>
            <div className="pt-4">
                <Link to={`/product/${product.id}`} className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-gray-500">{product.category}</p>
                    <div className="mt-1 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-gray-950 group-hover:underline sm:text-base">{product.name}</h3>
                            <p className="mt-1 line-clamp-2 text-sm leading-5 text-gray-500">{product.description}</p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold text-gray-950">{formatNaira(product.price)}</p>
                    </div>
                </Link>
                <button
                    type="button"
                    onClick={() => addItem(product.id)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                    <ShoppingBag aria-hidden="true" size={16} />
                    {quantityInCart > 0 ? `Add another · ${quantityInCart} in cart` : "Add to cart"}
                </button>
            </div>
        </article>
    )
}

export default ProductCard
