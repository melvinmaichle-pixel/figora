import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { navLinks } from "../constants";

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header>
            <nav className="navbar flex items-center justify-between">
                <Link to="/" className="logo">
                    <span className="text-gradient font-bold text-xl sm:text-2xl" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: "'Alika Misely', cursive" }}>Figora</span>
                </Link>
                <div className="flex items-center gap-8 ml-auto">
                    <ul className="desktop-nav hidden lg:flex items-center gap-8">
                        {navLinks.map(({ label, path }) => (
                            <li key={label}>
                                <Link
                                    to={path}
                                    className={location.pathname === path ? "active" : ""}
                                    style={{ fontFamily: "'Alika Misely', cursive" }}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn lg:hidden flex flex-col gap-1.5 p-2"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <span
                        className={`w-6 h-0.5 bg-ash-black transition-transform duration-300 ${
                            isMenuOpen ? "rotate-45 translate-y-2" : ""
                        }`}
                    />
                    <span
                        className={`w-6 h-0.5 bg-ash-black transition-opacity duration-300 ${
                            isMenuOpen ? "opacity-0" : ""
                        }`}
                    />
                    <span
                        className={`w-6 h-0.5 bg-ash-black transition-transform duration-300 ${
                            isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                        }`}
                    />
                </button>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`mobile-menu lg:hidden fixed inset-0 top-[7vh] bg-white/95 backdrop-blur-lg z-40 transition-all duration-500 ${
                    isMenuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                }`}
            >
                <ul className="flex flex-col items-center justify-center h-full gap-4 sm:gap-5 md:gap-6 py-6">
                    {navLinks.map(({ label, path }) => (
                        <li key={label}>
                            <Link
                                to={path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-base sm:text-lg md:text-xl lg:text-2xl font-semibold transition-colors ${
                                    location.pathname === path
                                        ? "text-primary"
                                        : "text-ash-black hover:text-primary"
                                }`}
                                style={{ fontFamily: "'Alika Misely', cursive" }}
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
