import { createContext } from "react"

export type CartItem = {
    productId: number
    quantity: number
}

export type CartContextValue = {
    items: CartItem[]
    itemCount: number
    addItem: (productId: number, quantity?: number) => void
    updateQuantity: (productId: number, quantity: number) => void
    removeItem: (productId: number) => void
    clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
