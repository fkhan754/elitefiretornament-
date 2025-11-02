
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import TournamentsPage from './components/TournamentsPage';
import AboutPage from './components/AboutPage';
import WinnersPage from './components/WinnersPage';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export type Page = 'home' | 'tournaments' | 'about' | 'winners' | 'contact';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');

    const navigateTo = (page: Page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };
    
    useEffect(() => {
        // This effect ensures that when the page reloads, it stays on the home page.
        // A more advanced router would handle this differently.
        setCurrentPage('home');
    }, []);

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage navigateTo={navigateTo} />;
            case 'tournaments':
                return <TournamentsPage navigateTo={navigateTo} />;
            case 'about':
                return <AboutPage />;
            case 'winners':
                return <WinnersPage />;
            case 'contact':
                return <ContactPage />;
            default:
                return <HomePage navigateTo={navigateTo} />;
        }
    };

    return (
        <div className="font-poppins bg-light text-text-main leading-relaxed">
            <Header currentPage={currentPage} navigateTo={navigateTo} />
            <main>
                {renderPage()}
            </main>
            <Footer navigateTo={navigateTo} />
            <Chatbot />
        </div>
    );
};

export default App;
