// Import libraries
import type { CartItem } from "@/types";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useMemo } from "react";
import { MAX_ITEMS, MIN_ITEMS, type CartAction } from "@/reducers/cart-reducer";

// Define component props
type CartSheetProps = {
    cart: CartItem[];
    dispatchCart: React.Dispatch<CartAction>;
    onCheckout: () => void;
}

// Define the component
export default function CartSheet({ cart, dispatchCart, onCheckout }: CartSheetProps) {
    // Calculate total units in the cart badge
    const totalItems = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

    // Check if cart has no items
    const isEmpty = cart.length === 0;

    // Calculate cart subtotal
    const subtotal = useMemo(
        () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
        [cart]
    );

    return (
        <Sheet>
            <SheetTrigger
                render={
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Open shopping cart"
                        className="relative cursor-pointer"
                    >
                        <ShoppingBag className="h-5 w-5" />
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                            {totalItems}
                        </span>
                    </Button>
                }
            />

            {/* Slide-over cart drawer */}
            <SheetContent className="flex w-full flex-col p-0 sm:max-w-md">
                <SheetHeader className="border-b p-4 text-left">
                    <div className="flex items-center justify-between pr-12">
                        <SheetTitle className="text-lg font-bold">
                            Shooping bag ({totalItems})
                        </SheetTitle>
                        {!isEmpty && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => dispatchCart({ type: "clear-cart" })}
                                className="h-8 cursor-pointer text-xs text-muted-foreground hover:text-destructive"
                            >
                                Clear all
                            </Button>
                        )}
                    </div>
                    <SheetDescription className="text-xs">
                        Review your selected items before checkout.
                    </SheetDescription>
                </SheetHeader>

                {/* Cart items list or empty state */}
                {isEmpty ? (
                    <div className="flex flex-1 flex-col items-center justify-between px-6 py-10 text-center">
                        {/* Top spacer to keep main content visually centered */}
                        <div aria-hidden="true" />

                        {/* Main empty state message */}
                        <div className="flex flex-col items-center">
                            {/* Layered minimal icon */}
                            <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border bg-muted/40 shadow-xs">
                                <div className="absolute -inset-2 rounded-3xl border border-dashed border-border/70" />
                                <ShoppingBag className="h-8 w-8 stroke-[1.5] text-foreground/80" />
                            </div>

                            <h3 className="text-base font-semibold tracking-tight text-foreground">
                                Your bag is empty
                            </h3>
                            <p className="mt-2 max-w-60 text-xs leading-relaxed text-muted-foreground">
                                Looks like you haven&apos;t added anything yet. Explore the latest drop and find your fit.
                            </p>

                            {/* Primary CTA that closes the Sheet */}
                            <SheetClose
                                render={
                                    <Button
                                        size="lg"
                                        className="mt-6 h-10 cursor-pointer gap-2 rounded-xl px-6 text-xs font-semibold shadow-sm transition-transform active:scale-[0.98]"
                                    >
                                        <span>Continue shopping</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Button>
                                }
                            />
                        </div>
                        {/* Store trust badges at the bottom */}
                        <div className="w-full border-t pt-5">
                            <div className="grid grid-cols-2 gap-3 text-[11px] text-muted-foreground">
                                <div className="flex flex-col items-center gap-1.5 rounded-lg bg-muted/40 px-2 py-2.5">
                                    <Truck className="h-4 w-4 stroke-[1.5] text-foreground/70" />
                                    <span className="font-medium text-foreground/80">Free shipping</span>
                                </div>
                                <div className="flex flex-col items-center gap-1.5 rounded-lg bg-muted/40 px-2 py-2.5">
                                    <ShieldCheck className="h-4 w-4 stroke-[1.5] text-foreground/70" />
                                    <span className="font-medium text-foreground/80">30-day returns</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 divide-y overflow-y-auto px-4">
                        {cart.map(item => (
                            <div key={item.cartItemId} className="flex gap-4 py-4">
                                {/* Product thumbnail */}
                                <div className="h-22 w-20 shrink-0 overflow-hidden rounded-lg border bg-muted">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                {/* Product details and quantity controls */}
                                <div className="flex flex-1 flex-col justify-between">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <h4 className="text-sm font-semibold leading-tight">
                                                {item.name}
                                            </h4>
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Color {item.selectedColor} · Size {item.selectedSize}
                                            </p>
                                        </div>
                                        <span className="text-sm font-semibold">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Quantity stepper and remove button */}
                                    <div className="mt-2 flex items-center justify-between">
                                        <div className="inline-flex items-center rounded-lg border">
                                            <Button
                                                variant="secondary"
                                                aria-label="Decrease quantity"
                                                disabled={item.quantity <= MIN_ITEMS}
                                                onClick={() => dispatchCart({ type: "decrease-quantity", payload: { cartItem: item.cartItemId }})}
                                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="min-w-7 text-center text-xs font-semibold">
                                                {item.quantity}
                                            </span>
                                            <Button
                                                variant="secondary"
                                                aria-label="Increase quantity"
                                                disabled={item.quantity >= MAX_ITEMS}
                                                 onClick={() => dispatchCart({ type: "increase-quantity", payload: { cartItem: item.cartItemId }})}
                                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>

                                        <Button
                                            size="xs"
                                            variant="destructive"
                                            aria-label="Remove item"
                                            onClick={() => dispatchCart({ type: "remove-from-cart", payload: { cartItem: item.cartItemId }})}
                                            className="cursor-pointer transition-colors hover:text-destructive"
                                            >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Summary and checkout CTA */}
                {!isEmpty && (
                    <SheetFooter className="border-t bg-muted/30 px-6 py-4 sm:flex-col">
                        <div className="w-full space-y-1.5 text-sm">
                            <div className="flex justify-between text-muted-foreground">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div className="flex justify-between text-base font-bold">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <SheetClose
                            render={
                                <Button
                                    size="lg"
                                    onClick={onCheckout}
                                    className="mt-3 h-11 w-full cursor-pointer rounded-xl text-sm font-semibold"
                                >
                                    Proceed to Checkout
                                </Button>
                            }
                        />
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    )
}
