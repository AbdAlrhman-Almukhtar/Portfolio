import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import comic1 from '../assets/comic1.jpg';
import comic2 from '../assets/comic2.jpg';
import comic3 from '../assets/comic3.jpg';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const panelRef1 = useRef<HTMLDivElement>(null);
    const panelRef2 = useRef<HTMLDivElement>(null);
    const panelRef3 = useRef<HTMLDivElement>(null);
    const [flipped, setFlipped] = useState([false, false, false]);

    const funFacts = [
        {
            id: 0,
            image: comic1,
            number: '01',
            text: "I drink a lot of coffee while coding!",
            ref: panelRef1
        },
        {
            id: 1,
            image: comic2,
            number: '02',
            text: "I was studying Dentistry before I realized my true calling was Computer Science.",
            ref: panelRef2
        },
        {
            id: 2,
            image: comic3,
            number: '03',
            text: "When I'm not debugging, I'm building. I love building LEGO sets.",
            ref: panelRef3
        }
    ];

    const toggleFlip = (index: number) => {
        const newFlipped = [...flipped];
        newFlipped[index] = !newFlipped[index];
        setFlipped(newFlipped);
    };

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(panelRef1.current,
            { x: -50, opacity: 0, rotateY: -10 },
            { x: 0, opacity: 1, rotateY: 0, duration: 1, delay: 0.5 }
        )
            .fromTo(panelRef2.current,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.8 },
                '-=0.7'
            )
            .fromTo(panelRef3.current,
                { x: 50, opacity: 0, rotateY: 10 },
                { x: 0, opacity: 1, rotateY: 0, duration: 1 },
                '-=0.7'
            );

        const panels = [panelRef1.current, panelRef2.current, panelRef3.current];
        panels.forEach((panel) => {
            if (!panel) return;
            const handleMouseMove = (e: MouseEvent) => {
                const rect = panel.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;

                gsap.to(panel, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    duration: 0.6,
                    ease: 'power2.out',
                    transformPerspective: 1200
                });
            };
            const handleMouseLeave = () => {
                gsap.to(panel, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                });
            };

            panel.addEventListener('mousemove', handleMouseMove);
            panel.addEventListener('mouseleave', handleMouseLeave);
        });
    }, []);

    return (
        <section
            id="home"
            className="relative bg-[#fafafa] overflow-hidden"
            ref={containerRef}
        >
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#000 1.5px, transparent 0)',
                    backgroundSize: '24px 24px'
                }}></div>

            <div className="h-screen flex flex-col items-center justify-center relative px-6 z-10 w-full">
                <div className="flex flex-col items-center space-y-4">
                    <div className="bg-spider-red px-8 py-3 border-4 border-spider-dark transform rotate-[-1deg] comic-shadow-small space-x-4">
                        <span className="font-comic text-white text-base uppercase tracking-widest font-black italic">
                            YOUR FRIENDLY NEIGHBORHOOD SPIDER-DEV
                        </span>
                    </div>

                    <h1 className="text-7xl md:text-[11rem] font-comic text-spider-dark text-center leading-[1.05] uppercase tracking-normal mt-4 overflow-visible px-10">
                        <span className="block drop-shadow-[5px_5px_0px_#E23636] pr-4">ABD ALRHMAN</span>
                        <span className="block text-spider-red stroke-text-thick drop-shadow-[7px_7px_0px_#000] pr-4">ALMUKHTAR</span>
                    </h1>
                </div>
                <div className="absolute bottom-12 flex flex-col items-center">
                    <p className="font-comic text-spider-dark text-2xl md:text-3xl uppercase tracking-[0.2em] font-black italic animate-bounce">
                        SCROLL TO EXPLORE
                    </p>
                </div>
            </div>
            <div id="about" className="max-w-7xl mx-auto px-6 pt-10 pb-32 relative z-10 w-full">
                <div className="flex flex-col items-center text-center mb-20">
                    <div className="bg-spider-red text-white px-8 py-2 border-4 border-spider-dark mb-6 transform -rotate-1 comic-shadow-small font-comic font-black uppercase text-base italic tracking-[0.2em] leading-none">
                        QUICK FACTS
                    </div>
                    <h2 className="text-6xl md:text-8xl font-comic text-spider-dark leading-none uppercase tracking-normal">
                        BEYOND THE <span className="text-spider-red italic">MASK</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl font-sans font-bold italic text-xl mt-6 opacity-80 leading-relaxed">
                        "Flip the cards to discover some fun facts and stories from my journey."
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
                    {funFacts.map((fact, index) => (
                        <div
                            key={fact.id}
                            ref={fact.ref}
                            className="comic-panel group cursor-pointer perspective-1000"
                            onClick={() => toggleFlip(index)}
                        >
                            <div className={`relative h-[480px] lg:h-[580px] w-full transition-transform duration-700 preserve-3d ${flipped[index] ? 'rotate-y-180' : ''}`}>
                                <div className="absolute inset-0 backface-hidden bg-white border-8 border-spider-dark comic-shadow-intense overflow-hidden translate-z-1">
                                    <img
                                        src={fact.image}
                                        alt={`Abd Alrhman ${fact.number}`}
                                        className="w-full h-full object-cover contrast-110 saturate-110 group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <div className="absolute top-4 left-4 bg-spider-dark text-white w-12 h-12 flex items-center justify-center font-comic text-2xl font-black border-4 border-white z-20">
                                        {fact.number}
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 border-2 border-spider-dark font-comic text-xs font-black uppercase italic">
                                        CLICK TO REVEAL
                                    </div>
                                </div>
                                <div className="absolute inset-0 rotate-y-180 backface-hidden bg-white border-8 border-spider-dark comic-shadow-intense flex flex-col items-center justify-center p-8 text-center">
                                    <div className="bg-spider-red text-white w-16 h-16 rounded-full flex items-center justify-center font-comic text-3xl font-black border-4 border-spider-dark mb-6">
                                        !
                                    </div>
                                    <p className="font-comic text-spider-dark text-2xl md:text-3xl font-black uppercase italic leading-tight mb-4">
                                        FUN FACT
                                    </p>
                                    <p className="font-sans text-gray-600 text-lg md:text-xl font-bold leading-relaxed">
                                        "{fact.text}"
                                    </p>
                                    <div className="mt-8 bg-spider-dark text-white px-6 py-2 border-4 border-white font-comic text-sm uppercase italic tracking-widest transition-colors hover:bg-spider-red">
                                        FLIP BACK
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col items-center gap-8 px-4">
                    <div className="flex justify-center mt-4">
                        <div className="relative group cursor-pointer">
                            <div className="absolute inset-0 bg-spider-dark rotate-1 group-hover:rotate-0 transition-transform"></div>
                            <div className="relative bg-white text-spider-dark px-10 py-4 border-4 border-spider-dark font-comic text-lg font-black uppercase tracking-widest italic flex items-center gap-4">
                                Continues in Mission Gallery
                                <span className="animate-bounce text-2xl">↓</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute top-1/2 left-0 w-80 h-80 bg-spider-blue/10 rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-spider-red/10 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
        </section>
    );
};

export default Hero;
