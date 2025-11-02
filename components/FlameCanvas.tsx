
import React, { useRef, useEffect } from 'react';

const FlameCanvas: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const colors = {
            electricBlue: '#00BFFF',
            cyan: '#00FFFF',
            neonViolet: '#2D9CFF'
        };

        type Particle = {
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            color: string;
            opacity: number;
            flicker: number;
        };

        const particles: Particle[] = [];
        const particleCount = 150;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 2,
                speedY: (Math.random() - 0.5) * 2 - 1,
                color: Math.random() > 0.7 ? colors.cyan : Math.random() > 0.5 ? colors.electricBlue : colors.neonViolet,
                opacity: Math.random() * 0.7 + 0.3,
                flicker: Math.random() * 0.1
            });
        }

        const animate = () => {
            ctx.fillStyle = 'rgba(10, 10, 42, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => {
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                particle.opacity += (Math.random() - 0.5) * particle.flicker;
                particle.opacity = Math.max(0.2, Math.min(1, particle.opacity));

                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;

                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                
                const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size * 3);
                gradient.addColorStop(0, particle.color);
                gradient.addColorStop(1, 'rgba(45, 156, 255, 0)');
                
                ctx.fillStyle = gradient;
                ctx.globalAlpha = particle.opacity;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size / 2, 0, Math.PI * 2);
                ctx.fillStyle = colors.cyan;
                ctx.globalAlpha = particle.opacity * 0.8;
                ctx.fill();
            });

            ctx.globalAlpha = 1;

            if (Math.random() > 0.9) {
                for (let i = 0; i < 3; i++) {
                    const x = Math.random() * canvas.width;
                    const y = Math.random() * canvas.height;
                    const size = Math.random() * 2 + 1;
                    
                    ctx.beginPath();
                    ctx.arc(x, y, size, 0, Math.PI * 2);
                    ctx.fillStyle = colors.cyan;
                    ctx.fill();
                    
                    ctx.beginPath();
                    ctx.arc(x, y, size * 4, 0, Math.PI * 2);
                    const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 4);
                    gradient.addColorStop(0, 'rgba(0, 255, 255, 0.5)');
                    gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
                    ctx.fillStyle = gradient;
                    ctx.fill();
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0"></canvas>;
};

export default FlameCanvas;
