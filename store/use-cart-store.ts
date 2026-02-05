import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DishSchema } from '@/schemaValidations/dish.schema'
import { z } from 'zod'

type Dish = z.infer<typeof DishSchema>

interface CartItem {
    dishId: number
    dish: Dish
    quantity: number
}

interface CartState {
    cart: CartItem[]
    addToCart: (dish: Dish) => void
    removeFromCart: (dishId: number) => void
    updateQuantity: (dishId: number, quantity: number) => void
    clearCart: () => void
}

export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            cart: [],
            addToCart: (dish) =>
                set((state) => {
                    const existingItem = state.cart.find((item) => item.dishId === dish.id)
                    if (existingItem) {
                        return {
                            cart: state.cart.map((item) =>
                                item.dishId === dish.id
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                        }
                    }
                    return {
                        cart: [...state.cart, { dishId: dish.id, dish, quantity: 1 }],
                    }
                }),
            removeFromCart: (dishId) =>
                set((state) => ({
                    cart: state.cart.filter((item) => item.dishId !== dishId),
                })),
            updateQuantity: (dishId, quantity) =>
                set((state) => ({
                    cart: state.cart.map((item) =>
                        item.dishId === dishId ? { ...item, quantity } : item
                    ),
                })),
            clearCart: () => set({ cart: [] }),
        }),
        {
            name: 'cart-storage',
        }
    )
)
