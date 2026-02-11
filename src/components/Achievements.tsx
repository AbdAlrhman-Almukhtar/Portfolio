import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaTrophy, FaAward, FaTerminal } from 'react-icons/fa';
import Folder from './Folder';
import { achievements } from '../data/achievements';
import AchievementCard from './AchievementCard';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isOpened, setIsOpened] = useState(false);

    useEffect(() => {
        if (!isOpened) 
            return;
        const el = containerRef.current;
        if (!el) 
            return;
        gsap.fromTo('.achievement-card',
            {
                scale: 0.9,
                opacity: 0,
                y: 30
            },
            {
                scale: 1,
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power2.out',
            }
        );
    }, [isOpened]);
    return (
        <section id="achievements" className="py-32 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 0)', backgroundSize: '20px 20px' }}></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-spider-red shadow-[0_-4px_0_0_#000]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" ref={containerRef}>
                <div className="flex flex-col items-center text-center mb-24 relative">
                    <div className="absolute -top-12 md:-left-4 bg-[#FFEB3B] border-2 border-spider-dark px-4 py-1 comic-shadow-small rotate-[-2deg] hidden md:block">
                        <span className="font-comic text-spider-dark text-xs font-black uppercase tracking-widest italic">Editor's Choice!</span>
                    </div>
                    <div className="bg-spider-red text-white px-8 py-2 border-4 border-spider-dark mb-8 transform -rotate-1 
                    comic-shadow-small font-comic font-black uppercase text-base italic tracking-[0.2em] leading-none">
                        THE VICTORY LOG
                    </div>

                    <h2 className="text-7xl md:text-[9rem] font-comic text-spider-dark leading-none uppercase tracking-normal">
                        KEY <span className="text-spider-red italic">ACHIEVEMENTS</span>
                    </h2>

                    <p className="text-gray-600 max-w-2xl font-sans font-bold italic text-2xl mt-8 opacity-80 leading-relaxed">
                        "Unlocking milestones and climbing national leaderboards in competitive programming."
                    </p>
                </div>
                {!isOpened ? (
                    <div className="flex flex-col items-center justify-center py-20 min-h-[450px]">
                        <div className="relative group cursor-pointer flex flex-col items-center" onClick={() => setIsOpened(true)}>
                            <div className="absolute inset-0 bg-spider-red/5 blur-3xl rounded-full scale-150 group-hover:bg-spider-red/10 transition-colors"></div>
                            <div className="relative z-10 hover:scale-105 transition-transform duration-500">
                                <Folder
                                    color="#E23636"
                                    size={3}
                                    onToggle={(isOpen) => isOpen && setTimeout(() => setIsOpened(true), 400)}
                                    items={[
                                        <div className="w-full h-full flex items-center justify-center bg-white">
                                            <FaTrophy className="text-5xl text-yellow-500" />
                                            </div>,
                                        <div className="w-full h-full flex items-center justify-center">
                                            <FaAward className="text-5xl text-spider-blue" />
                                            </div>,
                                        <div className="w-full h-full flex items-center justify-center bg-white">
                                            <FaTerminal className="text-5xl text-spider-dark" />
                                            </div>
                                    ]}
                                />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {achievements.map((item, index) => (
                            <AchievementCard key={index} achievement={item} />
                        ))}
                    </div>
                )}
            </div>
            <div className="absolute top-1/2 -left-8 font-comic text-spider-red italic font-black text-6xl opacity-[0.05] -rotate-90 pointer-events-none select-none">
                BING!
            </div>
        </section>
    );
};

export default Achievements;
