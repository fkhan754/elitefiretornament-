
import React from 'react';
import type { Page } from '../App';

const Footer: React.FC<{ navigateTo: (page: Page) => void }> = ({ navigateTo }) => {
    return (
        <footer className="bg-dark text-white py-16 px-5">
            <div className="container mx-auto">
                <div className="flex flex-col items-center text-center">
                    <div className="font-orbitron font-black text-2xl mb-5 flex items-center gap-3">
                        <i className="fas fa-fire"></i> ELITE FIRE TOURNAMENTS
                    </div>
                    
                    <div className="flex gap-8 my-8 flex-wrap justify-center">
                        <button onClick={() => navigateTo('home')} className="text-text-muted hover:text-primary transition-colors">Home</button>
                        <button onClick={() => navigateTo('tournaments')} className="text-text-muted hover:text-primary transition-colors">Tournaments</button>
                        <button onClick={() => navigateTo('about')} className="text-text-muted hover:text-primary transition-colors">About</button>
                        <button onClick={() => navigateTo('winners')} className="text-text-muted hover:text-primary transition-colors">Winners</button>
                        <button onClick={() => navigateTo('contact')} className="text-text-muted hover:text-primary transition-colors">Contact</button>
                    </div>
                    
                    <div className="flex gap-5 my-8">
                        <a href="#" className="flex items-center gap-3 px-5 py-3 bg-white/10 rounded-xl text-white transition-all duration-300 border border-white/20 hover:bg-primary hover:-translate-y-1">
                            <i className="fab fa-instagram"></i>
                            <span>Instagram</span>
                        </a>
                        <a href="#" className="flex items-center gap-3 px-5 py-3 bg-white/10 rounded-xl text-white transition-all duration-300 border border-white/20 hover:bg-primary hover:-translate-y-1">
                            <i className="fab fa-telegram"></i>
                            <span>Telegram</span>
                        </a>
                    </div>
                    
                    <p className="max-w-xl my-5 text-text-muted text-sm leading-relaxed">
                        Not affiliated with Garena or Free Fire official. This is a community-run tournament platform for entertainment purposes only.
                    </p>
                    
                    <div className="mt-10 pt-5 border-t border-white/10 w-full text-text-muted text-xs">
                        &copy; {new Date().getFullYear()} Elite Fire Tournaments. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
