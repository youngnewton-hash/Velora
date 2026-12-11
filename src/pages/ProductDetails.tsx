import { useState } from "react"
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import { useCart } from "../context/useCart"
import Products from "../data/shop"
import { formatNaira } from "../utils/currency"

function ProductDetails() {
    const { productId } = useParams()
    const { addItem } = useCart()
    const [quantity, setQuantity] = useState(1)
    const [isAdded, setIsAdded] = useState(false)
    const parsedProductId = Number(productId)
    const product = Number.isInteger(parsedProductId)
        ? Products.find((item) => item.id === parsedProductId)
        : undefined

    if (!product) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar />
                <main className="mx-auto flex min-h-[50vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
                    <h1 className="text-3xl font-semibold text-gray-950">Product not found</h1>
                    <p className="mt-2 text-sm text-gray-600">This product may have been removed from the collection.</p>
                    <Link to="/shop" className="mt-6 rounded-md bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-800">
                        Return to shop
                    </Link>
                </main>
                <Footer />
            </div>
        )
    }

    const categoryAnchor = product.category.toLowerCase()

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
                <Link to={`/shop#${categoryAnchor}`} className="mb-8 inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-black">
                    <ArrowLeft aria-hidden="true" size={16} />
                    Back to {product.category.toLowerCase()}
                </Link>

                <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-16">
                    <div className="overflow-hidden rounded-lg bg-[#f5f4f1]">
                        <img
                            src={`/${product.photo}`}
                            alt={product.name}
                            className="aspect-[4/5] w-full object-cover"
                        />
                    </div>

                    <section className="py-2 lg:py-8" aria-labelledby="product-name">
                        <Link to={`/shop#${categoryAnchor}`} className="text-xs font-semibold uppercase tracking-[0.18em] text-green-900 hover:underline">
                            {product.category}
                        </Link>
                        <h1 id="product-name" className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
                            {product.name}
                        </h1>
                        <p className="mt-4 text-xl font-medium text-gray-950">{formatNaira(product.price)}</p>
                        <p className="mt-5 max-w-xl text-base leading-7 text-gray-600">{product.description}</p>

                        <div className="mt-8">
                            <label className="mb-3 block text-sm font-medium text-gray-900" htmlFor="product-quantity">
                                Quantity
                            </label>
                            <div className="inline-flex items-center rounded-md border border-gray-300">
                                <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    disabled={quantity <= 1}
                                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                                    className="p-3 text-gray-700 hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Minus aria-hidden="true" size={16} />
                                </button>
                                <output id="product-quantity" aria-live="polite" className="min-w-10 text-center text-sm font-medium text-gray-950">
                                    {quantity}
                                </output>
                                <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    onClick={() => setQuantity((current) => current + 1)}
                                    className="p-3 text-gray-700 hover:text-black"
                                >
                                    <Plus aria-hidden="true" size={16} />
                                </button>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                addItem(product.id, quantity)
                                setIsAdded(true)
                            }}
                            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-black px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:w-auto sm:min-w-64"
                        >
                            <ShoppingBag aria-hidden="true" size={17} />
                            Add to cart
                        </button>

                        {isAdded && (
                            <p role="status" className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-green-800">
                                <Check aria-hidden="true" size={16} />
                                Added to your cart.
                                <Link to="/cart" className="font-medium underline underline-offset-2">View cart</Link>
                            </p>
                        )}

                        <div className="mt-8 space-y-3 border-t border-gray-200 pt-6 text-sm text-gray-600">
                            <p>Thoughtful everyday essentials, selected for the Velora collection.</p>
                            <p>Shipping and checkout details will be available when payment is set up.</p>
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default ProductDetails
