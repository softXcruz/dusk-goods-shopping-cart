// Import libraries
import { checkoutSchema, type CartItem, type CheckoutFormValues } from "@/types";
import { Button } from "./ui/button";
import { ArrowLeftIcon, CheckCircle2, Lock, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { Field } from "./ui/field";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import type { CartAction } from "@/reducers/cart-reducer";
import { toast } from "sonner";
import { Spinner } from "./ui/spinner";

// Component props
type CheckoutViewProps = {
  cart: CartItem[];
  dispatchCart: React.Dispatch<CartAction>;
  onBackToStore: () => void;
};

// Define component
export default function CheckoutView({ cart, dispatchCart, onBackToStore }: CheckoutViewProps) {
    // States
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);

    // Initialize React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CheckoutFormValues>({
            resolver: zodResolver(checkoutSchema),
            defaultValues: {
            email: "",
            firstName: "",
            lastName: "",
            address: "",
            city: "",
            state: "",
            postal: "",
            cardNumber: "",
            expiry: "",
            cvc: "",
        },
    });

    
    // Calculate order total
    const subtotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.quantity, 0), [cart]);
    const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 12;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    // Handle validated form submission
    const onValidSubmit = (_values: CheckoutFormValues) => {
        if (cart.length === 0) return;

        setIsProcessing(true);

        setTimeout(() => {
            setIsProcessing(false);
            setOrderComplete(true);
            dispatchCart({ type: "clear-cart" });
            toast("Order confirmed", {
                description: "Thank you for your purchase at Dusk Goods.",
            });
        }, 1200);
    };

    // Order confirmation screen
    if (orderComplete) {
        return (
            <div className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 dark:bg-green-500/10">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Thank you for your order
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    We&apos;ve received your order and sent a confirmation email with your
                    shipping details.
                </p>
                <Button
                    size="sm"
                    onClick={onBackToStore}
                    className="mt-8 cursor-pointer rounded-xl px-8 text-xs font-semibold"
                >
                    Back to Dusk Goods
                </Button>
            </div>
        );
    }

    // Empty cart guard (only if the order has not been completed)
    if (cart.length === 0 && !orderComplete) {
        return (
            <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border bg-muted/40">
                    <ShoppingBag className="h-6 w-6 stroke-[1.5] text-muted-foreground" />
                </div>
                <h1 className="text-xl font-bold tracking-tight">Your bag is empty</h1>
                <p className="mt-2 text-xs text-muted-foreground">
                    Add at least one item to your bag before proceeding to checkout.
                </p>
                <Button
                    size="lg"
                    onClick={onBackToStore}
                    className="mt-6 h-10 cursor-pointer rounded-xl px-6 text-xs font-semibold"
                >
                    Return to store
                </Button>
            </div>
        );
    }

    return (
      <div className="mx-auto max-w-6xl">
        {/* Back navigation */}
        <Button
            variant="ghost"
            size="sm"
            onClick={onBackToStore}
            className="mb-6 -ml-2 cursor-pointer gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
            <ArrowLeftIcon className="size-3.5"/>
            Return to store
        </Button>

        <div className="grid gridl-cols-1 gap-8 lg:grid-cols-12">
            {/* Left column */}
            <form onSubmit={handleSubmit(onValidSubmit)} noValidate className="space-y-6 lg:col-span-7">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Checkout</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Complete your shipping and payment details below.</p>
                </div>

                {/* Contact session */}
                <section className="space-y-4">
                    <h2 className="text-sm font-semibold">Contact information</h2>
                    {/* Email */}
                    <Field data-invalid={!!errors.email}>
                        <Label htmlFor="email" className="text-xs">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@email.com"
                            aria-invalid={!!errors.email}
                            {...register("email")}
                        />
                        {errors.email && (
                            <p className="text-xs text-destructive">
                            {errors.email.message}
                            </p>
                        )}
                    </Field>
                </section>

                {/* Shipping section */}
                <section className="space-y-4 border-t pt-6">
                    <h2 className="text-sm font-semibold">Shipping address</h2>

                    {/* Name and lastname */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field data-invalid={!!errors.firstName}>
                            <Label htmlFor="firstName" className="text-xs font-medium">First name</Label>
                            <Input
                                id="firstName"
                                type="text"
                                placeholder="Willson"
                                aria-invalid={!!errors.firstName}
                                {...register("firstName")}
                            />
                            {errors.firstName && (
                                <p className="text-xs text-destructive">
                                    {errors.firstName.message}
                                </p>
                            )}
                        </Field>
                        <Field data-invalid={!!errors.lastName}>
                            <Label htmlFor="lastname" className="text-xs font-medium">Last name</Label>
                            <Input
                                id="lastname"
                                type="text"
                                placeholder="Rivera"
                                aria-invalid={!!errors.lastName}
                                {...register("lastName")}
                            />
                            {errors.lastName && (
                                <p className="text-xs text-destructive">
                                    {errors.lastName.message}
                                </p>
                            )}
                        </Field>
                    </div>

                    {/* Street Address */}
                    <Field data-invalid={!!errors.address}>
                        <Label htmlFor="address" className="text-xs font-medium">Street Address</Label>
                        <Input
                            id="address"
                            type="text"
                            placeholder="123 Dusk Ave, Apt 4B"
                            aria-invalid={!!errors.address}
                            {...register("address")}
                        />
                        {errors.address && (
                            <p className="text-xs text-destructive">
                                {errors.address.message}
                            </p>
                        )}
                    </Field>

                    {/* City + State + Postal code */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <Field data-invalid={!!errors.city}>
                            <Label htmlFor="city" className="text-xs font-medium">
                                City
                            </Label>
                            <Input
                                id="city"
                                type="text"
                                aria-invalid={!!errors.city}
                                placeholder="Guadalajara"
                                {...register("city")}
                            />
                            {errors.city && (
                                <p className="text-xs text-destructive">
                                    {errors.city.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.state}>
                            <Label htmlFor="state" className="text-xs font-medium">
                                State
                            </Label>
                            <Input
                                id="state"
                                type="text"
                                placeholder="Jalisco"
                                aria-invalid={!!errors.state}
                                {...register("state")}
                            />
                            {errors.state && (
                                <p className="text-xs text-destructive">
                                    {errors.state.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.postal}>
                            <Label htmlFor="postal" className="text-xs font-medium">
                                Postal code
                            </Label>
                            <Input
                                id="postal"
                                type="text"
                                aria-invalid={!!errors.postal}
                                placeholder="44100"
                                {...register("postal")}
                            />
                            {errors.postal && (
                                <p className="text-xs text-destructive">
                                    {errors.postal.message}
                                </p>
                            )}
                        </Field>
                    </div>
                </section>

                {/* Payment section */}
                <section className="space-y-4 border-t pt-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-semibold">Payment details</h2>
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                            <Lock className="size-3" />
                            Encrypted
                        </span>
                    </div>

                    <Field data-invalid={!!errors.cardNumber}>
                        <Label htmlFor="cardNumber" className="text-xs font-medium">Card number</Label>
                        <Input
                            id="cardNumber"
                            type="text"
                            placeholder="4242 •••• •••• 4242"
                            aria-invalid={!!errors.cardNumber}
                            {...register("cardNumber")}
                        />
                        {errors.cardNumber && (
                            <p className="text-xs text-destructive">
                                {errors.cardNumber.message}
                            </p>
                        )}
                    </Field>

                    <div className="grid grid-cols-2 gap-4">
                        <Field data-invalid={!!errors.expiry}>
                            <Label htmlFor="expiry" className="text-xs font-medium">
                                Expiration (MM/YY)
                            </Label>
                            <Input
                                id="expiry"
                                type="text"
                                placeholder="09/28"
                                aria-invalid={!!errors.expiry}
                                {...register("expiry")}
                            />
                            {errors.expiry && (
                                <p className="text-xs text-destructive">
                                    {errors.expiry.message}
                                </p>
                            )}
                        </Field>
                        <Field data-invalid={!!errors.cvc}>
                            <Label htmlFor="cvc" className="text-xs font-medium">CVC</Label>
                            <Input
                                id="cvc"
                                type="text"
                                placeholder="123"
                                aria-invalid={!!errors.cvc}
                                {...register("cvc")}
                            />
                            {errors.cvc && (
                                <p className="text-xs text-destructive">
                                    {errors.cvc.message}
                                </p>
                            )}
                        </Field>
                    </div>
                </section>

                {/* Action payment button */}
                <Button
                    type="submit"
                    size="lg"
                    disabled={isProcessing || cart.length === 0}
                    className="h-12 w-full cursor-pointer rounded-xl text-sm font-semibold shadow-sm"
                >
                    {isProcessing
                    ? 
                        <>
                            <Spinner />
                            Processing....
                        </>
                    : 
                        <>
                            Pay ${total.toFixed(2)}
                        </>
                    }
                </Button>
            </form>

            {/* Right column: Order summary */}
            <aside className="lg:col-span-5">
                <div className="sticky top-24 rounded-2xl border bg-muted/30 p-6">
                    <h2 className="text-sm font-semibold">Order summary</h2>
                    <div className="mt-4 max-h-80 divide-y overflow-y-auto pr-4">
                        {cart.map(item => (
                            <div key={item.cartItemId} className="flex gap-3 py-3">
                                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg border bg-muted">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="flex flex-1 items-start justify-between gap-2">
                                    <div>
                                        <p className="text-xs font-semibold leading-tight">
                                            {item.name}
                                        </p>
                                        <p className="mt-1 text-[11px] text-muted-foreground">
                                            {item.selectedColor} · {item.selectedSize}
                                        </p>
                                        <p className="mt-1 text-[11px]">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>
                                    <span className="text-xs font-semibold">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 space-y-2 border-t pt-4 text-xs">
                        <div className="flex justify-between text-muted-foreground">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                            <span>Estimated tax</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between border-t pt-3 text-sm font-bold text-foreground">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2 border-t pt-4 text-[11px] text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <Truck className="h-3.5 w-3.5 shrink-0" />
                            <span>Free shipping $100+</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                            <span>30-day returns</span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
      </div>
    )
}
