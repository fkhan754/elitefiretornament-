
import React, { useState, useEffect } from 'react';

const CountdownItem: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="bg-primary/10 p-4 rounded-lg min-w-[80px] text-center border border-primary/20">
        <div className="text-3xl font-bold text-primary font-orbitron">{value}</div>
        <div className="text-xs text-text-muted uppercase mt-1">{label}</div>
    </div>
);

const Countdown: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00'
    });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            let nextSunday = new Date();
            
            // Find the next Sunday
            nextSunday.setDate(now.getDate() + (7 - now.getDay()) % 7);
            nextSunday.setHours(15, 0, 0, 0); // Set to 3 PM

            // If it's Sunday but after 3 PM, target next week's Sunday
            if (now.getDay() === 0 && now.getTime() > nextSunday.getTime()) {
                 nextSunday.setDate(nextSunday.getDate() + 7);
            }

            const diff = nextSunday.getTime() - now.getTime();

            if (diff > 0) {
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);

                setTimeLeft({
                    days: days.toString().padStart(2, '0'),
                    hours: hours.toString().padStart(2, '0'),
                    minutes: minutes.toString().padStart(2, '0'),
                    seconds: seconds.toString().padStart(2, '0')
                });
            } else {
                setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex justify-center gap-4">
            <CountdownItem value={timeLeft.days} label="Days" />
            <CountdownItem value={timeLeft.hours} label="Hours" />
            <CountdownItem value={timeLeft.minutes} label="Minutes" />
            <CountdownItem value={timeLeft.seconds} label="Seconds" />
        </div>
    );
};

export default Countdown;
