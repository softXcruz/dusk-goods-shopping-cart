// Import libraries
import { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { accessories } from "@/constants/navigation";

export default function MobileNav() {
  const [openSection, setOpenSection] = useState<string | null>("collections");

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          }
        />

        <SheetContent
          side="right"
          className="flex w-[320px] flex-col p-0 sm:w-90"
        >
          {/* Header del Sheet */}
          <SheetHeader className="border-b px-6 py-4 text-left">
            <SheetTitle className="flex items-center gap-2.5 text-base font-semibold">
              <div className="h-8 w-8 bg-zinc-100 flex items-center justify-center rounded-md hover:bg-zinc-200">
                <img
                  src="/img/dusk-goods-icon.png"
                  alt="logotipo"
                  className="h-6"
                />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Dusk Goods
              </span>
            </SheetTitle>
          </SheetHeader>

          {/* Contenido scrollable */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="flex flex-col divide-y">
              {/* 1. Collections (desplegable, abierto por defecto como en la captura) */}
              <div className="pb-4">
                <button
                  type="button"
                  onClick={() => toggleSection("collections")}
                  className="flex w-full items-center justify-between py-2 text-sm font-semibold"
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                      openSection === "collections" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openSection === "collections" && (
                  <div className="mt-2 space-y-3">
                    {/* Tarjeta destacada con tu imagen */}
                    <a
                      href="/collections/timeless-classics"
                      className="block rounded-xl border bg-card p-3 transition-colors hover:bg-accent"
                    >
                      <img
                        src="/img/essential-sweater.webp"
                        alt="Timeless Classics"
                        className="h-36 w-full rounded-lg object-cover"
                      />
                      <div className="mt-2.5 space-y-0.5">
                        <p className="text-sm font-semibold">
                          Timeless Classics
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Elevate your style with essentials
                        </p>
                      </div>
                    </a>

                    {/* Sub-enlaces */}
                    <div className="flex flex-col gap-1">
                      <a
                        href="/"
                        className="rounded-lg p-2.5 transition-colors hover:bg-accent"
                      >
                        <div className="text-sm font-semibold">Trends</div>
                        <p className="text-xs text-muted-foreground">
                          Discover this summer&apos;s trendy products.
                        </p>
                      </a>
                      <a
                        href="/"
                        className="rounded-lg p-2.5 transition-colors hover:bg-accent"
                      >
                        <div className="text-sm font-semibold">
                          Best Sellers
                        </div>
                        <p className="text-xs text-muted-foreground">
                          We&apos;ve collected the best-selling products for
                          you.
                        </p>
                      </a>
                      <a
                        href="/"
                        className="rounded-lg p-2.5 transition-colors hover:bg-accent"
                      >
                        <div className="text-sm font-semibold">
                          New Arrivals
                        </div>
                        <p className="text-xs text-muted-foreground">
                          The latest pieces, just landed in store.
                        </p>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Accessories (desplegable con tus íconos) */}
              <div className="py-3">
                <button
                  type="button"
                  onClick={() => toggleSection("accessories")}
                  className="flex w-full items-center justify-between py-2 text-sm font-semibold"
                >
                  <span>Accessories</span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                      openSection === "accessories" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openSection === "accessories" && (
                  <ul className="mt-2 grid grid-cols-1 gap-1">
                    {accessories.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title}>
                          <a
                            href={item.href}
                            className="flex items-center gap-3 rounded-lg p-2.5 text-sm font-medium transition-colors hover:bg-accent"
                          >
                            <Icon className="h-4 w-4 text-muted-foreground" />
                            <span>{item.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* 3. Enlaces directos Women y Men */}
              <div className="flex flex-col gap-1 pt-3">
                <a
                  href="/"
                  className="rounded-lg py-2.5 text-sm font-semibold transition-colors hover:text-primary"
                >
                  Women
                </a>
                <a
                  href="/"
                  className="rounded-lg py-2.5 text-sm font-semibold transition-colors hover:text-primary"
                >
                  Men
                </a>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
