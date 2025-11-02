
import React from 'react';
import FlameCanvas from './FlameCanvas';
import Countdown from './Countdown';
import TournamentCard from './TournamentCard';
import type { Page } from '../App';
import type { Tournament } from '../types';

const tournaments: Tournament[] = [
    {
        title: '3-ROUND TOURNAMENT',
        badge: 'POPULAR',
        badgeColor: 'bg-primary',
        image: 'https://i.postimg.cc/QdMD4t1D/Throne-of-Futuristic-Royalty.png',
        entryFee: 50,
        date: 'Every Sunday',
        duration: '~45 minutes',
        winnerPrize: 200,
        runnerUpPrize: 100
    },
    {
        title: '5-ROUND TOURNAMENT',
        badge: 'PREMIUM',
        badgeColor: 'bg-secondary',
        image: 'https://i.postimg.cc/W14VW3g4/IMG-20251015-064148.jpg',
        entryFee: 50,
        date: 'Every Sunday',
        duration: '~90 minutes',
        winnerPrize: 400,
        runnerUpPrize: 200
    }
];

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-center mb-16 text-4xl md:text-5xl text-primary font-bold uppercase relative pb-4">
        {children}
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
    </h2>
);


const HomePage: React.FC<{ navigateTo: (page: Page) => void }> = ({ navigateTo }) => {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-screen min-h-[600px] flex items-center justify-center text-center overflow-hidden pt-16 bg-gradient-to-br from-[#0a0a2a] to-[#000]">
                <FlameCanvas />
                <div className="relative z-10 max-w-4xl p-5">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-5 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse-custom leading-tight" style={{textShadow: '0 0 20px rgba(0, 191, 255, 0.5)'}}>
                        FREE FIRE 1v1 CUSTOM TOURNAMENTS
                    </h1>
                    <p className="text-lg md:text-xl mb-10 text-white/90 max-w-2xl mx-auto" style={{textShadow: '0 0 10px rgba(0, 191, 255, 0.7)'}}>
                        Compete in our premium eSports tournaments with cash prizes. Join our Sunday events and prove your skills against the best players!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                        <button onClick={() => navigateTo('tournaments')} className="btn-primary">Reserve Slot</button>
                        <button onClick={() => navigateTo('about')} className="btn-secondary">Learn More</button>
                    </div>
                </div>
            </section>

            {/* Tournaments Section */}
            <section className="py-24 bg-light-alt" id="tournaments-preview">
                <div className="container mx-auto px-5">
                    <SectionTitle>Sunday Tournaments</SectionTitle>
                    
                    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-2xl mb-16 max-w-4xl mx-auto text-center border border-primary/30 shadow-lg">
                        <h3 className="text-primary text-3xl font-bold mb-4">SUNDAY MATCH REMINDER</h3>
                        <p className="text-text-muted mb-6">All tournaments take place every Sunday. Match details and room IDs will be sent via Instagram & Telegram after reservation.</p>
                        <Countdown />
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-8">
                        {tournaments.map((tournament, index) => (
                             <TournamentCard key={index} tournament={tournament} navigateTo={navigateTo} ctaPage="tournaments" />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
