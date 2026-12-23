// Import libraries
import type { CartItem } from "@/types";
import MobileNav from "./MovileNavbar";
import NavMenu from "./NavMenu";
import UserActions from "./UserActions";
import type { CartAction } from "@/reducers/cart-reducer";

// Define component props
type NavbarProps = {
  cart: CartItem[];
  dispatchCart: React.Dispatch<CartAction>;
  onCheckout: () => void;
}

// Define the component
export default function Navbar({ cart, dispatchCart, onCheckout }: NavbarProps) {
  
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-0.5 px-4 sm:px-6 lg:px-8">
        {/* logo */}
        <a
          href="/"
          className="flex shrink-0 items-center gap-2 font-semibold tracking-tight"
        >
          <div className="flex shrink-0 items-center justify-center rounded-md bg-zinc-100 transition-colors hover:bg-zinc-200 dark:bg-zinc-50 dark:hover:bg-zinc-200 h-8 w-8">
            <img
              src="/img/dusk-goods-icon.png"
              alt="Dusk Goods"
              className="h-6 object-contain"
            />
          </div>
          <span className="text-lg font-bold sm:text-base">Dusk Goods</span>
        </a>

        {/* Nav menu */}
        <NavMenu/>

        <div className="flex items-center gap-2">
          {/* User actions */}
          <UserActions 
            cart={cart}
            dispatchCart={dispatchCart}
            onCheckout={onCheckout}
          />

          {/* Mobile navbar */}
          <MobileNav />
        </div>
      </div>
    </nav>
  );
}
