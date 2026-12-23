// Import libraries
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import type { ProductModalState } from "@/types";
import type { ProductModalAction } from "@/reducers/productModalReducer";
import { Check, RotateCcw, ShieldCheck, ShoppingBag, Sparkles, Star, Truck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import type { CartAction } from "@/reducers/cart-reducer";
import { toast } from "sonner";
import { useEffect, useState } from "react";


// Define component props 
type ProductDetailModalProps = {
    modalState: ProductModalState;
    dispatch: React.Dispatch<ProductModalAction>;
    dispatchCart: React.Dispatch<CartAction>;
}

// Define the component
export default function ProductDetailModal({ modalState, dispatch, dispatchCart }: ProductDetailModalProps) {
    // Extract current modal state values
    const { isOpen, selectedProduct, selectedColor, selectedSize } = modalState;


    // Dentro de ProductDetailModal:
    const [isAdded, setIsAdded] = useState(false);

    // Reset button feedback state if the user switches product, color, or size
    useEffect(() => {
        setIsAdded(false);
        }, [selectedProduct?.id, selectedColor, selectedSize]);

        const handleAddClick = () => {
        if (!selectedProduct || isAdded) return;

        dispatchCart({
            type: "add-to-cart",
            payload: {
                product: selectedProduct,
                selectedColor,
                selectedSize,
            },
        });

        toast("Added to bag", {
            description: `${selectedProduct.name} · ${selectedColor} / ${selectedSize}`,
        });

        setIsAdded(true);
        setTimeout(() => {
            setIsAdded(false);
        }, 1500);
    };

    // Avoid if no product is selected 
    if(!selectedProduct) return null;

    // Calculate savings amount when an original price exists
    const savings = selectedProduct.originalPrice
        ? selectedProduct.originalPrice - selectedProduct.price
        : 0;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if(!open) dispatch({ type: "close-modal" }) }}>
            <DialogContent className="max-h-[90vh] overflow-y-auto border-border/70 bg-card p-0 text-card-foreground sm:max-w-3xl">
                <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Left column: product image and status badges */}
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-muted md:col-span-6 md:aspect-auto md:min-h-125">
                        <img 
                            src={selectedProduct?.image} 
                            alt={selectedProduct?.name} 
                            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105" 
                        />

                        {/* Top badges for discount or new arrival */}
                        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                            {selectedProduct.discount && (
                                <Badge
                                    variant="destructive"
                                    className="rounded-md px-2.5 py-0.5 text-[11px] font-semibold shadow-sm"
                                >
                                    {selectedProduct.discount}
                                </Badge>
                            )}
                            {selectedProduct.isNew && (
                                <Badge
                                    className="rounded-md px-2 py-0.5 text-[11px] font-normal backdrop-blur-md bg-blue-600/10 text-blue-600"
                                >
                                    <Sparkles className="h-3 w-3" />
                                    New Arrival
                                </Badge>
                            )}
                        </div>

                        {/* Bottom subtle stock pill */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-2/3 items-end bg-linear-to-t from-black/85 via-black/45 via-45% to-transparent p-4">
                            <div className="inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 text-[11px] font-medium text-foreground shadow-sm backdrop-blur-md">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                In stock · Ready to ship
                            </div>
                        </div>
                    </div>

                    {/* Right column: product info and variant selectors */}
                    <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 md:col-span-6 md:max-h-[92vh] md:overflow-y-auto">
                        <div className="space-y-5">
                            {/* Category - title and editorial description */}
                            <DialogHeader className="space-y-1.5 text-left">
                                <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                                        {selectedProduct.category}
                                    </span>
                                    {/* Rating summary */}
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                                        <span className="font-semibold text-foreground">
                                            {selectedProduct.rating}
                                        </span>
                                        <span>({selectedProduct.reviews})</span>
                                    </div>
                                </div>

                                {/* Title + Description */}
                                <DialogTitle className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                                    {selectedProduct.name}
                                </DialogTitle>
                                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                                    {selectedProduct.description}
                                </DialogDescription>
                            </DialogHeader>

                            {/* Price block with discount badge */}
                            <div className="flex flex-wrap items-baseline gap-2.5 border-y border-border/60 py-3.5">
                                <span className="text-2xl font-bold tracking-tight text-foreground">
                                    ${selectedProduct.price.toFixed(2)}
                                </span>
                                {selectedProduct.originalPrice && (
                                    <>
                                        <span className="text-sm text-muted-foreground line-through">
                                            ${selectedProduct.originalPrice.toFixed(2)}
                                        </span>
                                        <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                            Save ${savings.toFixed(0)}
                                        </span>
                                    </>
                                )}
                            </div>

                            {/* Color swatch selector */}
                            {selectedProduct.colors.length > 0 && (
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-medium text-muted-foreground">
                                            Color
                                        </span>
                                        <span className="font-semibold text-foreground">{selectedColor}</span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        {selectedProduct.colors.map((color) => {
                                            // Indicator
                                            const active = selectedColor === color.name;
                                            return (
                                                <Button
                                                    key={color.name}
                                                    onClick={() => dispatch({ type: "select-color", payload: color.name })}
                                                    className={`group relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/15 transition-all dark:border-white/20 ${
                                                        active
                                                        ? "scale-105 ring-2 ring-foreground ring-offset-2 ring-offset-card"
                                                        : "opacity-85 hover:scale-105 hover:opacity-100"
                                                    }`}
                                                    style={{ backgroundColor: color.hex }}
                                                >
                                                    {active && (
                                                        <Check className="h-3.5 w-3.5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]" />
                                                    )}
                                                </Button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Size selector */}
                            {selectedProduct.sizes.length > 0 && (
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-medium text-muted-foreground">
                                            Size
                                        </span>
                                        <span className="text-muted-foreground">
                                            Selected:{" "}
                                            <strong className="font-semibold text-foreground">
                                                {selectedSize}
                                            </strong>
                                        </span>
                                    </div>

                                    <div
                                        className={`grid gap-2 ${
                                        selectedProduct.sizes.length === 1
                                            ? "grid-cols-1"
                                            : "grid-cols-4"
                                        }`}
                                    >
                                        {selectedProduct.sizes.map((size) => {
                                            const active = selectedSize === size;

                                            return (
                                                <Button
                                                    key={size}
                                                    variant={active ? "default" : "outline"}
                                                    size="sm"
                                                    onClick={() =>
                                                        dispatch({ type: "select-size", payload: size })
                                                    } 
                                                    className={`h-9 cursor-pointer rounded-lg text-xs font-semibold transition-all ${
                                                        active
                                                        ? "shadow-sm"
                                                        : "border-border/70 hover:border-foreground/40"
                                                    }`}
                                                >
                                                    {size}
                                                </Button>
                                            )
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Bottom action button and store trust guarantees */}
                        <div className="space-y-4 pt-1">
                            <Button
                                size="lg"
                                onClick={handleAddClick}
                                className={`h-11 w-full cursor-pointer gap-2 rounded-xl text-sm font-semibold shadow-sm transition-all duration-300 active:scale-[0.98] ${
                                    isAdded
                                    ? "bg-emerald-600 text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:text-zinc-950"
                                    : ""
                                }`}
                            >
                                {isAdded ? (
                                    <>
                                        <Check className="h-4 w-4 animate-in zoom-in-50 duration-200" />
                                        <span>Added to bag</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingBag className="h-4 w-4 transition-transform group-hover/button:-translate-y-0.5" />
                                        <span>Add to cart · ${selectedProduct.price.toFixed(2)}</span>
                                    </> 
                                )}
                            </Button>
                            {/* Store trust perks */}
                            <div className="grid grid-cols-3 gap-2 rounded-xl border border-border/50 bg-muted/40 p-3 text-center text-[11px] text-muted-foreground">
                                <div className="flex flex-col items-center gap-1">
                                    <Truck className="h-3.5 w-3.5 text-foreground" />
                                    <span>Free shipping</span>
                                </div>
                                <div className="flex flex-col items-center gap-1 border-x border-border/50 px-1">
                                    <RotateCcw className="h-3.5 w-3.5 text-foreground" />
                                    <span>30-day returns</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <ShieldCheck className="h-3.5 w-3.5 text-foreground" />
                                    <span>2-yr warranty</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
