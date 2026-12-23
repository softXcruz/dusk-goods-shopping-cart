// Import libraries
import { useEffect, useReducer, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import { ThemeProvider } from "./components/theme-provider";
import { initialProductModalState, productModalReducer } from "./reducers/productModalReducer";
import type { Product } from "./constants/products";
import { Toaster } from "./components/ui/sonner";
import ProductDetailModal from "./components/ProductDetailModal";
import { cartReducer, initialCartState } from "./reducers/cart-reducer";
import CheckoutView from "./components/CheckoutView";

// Define the main component
function App() {
  // Manage product quick-view modal state with useReducer
  const [modalState, dispatchModal] = useReducer(productModalReducer, initialProductModalState);

  // Manage shopping cart state
  const [cartState, dispatchCart] = useReducer(cartReducer, initialCartState);

  // Manage checkout view toggle
  const [isCheckout, setIsCheckout] = useState(false);

  // Open the modal populated with the selected product
  const handleOpenModal = (product: Product) => {
    dispatchModal({ type: "open-modal", payload: product });
  };
  
  // Only allow entering checkout when there is at least one item in the cart
  const handleGoToCheckout = () => {
    if (cartState.cart.length === 0) return;
    setIsCheckout(true);
  };

  // Retrieve data from cart local storage
  useEffect(() => {
    localStorage.setItem("dusk-goods-cart", JSON.stringify(cartState.cart))
  }, [cartState.cart]);

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background text-foreground">
        <Navbar 
          cart={cartState.cart}
          dispatchCart={dispatchCart}
          onCheckout={handleGoToCheckout}
        />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {isCheckout ? (
            <CheckoutView
              cart={cartState.cart}
              dispatchCart={dispatchCart}
              onBackToStore={() => setIsCheckout(false)}
            />
          ) : (
            <ProductList onOpenModal={handleOpenModal} />
          )}
        </main>
        <Footer/>

        {/* Product Detail and variant selection modal */}
        <ProductDetailModal
          modalState={modalState}
          dispatch={dispatchModal}
          dispatchCart={dispatchCart}
        />
      </div>
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          classNames: {
            description: "!text-muted-foreground !opacity-90 rounded-xl",
          },
          closeButton: true
        }}
      />
    </ThemeProvider>
  );
}

export default App;
