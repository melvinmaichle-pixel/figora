import { Link, useLocation } from "react-router-dom";
import { useState, useCallback } from "react";
import { navLinks } from "../constants";

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);
    const closeMenu = useCallback(() => setIsMenuOpen(false), []);

    // Handle keyboard navigation for accessibility
    const handleKeyDown = useCallback((e) => {
        if (e.key === "Escape" && isMenuOpen) {
            setIsMenuOpen(false);
        }
    }, [isMenuOpen]);

    return (
        <header onKeyDown={handleKeyDown}>
            <nav className="navbar flex items-center justify-between" role="navigation" aria-label="Main navigation">
                <Link to="/" className="logo" aria-label="Figora Home">
                    <span className="text-gradient font-bold text-xl sm:text-2xl">Figora</span>
                </Link>
                <div className="flex items-center gap-8 ml-auto">
                    <ul className="desktop-nav hidden lg:flex items-center gap-8" role="menubar">
                        {navLinks.map(({ label, path }) => (
                            <li key={label} role="none">
                                <Link
                                    to={path}
                                    className={location.pathname === path ? "active" : ""}
                                    role="menuitem"
                                    aria-current={location.pathname === path ? "page" : undefined}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link
                        to="/admin"
                        className="magnetic-btn hidden lg:inline-block btn-gradient py-2 px-6 rounded-full font-semibold text-sm"
                    >
                        Log In
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn lg:hidden flex flex-col gap-1.5 p-2"
                    onClick={toggleMenu}
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-nav"
                >
                    <span
                        className={`w-6 h-0.5 bg-ash-black transition-transform duration-300 ${
                            isMenuOpen ? "rotate-45 translate-y-2" : ""
                        }`}
                        aria-hidden="true"
                    />
                    <span
                        className={`w-6 h-0.5 bg-ash-black transition-opacity duration-300 ${
                            isMenuOpen ? "opacity-0" : ""
                        }`}
                        aria-hidden="true"
                    />
                    <span
                        className={`w-6 h-0.5 bg-ash-black transition-transform duration-300 ${
                            isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                        }`}
                        aria-hidden="true"
                    />
                </button>
            </nav>

            {/* Mobile Menu */}
            <div
                id="mobile-nav"
                className={`mobile-menu lg:hidden fixed inset-0 top-[7vh] bg-white/95 backdrop-blur-lg z-40 transition-all duration-500 ${
                    isMenuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                }`}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
            >
                <ul className="flex flex-col items-center justify-center h-full gap-4 sm:gap-5 md:gap-6 py-6" role="menu">
                    {navLinks.map(({ label, path }) => (
                        <li key={label} role="none">
                            <Link
                                to={path}
                                onClick={closeMenu}
                                className={`text-base sm:text-lg md:text-xl lg:text-2xl font-semibold transition-colors ${
                                    location.pathname === path
                                        ? "text-primary"
                                        : "text-ash-black hover:text-primary"
                                }`}
                                role="menuitem"
                                aria-current={location.pathname === path ? "page" : undefined}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
};

export default NavBar;
