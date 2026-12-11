import { useEffect, useRef, useState, type FormEvent } from "react"
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from "lucide-react"
import { Link } from "react-router-dom"
import Products, { type Product } from "../data/shop"
import { formatNaira } from "../utils/currency"

type ChatMessage = {
    id: number
    sender: "customer" | "assistant"
    text: string
    products?: Product[]
}

const suggestions = ["Show me shirts", "What shoes do you have?", "Find watches"]

function getProductResponse(question: string): { text: string; products?: Product[] } {
    const query = question.toLowerCase()
    const category = query.includes("shirt") || query.includes("hoodie") || query.includes("tee")
        ? "Shirts"
        : query.includes("shoe") || query.includes("sneaker") || query.includes("trainer")
            ? "Shoes"
            : query.includes("accessor") || query.includes("watch") || query.includes("timepiece")
                ? "Accessories"
                : null

    const exactMatches = Products.filter((product) =>
        query.includes(product.name.toLowerCase())
    )

    if (exactMatches.length > 0) {
        return {
            text: exactMatches.length === 1
                ? `${exactMatches[0].name} is ${formatNaira(exactMatches[0].price)}. ${exactMatches[0].description}`
                : "Here are the matching products:",
            products: exactMatches.slice(0, 3),
        }
    }

    if (category) {
        const categoryProducts = Products.filter((product) => product.category === category)
        const wantsPrice = query.includes("price") || query.includes("cost") || query.includes("how much")
        return {
            text: wantsPrice
                ? `Here are some ${category.toLowerCase()} and their prices:`
                : `Here are a few ${category.toLowerCase()} from our collection:`,
            products: categoryProducts.slice(0, 3),
        }
    }

    if (query.includes("category") || query.includes("categories") || query.includes("sell") || query.includes("available")) {
        return {
            text: "We currently have shirts, shoes, and accessories in the collection. Ask me about any category to see a few picks.",
        }
    }

    return {
        text: "I can help you explore our shirts, shoes, and accessories. Try asking about a category or a product by name.",
    }
}

function ShopChatWidget() {
    const [isOpen, setIsOpen] = useState(false)
    const [input, setInput] = useState("")
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const nextMessageId = useRef(0)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [isOpen, messages])

    useEffect(() => {
        if (!isOpen) return
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false)
        }
        window.addEventListener("keydown", closeOnEscape)
        return () => window.removeEventListener("keydown", closeOnEscape)
    }, [isOpen])

    function sendMessage(messageText: string) {
        const text = messageText.trim()
        if (!text) return

        const reply = getProductResponse(text)
        setMessages((currentMessages) => [
            ...currentMessages,
            { id: nextMessageId.current++, sender: "customer", text },
            { id: nextMessageId.current++, sender: "assistant", ...reply },
        ])
        setInput("")
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        sendMessage(input)
    }

    return (
        <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
            {isOpen && (
                <section
                    role="dialog"
                    aria-labelledby="shop-chat-title"
                    aria-modal="false"
                    className="mb-4 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/20"
                >
                    <header className="flex items-center justify-between bg-[#173b2c] px-5 py-4 text-white">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                                <Sparkles aria-hidden="true" size={19} />
                            </span>
                            <div>
                                <h2 id="shop-chat-title" className="font-semibold">Velora assistant</h2>
                                <p className="mt-0.5 text-xs text-white/70">Product questions, answered</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                            className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        >
                            <X aria-hidden="true" size={19} />
                        </button>
                    </header>

                    <div className="flex-1 space-y-4 overflow-y-auto bg-[#faf9f6] p-4" aria-live="polite">
                        <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-6 text-gray-700 shadow-sm">
                            Hi! I can help you find something in our collection. What are you looking for?
                        </div>
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.sender === "customer" ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`max-w-[90%] ${message.sender === "customer"
                                    ? "rounded-2xl rounded-tr-sm bg-[#173b2c] px-4 py-3 text-sm leading-6 text-white"
                                    : "rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-6 text-gray-700 shadow-sm"
                                    }`}
                                >
                                    <p>{message.text}</p>
                                    {message.products && (
                                        <ul className="mt-3 space-y-2">
                                            {message.products.map((product) => (
                                                <li key={product.id}>
                                                    <Link
                                                        to={`/product/${product.id}`}
                                                        onClick={() => setIsOpen(false)}
                                                        className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 bg-[#faf9f6] px-3 py-2 text-left transition-colors hover:border-[#173b2c]/30"
                                                    >
                                                        <span className="min-w-0">
                                                            <span className="block truncate text-xs font-semibold text-gray-900">{product.name}</span>
                                                            <span className="mt-0.5 block text-xs text-gray-500">{formatNaira(product.price)}</span>
                                                        </span>
                                                        <ArrowUpRight aria-hidden="true" className="shrink-0 text-gray-500" size={15} />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        ))}
                        {messages.length === 0 && (
                            <div className="flex flex-wrap gap-2 pl-1">
                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        type="button"
                                        onClick={() => sendMessage(suggestion)}
                                        className="rounded-full border border-[#173b2c]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#173b2c] transition-colors hover:bg-[#edf3ef]"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-gray-100 bg-white p-3">
                        <label htmlFor="shop-chat-input" className="sr-only">Ask about products</label>
                        <input
                            id="shop-chat-input"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask about a product..."
                            className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-[#173b2c]/30"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim()}
                            aria-label="Send message"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#173b2c] text-white transition-colors hover:bg-[#24563f] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Send aria-hidden="true" size={17} />
                        </button>
                    </form>
                </section>
            )}

            <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? "Close product chat" : "Open product chat"}
                aria-expanded={isOpen}
                className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#173b2c] text-white shadow-lg shadow-[#173b2c]/25 transition-transform hover:scale-105 hover:bg-[#24563f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173b2c]"
            >
                {isOpen ? <X aria-hidden="true" size={23} /> : <MessageCircle aria-hidden="true" size={24} />}
            </button>
        </div>
    )
}

export default ShopChatWidget
