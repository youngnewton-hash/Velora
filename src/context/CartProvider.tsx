import { useMemo, useState, type ReactNode } from "react"
import { CartContext, type CartItem } from "./CartContext"

type CartProviderProps = {
    children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
    const [items, setItems] = useState<CartItem[]>([])

    function addItem(productId: number, quantity = 1) {
        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.productId === productId)
            if (existingItem) {
                return currentItems.map((item) => (
                    item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item
                ))
            }

            return [...currentItems, { productId, quantity }]
        })
    }

    function updateQuantity(productId: number, quantity: number) {
        if (quantity < 1) {
            removeItem(productId)
            return
        }

        setItems((currentItems) => currentItems.map((item) => (
            item.productId === productId ? { ...item, quantity } : item
        )))
    }

    function removeItem(productId: number) {
        setItems((currentItems) => currentItems.filter((item) => item.productId !== productId))
    }

    function clearCart() {
        setItems([])
    }

    const value = useMemo(() => ({
        items,
        itemCount: items.reduce((total, item) => total + item.quantity, 0),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
    }), [items])

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
