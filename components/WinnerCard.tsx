
import React from 'react';
import type { Winner } from '../types';

interface WinnerCardProps {
    winner: Winner;
    onImageClick: (imageUrl: string) => void;
}

const WinnerCard: React.FC<WinnerCardProps> = ({ winner, onImageClick }) => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group">
            <div className="p-5 text-center bg-primary/10 border-b-2 border-primary/20">
                <h3 className="text-xl font-bold text-primary">{winner.tournamentTitle}</h3>
                <div className="text-sm text-text-muted">{winner.date}</div>
            </div>
            
            <div className="relative h-52 overflow-hidden group/media">
                <img src={winner.image} alt={`Winner ${winner.winnerName}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover/media:opacity-100 transition-opacity duration-300">
                    <button onClick={() => onImageClick(winner.image)} className="bg-black/70 text-white rounded-full w-12 h-12 flex items-center justify-center transition-transform hover:scale-110 hover:bg-primary">
                        <i className="fas fa-expand"></i>
                    </button>
                </div>
            </div>
            
            <div className="p-6">
                <div className="space-y-3 mb-5">
                    <div className="flex justify-between items-center p-2 rounded-md bg-gray-50">
                        <div>
                            <strong className="block text-sm text-gray-500">Winner</strong>
                            <p className="font-semibold text-dark">{winner.winnerName}</p>
                        </div>
                        <div>
                            <strong className="block text-sm text-gray-500 text-right">Free Fire ID</strong>
                            <p className="font-semibold text-dark text-right">{winner.winnerId}</p>
                        </div>
                    </div>
                     <div className="flex justify-between items-center p-2 rounded-md bg-gray-50">
                        <div>
                            <strong className="block text-sm text-gray-500">Runner-up</strong>
                            <p className="font-semibold text-dark">{winner.runnerUpName}</p>
                        </div>
                        <div>
                            <strong className="block text-sm text-gray-500 text-right">Free Fire ID</strong>
                            <p className="font-semibold text-dark text-right">{winner.runnerUpId}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-primary/10 p-4 rounded-lg text-center border-l-4 border-primary">
                    <p className="font-bold text-accent text-lg">Winner Prize: ₹{winner.prize}</p>
                </div>
            </div>
        </div>
    );
};

export default WinnerCard;
