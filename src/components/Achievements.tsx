import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaTrophy, FaAward, FaTerminal, FaFileAlt } from 'react-icons/fa';
import Folder from './Folder';
import acc1 from '../assets/acc1.jpg';
import acc2 from '../assets/acc2.jpg';
import hoc1 from '../assets/hoc1.jpg';
import hoc2 from '../assets/hoc2.jpg';
import jcpc23 from '../assets/jcpc23.jpg';
import jcpc25 from '../assets/jcpc25.jpg';
import acpc25 from '../assets/acpc25.jpg';
import ammancpc25 from '../assets/ammancpc25.jpg';
import jcpc23cert from '../assets/jcpc23.pdf';
import jcpc25cert from '../assets/Jcpc25.pdf';
import acpc25cert from '../assets/acpc25.pdf';
import ammancpc25cert from '../assets/ammancpc25.pdf';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
    {
        title: 'ACPC 2025 Finalist',
        subtitle: 'Africa Arab CPC',
        description: 'Represented Jordan at the regional level, finishing as the 2nd highest-ranked team in the country.',
        icon: <FaAward className="text-3xl" />,
        image: acpc25,
        certificate: acpc25cert,
        color: 'bg-spider-red',
        stats: 'Rank #2'
    },
    {
        title: 'JCPC 2025 - 9th Place',
        subtitle: 'Jordan Collegiate Programming Contest',
        description: 'Secured a top-10 national ranking out of 100+ competing teams across the kingdom.',
        icon: <FaTrophy className="text-3xl" />,
        image: jcpc25,
        certificate: jcpc25cert,
        color: 'bg-spider-blue',
        stats: 'Rank #9'
    },
    {
        title: 'Amman CPC 2025',
        subtitle: 'Amman Regional Contest',
        description: 'Finished in the top 10 at the regional qualifiers to secure a spot in the national finals.',
        icon: <FaAward className="text-3xl" />,
        image: ammancpc25,
        certificate: ammancpc25cert,
        color: 'bg-spider-dark',
        stats: 'Rank #10'
    },
    {
        title: 'JCPC 2023 - 19th Place',
        subtitle: 'Jordan Collegiate Programming Contest',
        description: 'Achieved 19th place in the national programming contest, qualifying for regional representation.',
        icon: <FaTrophy className="text-3xl" />,
        image: jcpc23,
        certificate: jcpc23cert,
        color: 'bg-spider-blue',
        stats: 'Rank #19'
    },
    {
        title: 'HOC 5 Winner',
        subtitle: 'Hour of Code #5',
        description: 'Won 1st place in the fast-paced algorithmic challenge during the official Hour of Code event.',
        icon: <FaTrophy className="text-3xl" />,
        image: hoc2,
        color: 'bg-spider-red',
        stats: '1st Place'
    },
    {
        title: 'ACC 10 Runner-up',
        subtitle: 'ASU Coding Cup #10',
        description: 'Secured 2nd place in the university-wide competitive programming contest.',
        icon: <FaAward className="text-3xl" />,
        image: acc2,
        color: 'bg-spider-blue',
        stats: '2nd Place'
    },
    {
        title: 'HOC 4 Runner-up',
        subtitle: 'Hour of Code #4',
        description: 'Finished as the runner-up in the first official Hour of Code problem-solving competition.',
        icon: <FaAward className="text-3xl" />,
        image: hoc1,
        color: 'bg-spider-dark',
        stats: '2nd Place'
    },
    {
        title: 'ACC 8 Third Place',
        subtitle: 'ASU Coding Cup #8',
        description: 'Placed 3rd in the inaugural ASU Coding Cup, laying the foundation for competitive growth.',
        icon: <FaTrophy className="text-3xl" />,
        image: acc1,
        color: 'bg-spider-red',
        stats: '3rd Place'
    },
];

const Achievements = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isOpened, setIsOpened] = useState(false);

    useEffect(() => {
        if (!isOpened) return;

        const el = containerRef.current;
        if (!el) return;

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

                    <div className="bg-spider-red text-white px-8 py-2 border-4 border-spider-dark mb-8 transform -rotate-1 comic-shadow-small font-comic font-black uppercase text-base italic tracking-[0.2em] leading-none">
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
                                        <div className="w-full h-full flex items-center justify-center bg-white"><FaTrophy className="text-5xl text-yellow-500" /></div>,
                                        <div className="w-full h-full flex items-center justify-center"><FaAward className="text-5xl text-spider-blue" /></div>,
                                        <div className="w-full h-full flex items-center justify-center bg-white"><FaTerminal className="text-5xl text-spider-dark" /></div>
                                    ]}
                                />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {achievements.map((item, index) => (
                            <div
                                key={index}
                                className="achievement-card group"
                            >
                                <div className="bg-white border-4 border-spider-dark comic-shadow transition-all duration-300 group-hover:-translate-y-4 overflow-hidden flex flex-col h-full">
                                    <div className="h-64 relative overflow-hidden border-b-4 border-spider-dark bg-gray-200">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-spider-dark/20 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
                                        <div className={`absolute top-0 right-0 ${item.color} text-white font-comic px-6 py-2 border-l-4 border-b-4 border-spider-dark text-xl italic`}>
                                            {item.stats}
                                        </div>
                                        <div className="absolute bottom-4 left-4 flex items-center gap-3">
                                            <div className="bg-white border-2 border-spider-dark p-2 rounded-lg text-spider-dark shadow-sm">
                                                {item.icon}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-8 pb-10 flex-grow flex flex-col">
                                        <h4 className="text-spider-red font-comic text-sm tracking-[0.2em] mb-2 uppercase italic text-base">{item.subtitle}</h4>
                                        <h3 className="text-3xl font-comic text-spider-dark mb-4 leading-none uppercase tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 font-sans font-medium mb-6 leading-relaxed text-base">
                                            {item.description}
                                        </p>

                                        {item.certificate && (
                                            <div className="mt-auto pt-4 border-t border-spider-dark/5">
                                                <div className="flex flex-col">
                                                    <span className="text-[12px] uppercase tracking-widest text-spider-dark/60 font-black mb-1">CERTIFICATE</span>
                                                    <a
                                                        href={item.certificate}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 text-spider-blue font-black hover:text-spider-red transition-colors group/cert w-fit text-base"
                                                    >
                                                        <FaFileAlt className="text-lg group-hover/cert:scale-110 transition-transform" />
                                                        <span className="underline decoration-2 underline-offset-4">Open Document</span>
                                                    </a>
                                                </div>
                                            </div>
                                        )}
                                        <div className="w-12 h-1.5 bg-spider-dark/10 group-hover:bg-spider-red transition-colors duration-300 mt-6"></div>
                                    </div>
                                </div>
                            </div>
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
