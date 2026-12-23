// Import libraries
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { accessories } from "@/constants/navigation";

// Define the component
export default function NavMenu() {
  return (
    <div className="hidden md:flex">
        <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-2">
              {/* Collections */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Collections</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-140 grid-cols-2 gap-6">
                    <NavigationMenuLink
                      className="p-2"
                      render={
                        <a href="/collections/timeless-classics" className="group flex flex-col items-start rounded-md p-2 hover:bg-accent">
                          <img
                            src="/img/essential-sweater.webp"
                            alt="Timeless Classics"
                            className="h-40 w-full rounded-md object-cover"
                          />
                          <div className="flex flex-col gap-1 mt-1">
                            <p className="text-sm font-semibold">Timeless Classics</p>
                            <p className="text-xs text-muted-foreground">
                              Elevate your style with essentials
                            </p>
                          </div>
                        </a>
                      }
                    />

                    <div className="flex flex-col justify-center gap-2">
                      <NavigationMenuLink
                        render={
                          <div className="flex flex-col gap-1 items-start rounded-md p-2 hover:bg-accent">
                            <div className="text-sm font-semibold">Trends</div>
                            <p className="text-xs text-muted-foreground">
                              Discover this summer&apos;s trendy products.
                            </p>
                          </div>
                        }
                      />
                      <NavigationMenuLink
                        render={
                          <div className="flex flex-col gap-1 items-start rounded-md p-2 hover:bg-accent">
                            <div className="text-sm font-semibold">Best Sellers</div>
                            <p className="text-xs text-muted-foreground">
                              We&apos;ve collected the best-selling products for you.
                            </p>
                          </div>
                        }
                      />
                      <NavigationMenuLink
                        render={
                          <div className="flex flex-col gap-1 items-start rounded-md p-2 hover:bg-accent">
                            <div className="text-sm font-semibold">New Arrivals</div>
                            <p className="text-xs text-muted-foreground">
                              The latest pieces, just landed in store.
                            </p>
                          </div>
                        }
                      />
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Accessories */}
              <NavigationMenuItem>
                <NavigationMenuTrigger>Accessories</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-105 grid-cols-2 gap-3 p-2">
                    {accessories.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.title}
                        >
                          <NavigationMenuLink
                            className="p-2"
                            render={
                              <a
                                href={item.href}
                                className="flex items-center gap-3 rounded-md p-2 text-sm font-medium hover:bg-accent"
                              >
                                <Icon className="h-4 w-4 text-muted-foreground" />
                                <span>{item.title}</span>
                              </a>
                            }
                          />
                        </li>
                      )
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Women */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  render={<a href="/">Women</a>}
                />
              </NavigationMenuItem>

              {/* Men */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  render={<a href="/">Men</a>}
                />
              </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    </div>
  )
}
