
import React, { useState } from 'react';
import MediaModal from './MediaModal';
import WinnerCard from './WinnerCard';
import type { Winner } from '../types';

const winners: Winner[] = [
    {
        tournamentTitle: '3-ROUND TOURNAMENT',
        date: 'October 15, 2023',
        image: 'https://i.postimg.cc/7Y3s2j2D/winner1.jpg',
        winnerName: 'Player_Alpha',
        winnerId: '284730159',
        runnerUpName: 'ShadowHunter',
        runnerUpId: '572819463',
        prize: 200
    },
    {
        tournamentTitle: '5-ROUND TOURNAMENT',
        date: 'October 8, 2023',
        image: 'https://i.postimg.cc/0yVKz2Xg/winner2.jpg',
        winnerName: 'FireStorm',
        winnerId: '739185264',
        runnerUpName: 'NightWolf',
        runnerUpId: '918273645',
        prize: 400
    },
    {
        tournamentTitle: '3-ROUND TOURNAMENT',
        date: 'October 1, 2023',
        image: 'https://i.postimg.cc/ZnC8WXJN/winner3.jpg',
        winnerName: 'GhostReaper',
        winnerId: '462837195',
        runnerUpName: 'VenomStrike',
        runnerUpId: '819374625',
        prize: 200
    }
];

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-center mb-16 text-4xl md:text-5xl text-primary font-bold uppercase relative pb-4">
        {children}
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
    </h2>
);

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


const WinnersPage: React.FC = () => {
    const [modalImage, setModalImage] = useState<string | null>(null);

    const openModal = (imageUrl: string) => {
        setModalImage(imageUrl);
    };

    const closeModal = () => {
        setModalImage(null);
    };

    return (
        <div>
            <PageHero title="PAST WINNERS" subtitle="Celebrating our champions and their achievements" />
            <section className="py-24 bg-light-alt">
                <div className="container mx-auto px-5">
                    <SectionTitle>Recent Tournament Winners</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {winners.map((winner, index) => (
                            <WinnerCard key={index} winner={winner} onImageClick={openModal} />
                        ))}
                    </div>
                </div>
            </section>
            {modalImage && <MediaModal imageUrl={modalImage} onClose={closeModal} />}
        </div>
    );
};

export default WinnersPage;
