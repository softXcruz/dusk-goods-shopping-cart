// Import libraries
import type { Product } from "@/constants/products";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { ShoppingBag, Star } from "lucide-react";
import { Button } from "./ui/button";

// Define component props
type ProductCardProps = {
    product: Product;
    onOpenModal: (produc: Product) => void;
}

// Define the component
export default function ProductCard({ product, onOpenModal }: ProductCardProps) {
    return (
        <Card className="group flex flex-col overflow-hidden rounded-xl border-border/60 bg-card gap-0 p-0 transition-all duration-300 hover:border-border hover:shadow-md">
            {/* Image content */}
            <div className="relative aspect-6/6 w-full overflow-hidden bg-muted">
                <img 
                    src={product.image}
                    alt={product.name} 
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />

                {/* Optional badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {product.discount && (
                        <Badge
                            variant="destructive"
                            className="rounded-md px-2 py-0.5 text-[11px] font-normal backdrop-blur-md"
                        >
                            {product.discount} Off
                        </Badge>
                    )}
                    {product.isNew && !product.discount && (
                        <Badge className="rounded-md px-2 py-0.5 text-[11px] font-normal backdrop-blur-md bg-blue-600/10 text-blue-600">
                            New
                        </Badge>
                    )}
                </div>
            </div>

            {/* Product info */}
            <CardContent className="flex flex-col gap-1 px-4 pt-3.5 pb-2">
                <span className="text-xs font-medium tracking-wide text-muted-foreground">
                    {product.category}
                </span>
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground">
                    {product.name}
                </h3>
                <p className="line-clamp-1 text-xs text-muted-foreground">
                    {product.description}
                </p>

                {/* Price and discount */}
                <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-base font-bold text-foreground">
                        ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                            ${product.originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>

                {/* Rating and reviews */}
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <div className="flex items-center text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-current" />
                    </div>
                    <span className="font-medium text-foreground">{product.rating}</span>
                    <span>·</span>
                    <span>{product.reviews} reviews</span>
                </div>
            </CardContent>

            {/* Action product buttons */}
            <CardFooter className="mt-auto flex items-center gap-2 px-4 pt-2 pb-4">
                <Button 
                    className="flex-1 cursor-pointer gap-2 rounded-lg text-xs font-medium"
                    onClick={() => onOpenModal(product)}
                >
                    <ShoppingBag className="h-4 w-4" />
                    Add to cart
                </Button>
            </CardFooter>
        </Card>
    )
}
