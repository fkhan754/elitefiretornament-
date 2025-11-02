
import React, { useState } from 'react';
import type { NavProps } from '../types';
import type { Page } from '../App';

const NavLink: React.FC<{ page: Page; currentPage: Page; navigateTo: (page: Page) => void; children: React.ReactNode; }> = ({ page, currentPage, navigateTo, children }) => {
    const isActive = currentPage === page;
    return (
        <button
            onClick={() => navigateTo(page)}
            className={`font-medium relative py-2 transition-all duration-300 ease-in-out ${isActive ? 'text-primary' : 'text-text-main hover:text-primary'}`}
        >
            {children}
            <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ease-in-out ${isActive ? 'w-full' : 'w-0'} group-hover:w-full`}></span>
        </button>
    );
};

const Header: React.FC<NavProps> = ({ currentPage, navigateTo }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    const handleNavigate = (page: Page) => {
        navigateTo(page);
        setIsMobileMenuOpen(false);
    }

    const navLinks: { page: Page; label: string }[] = [
        { page: 'home', label: 'Home' },
        { page: 'tournaments', label: 'Tournaments' },
        { page: 'about', label: 'About' },
        { page: 'winners', label: 'Winners' },
        { page: 'contact', label: 'Contact' },
    ];

    return (
        <header className="bg-light/80 backdrop-blur-md py-4 fixed top-0 left-0 w-full z-50 border-b border-gray-200/80 shadow-md">
            <div className="container mx-auto px-5">
                <nav className="flex justify-between items-center">
                    <div className="flex items-center gap-3 font-orbitron font-black text-primary cursor-pointer text-lg sm:text-2xl" onClick={() => navigateTo('home')}>
                        <i className="fas fa-fire text-accent"></i>
                        <span>ELITE FIRE TOURNAMENTS</span>
                    </div>
                    <div className="hidden md:flex gap-8">
                        {navLinks.map(link => (
                            <NavLink key={link.page} page={link.page} currentPage={currentPage} navigateTo={handleNavigate}>{link.label}</NavLink>
                        ))}
                    </div>
                    <button className="md:hidden bg-none border-none text-text-main text-2xl cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        <i className="fas fa-bars"></i>
                    </button>
                </nav>
            </div>
            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-light shadow-lg border-t border-gray-200/80 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="flex flex-col p-5 gap-4">
                    {navLinks.map(link => (
                        <button key={link.page} onClick={() => handleNavigate(link.page)} className={`w-full text-left p-2 rounded-md font-semibold ${currentPage === link.page ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100'}`}>
                            {link.label}
                        </button>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Header;
