// Import libraries
import type { Product } from "@/constants/products";
import type { ProductModalState } from "@/types";

// Define allowed actions to update the modal state
export type ProductModalAction =
    | { type: "open-modal", payload: Product }
    | { type: "close-modal", }
    | { type: "select-color", payload: string }
    | { type: "select-size", payload: string }

// Set the default initial state when the modal is closed
export const initialProductModalState: ProductModalState = {
    isOpen: false,
    selectedProduct: null,
    selectedColor: "",
    selectedSize: ""
}

// Handle state transitions based on dispatched actions
export function productModalReducer( state: ProductModalState, action: ProductModalAction ) : ProductModalState {

    // Open modal
    if(action.type === "open-modal") {
        const product = action.payload;
        const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0] ?? "";

        return {
            ...state,
            isOpen: true,
            selectedProduct: product,
            selectedColor: product.colors[0]?.name ?? "",
            selectedSize: defaultSize
        }   
    }

    // Close modal
    if(action.type === "close-modal") {
        return {
            ...state,
            selectedProduct: null,
            selectedColor: "",
            selectedSize: "",
            isOpen: false
        }
    }

    // Selected color
    if(action.type === 'select-color') {
        return {
            ...state,
            selectedColor: action.payload
        }
    }

    // Select size
    if(action.type === "select-size") {
        return {
            ...state,
            selectedSize: action.payload
        }
    }

    return state;
}