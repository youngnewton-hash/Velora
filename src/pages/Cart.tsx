import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import { useCart } from "../context/useCart"
import type { Product } from "../data/shop"
import Products from "../data/shop"
import { formatNaira } from "../utils/currency"
import { whatsappNumber } from "../utils/contact"

type CartLine = {
    product: Product
    quantity: number
}

function Cart() {
    const { items, itemCount, updateQuantity, removeItem } = useCart()
    const cartLines = items.reduce<CartLine[]>((lines, item) => {
        const product = Products.find((candidate) => candidate.id === item.productId)
        if (product) lines.push({ product, quantity: item.quantity })
        return lines
    }, [])
    const subtotal = cartLines.reduce((total, line) => total + line.product.price * line.quantity, 0)
    const whatsappMessage = [
        "Hello, I'd like to place this order:",
        "",
        ...cartLines.map(({ product, quantity }) => (
            `${product.name} x${quantity} - ${formatNaira(product.price * quantity)}`
        )),
        "",
        `Subtotal: ${formatNaira(subtotal)}`,
        "Please confirm shipping and payment details.",
    ].join("\n")
    const whatsappCheckoutUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <div className="mb-9 border-b border-gray-200 pb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-900">Your selection</p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">Shopping cart</h1>
                    <p className="mt-2 text-sm text-gray-600">
                        {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
                    </p>
                </div>

                {cartLines.length === 0 ? (
                    <div className="flex flex-col items-center py-12 text-center sm:py-20">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                            <ShoppingBag aria-hidden="true" size={28} />
                        </div>
                        <h2 className="mt-5 text-xl font-semibold text-gray-950">Your cart is waiting for something good.</h2>
                        <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
                            Browse the collection and add your favorites. They’ll be gathered here for you.
                        </p>
                        <Link to="/shop" className="mt-6 rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800">
                            Explore the shop
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
                        <section aria-label="Cart items" className="divide-y divide-gray-200">
                            {cartLines.map(({ product, quantity }) => (
                                <article key={product.id} className="flex gap-4 py-5 first:pt-0 sm:gap-6">
                                    <img
                                        src={`/${product.photo}`}
                                        alt={product.name}
                                        className="h-28 w-24 shrink-0 rounded-md bg-gray-100 object-cover sm:h-36 sm:w-30"
                                    />
                                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-gray-500">{product.category}</p>
                                            <h2 className="mt-1 font-medium text-gray-950">{product.name}</h2>
                                            <p className="mt-1 line-clamp-2 text-sm text-gray-600">{product.description}</p>
                                            <p className="mt-2 text-sm font-semibold text-gray-950">{formatNaira(product.price)}</p>
                                        </div>
                                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                                            <div className="flex items-center rounded-md border border-gray-300">
                                                <button
                                                    type="button"
                                                    aria-label={`Decrease ${product.name} quantity`}
                                                    disabled={quantity <= 1}
                                                    onClick={() => updateQuantity(product.id, quantity - 1)}
                                                    className="p-2 text-gray-700 hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    <Minus aria-hidden="true" size={15} />
                                                </button>
                                                <span aria-label={`Quantity: ${quantity}`} className="min-w-8 text-center text-sm">{quantity}</span>
                                                <button
                                                    type="button"
                                                    aria-label={`Increase ${product.name} quantity`}
                                                    onClick={() => updateQuantity(product.id, quantity + 1)}
                                                    className="p-2 text-gray-700 hover:text-black"
                                                >
                                                    <Plus aria-hidden="true" size={15} />
                                                </button>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(product.id)}
                                                className="inline-flex items-center gap-1 text-xs text-gray-500 transition-colors hover:text-red-700"
                                            >
                                                <Trash2 aria-hidden="true" size={14} />
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </section>

                        <aside className="h-fit rounded-lg bg-gray-50 p-5 sm:p-6">
                            <h2 className="text-lg font-semibold text-gray-950">Order summary</h2>
                            <div className="mt-5 flex justify-between border-b border-gray-200 pb-4 text-sm">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-semibold text-gray-950">{formatNaira(subtotal)}</span>
                            </div>
                            <p className="mt-4 text-xs leading-5 text-gray-500">
                                Shipping and payment details will be confirmed with you on WhatsApp.
                            </p>
                            <a
                                href={whatsappCheckoutUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-5 block w-full rounded-md bg-[#25D366] px-4 py-3 text-center text-sm font-semibold text-black transition-colors hover:bg-[#20bd5a]"
                            >
                                Checkout on WhatsApp
                            </a>
                            <Link to="/shop" className="mt-4 block text-center text-sm font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 hover:text-black">
                                Continue shopping
                            </Link>
                        </aside>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    )
}

export default Cart
