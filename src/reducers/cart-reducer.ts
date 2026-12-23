// Import libraries
import { products } from "@/data";
import type { CartItem } from "@/types";
import type { Product } from "@/constants/products";

// Limit items
export const MAX_ITEMS = 6;
export const MIN_ITEMS = 1;

// Define allowed actions to update the cart state
export type CartAction = 
    { type: "add-to-cart", payload: { product: Product; selectedColor: string; selectedSize: string } }
    | { type: "remove-from-cart", payload: { cartItem: string } }
    | { type: "increase-quantity", payload: { cartItem: string } }
    | { type: "decrease-quantity", payload: { cartItem: string } }
    | { type: "clear-cart" };

// Define type of the cart
export type CartState = {
    data: Product[],
    cart: CartItem[],
}

// Local Storage
const initialCart = (): CartItem[] => {
    const localStorageCart = localStorage.getItem("dusk-goods-cart");
    return localStorageCart ? JSON.parse(localStorageCart) : [];
}

// Define initial state
export const initialCartState: CartState = {
    data: products,
    cart: initialCart()
}

export const cartReducer = (state: CartState = initialCartState, action: CartAction) => { 
    // Add to cart action
    if (action.type === "add-to-cart") {
        const { product, selectedColor, selectedSize } = action.payload;
        const cartItemId = `${product.id}-${selectedColor}-${selectedSize}`;

        // Check if the exact same product variant is already in the cart
        const existingItem = state.cart.find(
            (product) => product.cartItemId === cartItemId
        );

        // Limit the item quantity
        if(existingItem && existingItem.quantity >= MAX_ITEMS) return state;

        // Increment quantity if it exists, otherwise append a new cart item
        const updatedCart = existingItem
            ? state.cart.map((product) =>
                product.cartItemId === cartItemId
                ? { ...product, quantity: product.quantity + 1 }
                : product
            )
            : [
                ...state.cart,
                {
                    cartItemId,
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    selectedColor,
                    selectedSize,
                    quantity: 1,
                },
            ];
        return {
            ...state,
            cart: updatedCart,
        };
    }
    // Remove from cart action
    if(action.type === "remove-from-cart") {
        const updatedCart = state.cart.filter(item => item.cartItemId !== action.payload.cartItem);
        return {
            ...state,
            cart: updatedCart,
        }
    }

    // Increase quantity action
    if(action.type === "increase-quantity") {
        const updatedCart = state.cart.map(item => {
            if(item.cartItemId === action.payload.cartItem && item.quantity < MAX_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity + 1,
                };
            }
            return item;
        });

        return {
            ...state,
            cart: updatedCart
        }
    }

    // Decrease quantity action
    if(action.type === "decrease-quantity") {
        const updateCart = state.cart.map(item => {
            if(item.cartItemId === action.payload.cartItem && item.quantity > MIN_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity - 1,
                };
            }
            return item;
        });

        return {
            ...state,
            cart: updateCart,
        }
    }

    // Clear cart action
    if(action.type === "clear-cart") {
        return {
            ...state,
            cart: [],
        }
    }

    // Fallback return to satisfy TypeScript
    return state;
}
    



