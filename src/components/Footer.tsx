// Import libraries
import { Mail, Globe, type LucideProps } from "lucide-react";

const InstagramIcon = (props: LucideProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const FacebookIcon = (props: LucideProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const XIcon = (props: LucideProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
);

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Collections", href: "#collections" },
    { label: "Products", href: "#products" },
    { label: "Contact", href: "#contact" },
    { label: "FAQ", href: "#faq" },
];

const socialLinks = [
    { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
    { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
    { label: "X", href: "https://x.com", icon: XIcon },
    { label: "Store", href: "#store", icon: Globe },
    { label: "Email", href: "mailto:hello@duskgoods.com", icon: Mail },
];

const legalLinks = [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Cookie Settings", href: "#cookies" },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-border/60 bg-background text-foreground">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                {/* Fila superior: Grid de 1 columna en móvil -> 3 columnas simétricas en desktop */}
                <div className="flex flex-col items-center gap-6 md:grid md:grid-cols-3 md:items-center">
                    {/* Izquierda: Logo de Dusk Goods */}
                    <div className="flex justify-center md:justify-start">
                        <a
                            href="/"
                            className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight"
                        >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-zinc-100 transition-colors hover:bg-zinc-200 dark:bg-zinc-50 dark:hover:bg-zinc-200">
                                <img
                                    src="/img/dusk-goods-icon.png"
                                    alt="Dusk Goods"
                                    className="h-5 w-5 object-contain"
                                />
                            </div>
                            <span className="text-sm font-bold sm:text-base">Dusk Goods</span>
                        </a>
                    </div>

                    {/* Centro: Navegación */}
                    <nav
                        aria-label="Footer navigation"
                        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm text-muted-foreground sm:gap-x-6"
                    >
                        {navLinks.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="py-1 transition-colors hover:text-foreground"
                        >
                            {item.label}
                        </a>
                        ))}
                    </nav>

                    {/* Derecha: Íconos sociales */}
                    <div className="flex items-center justify-center gap-2 text-muted-foreground md:justify-end">
                        {socialLinks.map(({ label, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target={href.startsWith("http") ? "_blank" : undefined}
                                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                                aria-label={label}
                                className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <Icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Línea divisoria */}
                <div className="my-6 border-t border-border/60 sm:my-8" />

                {/* Fila inferior: Copyright + Enlaces legales */}
                <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
                    <p className="order-2 sm:order-1">
                        © {currentYear} Dusk Goods by <strong>softXcruz</strong>. All rights reserved.
                    </p>

                    <div className="order-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:order-2 sm:gap-6">
                        {legalLinks.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="transition-colors hover:text-foreground"
                        >
                            {item.label}
                        </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
  );
}