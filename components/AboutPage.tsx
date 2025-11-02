
import React from 'react';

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

const FeatureCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex-1 min-w-[220px] bg-primary/5 p-5 rounded-2xl border-l-4 border-primary">
        <i className={`fas ${icon} text-3xl text-primary mb-4`}></i>
        <h3 className="text-xl font-bold mb-2 text-dark">{title}</h3>
        <p className="text-text-muted">{children}</p>
    </div>
);

const AboutPage: React.FC = () => {
    return (
        <div>
            <PageHero title="ABOUT US" subtitle="Learn more about our mission and what makes our tournaments special" />

            <section className="py-24 bg-light">
                <div className="container mx-auto px-5">
                    <div className="flex flex-wrap lg:flex-nowrap gap-10 items-center">
                        <div className="flex-1">
                            <h2 className="text-4xl font-bold mb-4">Welcome to Elite Fire Tournaments</h2>
                            <p className="mb-5 text-lg text-text-muted">We are passionate gamers and eSports enthusiasts dedicated to creating the most exciting and fair competitive environment for Free Fire players. Our platform brings together skilled players from around the region to compete in high-stakes tournaments with real cash prizes.</p>
                            <p className="mb-8 text-lg text-text-muted">Founded in 2022, we've hosted over 200 successful tournaments with thousands of participants. Our mission is to grow the Free Fire competitive scene and provide a professional platform for amateur players to showcase their skills.</p>
                            
                            <div className="flex flex-wrap gap-5">
                                <FeatureCard icon="fa-trophy" title="Premium Prizes">Guaranteed cash prizes for winners and runner-ups in every tournament.</FeatureCard>
                                <FeatureCard icon="fa-shield-alt" title="Fair Play">Strict anti-cheat measures and experienced moderators for fair competition.</FeatureCard>
                                <FeatureCard icon="fa-users" title="Community">Join a growing community of competitive Free Fire players.</FeatureCard>
                            </div>
                        </div>
                        <div className="flex-1 min-w-[300px] lg:min-w-[450px] rounded-2xl overflow-hidden shadow-2xl group">
                            <img src="https://i.postimg.cc/6pQKj3nJ/IMG-20251011-014237.jpg" alt="About Us" className="w-full h-auto block transition-transform duration-500 group-hover:scale-105" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
