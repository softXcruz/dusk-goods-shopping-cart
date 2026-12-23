// Import libraries
import { Search, Sun, Moon, User, Package, CreditCard, Settings, HelpCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import type { CartItem } from "@/types";
import type { CartAction } from "@/reducers/cart-reducer";
import CartSheet from "./CartSheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import MobileNav from "./MovileNavbar";

// Define component props
type UserActionsProps = {
  cart: CartItem[];
  dispatchCart: React.Dispatch<CartAction>;
  onCheckout: () => void;
};

// Define the component
export default function UserActions({ cart, dispatchCart, onCheckout }: UserActionsProps) {
    // State use theme
    const { theme, setTheme } = useTheme();

    // Handle to change theme
    const toogleTheme =() => {
        setTheme(theme === 'dark' ? "light" : "dark");
    }
    return (
        <div className="flex items-center gap-1.5">
            {/* Search */}
            <Button variant="ghost" size="icon" className="cursor-pointer hidden sm:inline-flex" aria-label="Search">
                <Search className="h-5 w-5" />
            </Button>

            {/* Toggle Dark / Light Mode */}
            <Button
                variant="ghost"
                size="icon"
                onClick={toogleTheme}
                className="cursor-pointer"
                aria-label="Toggle theme"
            >
                <Sun className="h-5 w-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Moon className="absolute h-5 w-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            </Button>


            {/* Cart */}
            <CartSheet cart={cart} dispatchCart={dispatchCart} onCheckout={onCheckout}/>

            {/* Mobile navbar */}
            <MobileNav />

            {/* Buttonn to view menu profile */}
            <DropdownMenu>
                <DropdownMenuTrigger 
                    render={
                        <Button
                            variant="outline"
                            size="icon"
                            className="size-8 cursor-pointer overflow-hidden rounded-full border border-border/60 p-0 transition-all hover:ring-2 hover:ring-ring/40 focus-visible:ring-2"
                        >
                            <img src="/img/img-profile.jpg" alt="profile" className="h-full w-full object-cover" />
                        </Button>
                    } 
                />
                <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="w-64 rounded-lg p-1.5"
                >
                    <DropdownMenuGroup>
                        <DropdownMenuLabel className="p-2 font-normal">
                            <div className="flex items-center gap-3">
                                <Avatar className="size-9 border">
                                    <AvatarImage src="/img/img-profile.jpg" alt="Willson Rivera" />
                                    <AvatarFallback className="text-xs font-semibold">WR</AvatarFallback>
                                </Avatar>
                                <div className="flex min-w-0 flex-1 flex-col">
                                    <p className="truncate text-sm font-semibold leading-tight text-accent-foreground">
                                        Emilly Rivera
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        emilly_rivera@email.com
                                    </p>
                                </div>
                            </div>
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem className="cursor-pointer rounded-lg">
                            <User className="text-muted-foreground"/>
                            <span>Profile</span>
                            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="cursor-pointer rounded-lg">
                            <Package className="text-muted-foreground"/>
                            <span>Orders</span>
                            <Badge variant="secondary" className="ml-auto h-5 px-1.5 text-[10px]">
                                2
                            </Badge>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="cursor-pointer rounded-lg">
                            <CreditCard className="text-muted-foreground"/>
                            <span>Billing &amp; cards</span>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />

                    <DropdownMenuGroup>
                        <DropdownMenuItem className="cursor-pointer rounded-lg">
                            <Settings className="text-muted-foreground"/>
                            <span>Settings</span>
                            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="cursor-pointer rounded-lg">
                            <HelpCircle className="text-muted-foreground"/>
                            <span>Support</span>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive" className="cursor-pointer rounded-lg">
                        <LogOut />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
