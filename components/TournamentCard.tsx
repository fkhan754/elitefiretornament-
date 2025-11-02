
import React from 'react';
import type { Tournament } from '../types';
import type { Page } from '../App';

interface TournamentCardProps {
    tournament: Tournament;
    navigateTo: (page: Page) => void;
    ctaPage: Page;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, navigateTo, ctaPage }) => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden w-full max-w-sm shadow-xl border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group">
            <div className="h-52 overflow-hidden relative">
                <img src={tournament.image} alt={tournament.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className={`absolute top-4 right-4 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md ${tournament.badgeColor}`}>
                    {tournament.badge}
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-dark">{tournament.title}</h3>
                <div className="mb-5 space-y-2 text-text-muted">
                    <p className="flex justify-between items-center py-2 border-b"><span>Entry Fee:</span> <span className="font-semibold text-primary">₹{tournament.entryFee}</span></p>
                    <p className="flex justify-between items-center py-2 border-b"><span>Date:</span> <span className="font-semibold text-primary">{tournament.date}</span></p>
                    <p className="flex justify-between items-center py-2 border-b"><span>Duration:</span> <span className="font-semibold text-primary">{tournament.duration}</span></p>
                    {tournament.mode && <p className="flex justify-between items-center py-2 border-b"><span>Mode:</span> <span className="font-semibold text-primary">{tournament.mode}</span></p>}
                </div>
                <div className="bg-primary/10 p-4 rounded-lg my-5 border-l-4 border-primary space-y-2">
                    <p className="flex justify-between font-semibold"><span>Winner Prize:</span> <span className="text-accent text-lg">₹{tournament.winnerPrize}</span></p>
                    <p className="flex justify-between font-semibold"><span>Runner-up Prize:</span> <span className="text-accent text-lg">₹{tournament.runnerUpPrize}</span></p>
                </div>
                <button onClick={() => navigateTo(ctaPage)} className="btn-primary w-full">Reserve Slot</button>
            </div>
        </div>
    );
};

export default TournamentCard;

