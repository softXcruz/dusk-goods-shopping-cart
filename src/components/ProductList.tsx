// Import libraries
import { useState } from "react";
import { products } from "@/data";
import { Button } from "./ui/button";
import ProductCard from "./ProductCard";
import { categories, type Product } from "@/constants/products";

// Define component props
type ProductListProps = {
    onOpenModal: (product: Product) => void;
}

// Define the component
export default function ProductList({ onOpenModal }: ProductListProps) {
    // state to handle the filters
    const [selectedCategory, setSelectedCategory] = useState<string>("All");

    // Filters
    const filteredProducts = 
        selectedCategory === "All"
        ? products
        : products.filter((item) => item.category === selectedCategory);

    return (
        <section>
            {/* Header  */}
            <div className="mb-8 mt-2 flex flex-col items-start text-left sm:items-center sm:text-center">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Trending now. Step into style.
                </h1>
                <p className="mt-2 max-w-md text-base text-muted-foreground sm:text-sm">
                    Heavyweight silhouettes and everyday essentials crafted in neutral tones.
                </p>

                {/* Filters by category: scroll horizontal en mobile, centrado en desktop */}
                <div className="mt-6 flex w-full items-center gap-2 overflow-x-auto pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
                    {categories.map((category) => {
                        const isActive = selectedCategory === category;

                        return (
                            <Button
                                key={category}
                                variant={isActive ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedCategory(category)}
                                className="shrink-0 cursor-pointer rounded-full px-4 text-xs font-medium"
                            >
                                {category}
                            </Button>
                        );
                    })}
                </div>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-5">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} onOpenModal={onOpenModal}/>
                ))}
            </div>
        </section>
    )
}
