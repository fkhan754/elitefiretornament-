
import type { Page } from './App';

export interface NavProps {
    currentPage: Page;
    navigateTo: (page: Page) => void;
}

export interface Tournament {
    title: string;
    badge: string;
    badgeColor: string;
    image: string;
    entryFee: number;
    date: string;
    duration: string;
    mode?: string;
    winnerPrize: number;
    runnerUpPrize: number;
}

export interface Winner {
    tournamentTitle: string;
    date: string;
    image: string;
    winnerName: string;
    winnerId: string;
    runnerUpName: string;
    runnerUpId: string;
    prize: number;
}
