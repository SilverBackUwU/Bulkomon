'use client';

import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Press_Start_2P } from 'next/font/google';
import confetti from 'canvas-confetti';
import './globals.css';

const pressStart2P = Press_Start_2P({
    weight: '400',
    subsets: ['latin'],
});

export default function BulkomonPage() {
    const [xp, setXp] = useState(0);
    const [level, setLevel] = useState(1);
    const [status, setStatus] = useState<'idle' | 'eating' | 'sick'>('idle');
    const [message, setMessage] = useState('Feed me to grow! 🍗');
    const [inputText, setInputText] = useState('');

    // Audio refs to prevent re-creating them on every render
    // We initialize them in useEffect to ensure they run on the client side
    const playSound = (type: 'eat' | 'levelup') => {
        try {
            const audio = new Audio(type === 'eat' ? '/sounds/eat.mp3' : '/sounds/levelup.mp3');
            audio.volume = 0.5;
            audio.play().catch((e) => console.log('Audio play failed', e));
        } catch (e) {
            console.log('Audio not supported');
        }
    };

    const handleFeed = () => {
        if (!inputText.trim()) return;

        const text = inputText.toLowerCase();
        let xpGain = 0;
        let newStatus: 'idle' | 'eating' | 'sick' = 'idle';
        let newMessage = '';

        // Check for protein-rich foods
        if (
            text.includes('chicken') ||
            text.includes('egg') ||
            text.includes('beef') ||
            text.includes('protein') ||
            text.includes('shake') ||
            text.includes('steak') ||
            text.includes('whey')
        ) {
            xpGain = 25;
            newStatus = 'eating';
            newMessage = 'GAINS SECURED! 💪';
            playSound('eat');
        }
        // Check for junk food
        else if (
            text.includes('pizza') ||
            text.includes('burger') ||
            text.includes('candy') ||
            text.includes('sugar') ||
            text.includes('soda') ||
            text.includes('beer')
        ) {
            xpGain = 5;
            newStatus = 'sick';
            newMessage = 'DIRTY BULK... 🤢';
            playSound('eat'); // Play eat sound even if sick
        }
        // Default case
        else {
            xpGain = 10;
            newStatus = 'eating';
            newMessage = 'Fueling up.';
            playSound('eat');
        }

        const newXp = xp + xpGain;

        // Check for level up
        if (newXp >= 100) {
            setXp(0);
            setLevel((prev) => prev + 1);
            setMessage('EVOLUTION! 🎉');
            setStatus('eating');
            playSound('levelup');
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#4ade80', '#ffffff', '#fbbf24'] // Green, White, Gold
            });
        } else {
            setXp(newXp);
            setMessage(newMessage);
            setStatus(newStatus);
        }

        setInputText('');

        // Reset status after animation
        setTimeout(() => {
            setStatus('idle');
        }, 1000);
    };

    // Determine monster emoji based on level and status
    const getMonsterEmoji = () => {
        if (status === 'sick') return '🤢';
        // Evolution Chain
        if (level === 1) return '🥚';      // Egg
        if (level === 2) return '🐣';      // Hatching
        if (level === 3) return '🦖';      // T-Rex (Base)
        if (level === 4) return '🦍';      // Gorilla (Buff)
        if (level >= 5) return '🐲';       // Dragon (Max)
        return '🥚';
    };

    // Animation variants
    const bounceVariant: Variants = {
        idle: {
            scale: [1, 1.05, 1],
            transition: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" as const }
        },
        eating: {
            scale: [1, 1.3, 1],
            rotate: [0, -10, 10, 0],
            transition: { duration: 0.4 },
        },
        sick: {
            x: [0, -20, 20, -20, 20, 0],
            rotate: [0, -5, 5, -5, 5, 0],
            transition: { duration: 0.5 },
        },
    };

    return (
        <div className={`${pressStart2P.className} relative min-h-screen bg-slate-900 overflow-hidden`}>
            {/* CRT Scanline Effect */}
            <div className="crt-overlay" />

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8 gap-8">

                {/* Title */}
                <h1 className="text-2xl md:text-4xl text-green-400 text-center mb-4 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)] tracking-widest">
                    BULKOMON
                </h1>

                {/* Level Display */}
                <div className="text-white text-sm md:text-base border-2 border-slate-700 p-2 bg-slate-800/50">
                    LVL <span className="text-yellow-400">{level}</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full max-w-md relative">
                    <div className="flex justify-between text-white text-[10px] md:text-xs mb-1">
                        <span>XP</span>
                        <span>{xp}/100</span>
                    </div>
                    <div className="w-full h-8 border-4 border-slate-400 bg-slate-950 p-1">
                        <div
                            className="h-full bg-green-500 transition-all duration-300 shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                            style={{ width: `${xp}%` }}
                        />
                    </div>
                </div>

                {/* Monster */}
                <motion.div
                    className="text-9xl md:text-[10rem] my-4 cursor-pointer filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    variants={bounceVariant}
                    animate={status}
                    initial="idle"
                    onClick={() => handleFeed()} // Easter egg: click to feed empty
                >
                    {getMonsterEmoji()}
                </motion.div>

                {/* Message Box */}
                <div className="text-green-300 text-xs md:text-sm text-center min-h-[3rem] flex items-center justify-center px-4 border-2 border-dashed border-slate-700 bg-slate-900/80 w-full max-w-md">
                    {">"} {message}
                </div>

                {/* Input Section */}
                <div className="w-full max-w-md flex flex-col gap-4">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleFeed()}
                        placeholder="TYPE FOOD HERE..."
                        className="w-full px-4 py-4 border-4 border-slate-400 bg-slate-950 text-white text-xs md:text-sm placeholder-slate-600 focus:outline-none focus:border-green-400 focus:shadow-[0_0_15px_rgba(74,222,128,0.3)] uppercase"
                    />
                    <button
                        onClick={handleFeed}
                        className="w-full px-6 py-4 border-b-8 border-r-8 border-green-800 bg-green-600 text-white text-xs md:text-sm font-bold active:border-0 active:translate-y-2 active:bg-green-500 transition-all"
                    >
                        FEED MONSTER
                    </button>
                </div>

                {/* Footer Hint */}
                <div className="text-slate-600 text-[10px] md:text-xs text-center mt-8 font-sans">
                    DEBUG: Try 'chicken', 'pizza', 'shake'
                </div>
            </div>
        </div>
    );
}