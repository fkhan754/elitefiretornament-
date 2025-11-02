
import React from 'react';
import TournamentCard from './TournamentCard';
import type { Tournament } from '../types';
import type { Page } from '../App';

const tournaments: Tournament[] = [
    {
        title: '3-ROUND TOURNAMENT',
        badge: 'POPULAR',
        badgeColor: 'bg-primary',
        image: 'https://i.postimg.cc/zGfNtBK5/IMG-20251011-014327.jpg',
        entryFee: 50,
        date: 'Every Sunday',
        duration: '~45 minutes',
        mode: '1v1 Duel',
        winnerPrize: 200,
        runnerUpPrize: 100
    },
    {
        title: '5-ROUND TOURNAMENT',
        badge: 'PREMIUM',
        badgeColor: 'bg-secondary',
        image: 'https://i.postimg.cc/CxK0P1ky/IMG-20251011-014302.jpg',
        entryFee: 50,
        date: 'Every Sunday',
        duration: '~90 minutes',
        mode: '1v1 Duel',
        winnerPrize: 400,
        runnerUpPrize: 200
    }
];

const PageHero: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <section className="bg-gradient-to-br from-gray-50 to-gray-200 pt-32 pb-20 text-center">
        <div className="container mx-auto px-5">
            <h1 className="text-5xl md:text-6xl font-black mb-5 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {title}
            </h1>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">{subtitle}</p>
        </div>
    </section>
);


const TournamentsPage: React.FC<{ navigateTo: (page: Page) => void }> = ({ navigateTo }) => {
    return (
        <div>
            <PageHero title="TOURNAMENTS" subtitle="Choose your tournament and reserve your slot for the next battle" />

            <section className="py-24 bg-light">
                <div className="container mx-auto px-5">
                    <div className="flex flex-wrap justify-center gap-8">
                        {tournaments.map((tournament, index) => (
                            <TournamentCard key={index} tournament={tournament} navigateTo={navigateTo} ctaPage="contact"/>
                        ))}
                    </div>

                    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-2xl mt-20 max-w-4xl mx-auto text-center border border-primary/30 shadow-lg">
                        <h3 className="text-primary text-3xl font-bold mb-4">TOURNAMENT RULES</h3>
                        <div className="text-left space-y-2 text-text-muted max-w-lg mx-auto">
                           <p>• All matches follow standard Free Fire battle rules</p>
                           <p>• No cheating or use of third-party software</p>
                           <p>• Players must join the match within 5 minutes of start time</p>
                           <p>• Prize distribution within 24 hours of tournament completion</p>
                           <p>• Decisions by tournament organizers are final</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TournamentsPage;
