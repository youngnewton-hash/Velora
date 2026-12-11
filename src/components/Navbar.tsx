import { useState } from "react";
import { UserCircle2Icon, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";


function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { itemCount } = useCart();

    const links = [
        { label: "Home", to: "/" },
        { label: "Shop", to: "/shop" },
        { label: "Categories", to: "/shop#categories" },
        { label: "About", to: "/#about" },
        { label: "Contact", to: "/#contact" },
    ];

    return (
        <nav
            className="relative bg-[url('/photos/navbar.png')] bg-cover bg-center"
        >
            <div className="container mx-auto flex h-20 items-center justify-between gap-2 px-4">
                <Link to="/" className="shrink-0 text-3xl font-bold sm:text-4xl" aria-label="Velora home">
                    Velora<span className="text-[#D4A72C]">.</span>
                </Link>

                <ul className="hidden items-center space-x-2 md:flex lg:space-x-6 ">
                    {links.map((link) => (
                        <li key={link.label}>
                            <Link to={link.to} className="p-2 hover:underline underline-offset-8 decoration-2 cursor-pointer ">{link.label}</Link>
                        </li>
                    ))}
                </ul>

                <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-0 md:gap-2">
                    <button type="button" aria-label="Account" className="rounded-md p-2 transition-colors hover:bg-black/5">
                        <UserCircle2Icon aria-hidden="true" size={23} />
                    </button>
                    <Link
                        to="/cart"
                        aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
                        className="relative inline-flex items-center gap-2 rounded-md p-2 text-sm font-medium transition-colors hover:bg-black/5"
                    >
                        <span className="relative">
                            <ShoppingCart aria-hidden="true" size={23} />
                            {itemCount > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4A72C] px-1 text-[10px] font-bold text-black">
                                    {itemCount > 99 ? "99+" : itemCount}
                                </span>
                            )}
                        </span>
                        <span className="hidden sm:inline">Cart</span>
                    </Link>
                </div>

                {/* Hamburger menu button for mobile view */}
                <button
                    type="button"
                    className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-md border border-black/30 md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <span className="block h-0.5 w-5 bg-black" />
                    <span className="block h-0.5 w-5 bg-black" />
                    <span className="block h-0.5 w-5 bg-black" />
                </button>
            </div>

            {isMenuOpen && (
                <ul className="absolute left-0 top-full z-20 w-full border-t border-black/10 bg-white px-4 py-3 shadow-md md:hidden">
                    {links.map((link) => (
                        <li key={link.label}>
                            <Link
                                to={link.to}
                                className="block py-3 text-center hover:bg-gray-100"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    )
}

export default Navbar