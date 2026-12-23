// Import libraries
import type { Product } from "@/constants/products";
import { z } from "zod";

// Define the state shape for the modal
export interface ProductModalState {
    isOpen: boolean;
    selectedProduct: Product | null;
    selectedColor: string;
    selectedSize: string;
}

// Define a single cart item with its chosen variant and quantity
export type CartItem = Pick<Product, "id" | "name" | "price" | "image"> & {
    cartItemId: string;
    selectedColor: string;
    selectedSize: string;
    quantity: number;
};

// Validation schema with Zod
export const checkoutSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    address: z.string().min(5, "Please enter your street address"),
    city: z.string().min(2, "Please enter your city"),
    state: z.string().min(2, "Please enter your state"),
    postal: z.string().min(4, "Please enter a valid postal code"),
    cardNumber: z.string().min(12, "Please enter a valid card number"),
    expiry: z
        .string()
        .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format (e.g., 09/28)"),
    cvc: z
        .string()
        .min(3, "CVC must be 3 or 4 digits")
        .max(4, "CVC must be 3 or 4 digits"),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
