import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import comic1 from '../assets/comic1.jpg';
import comic2 from '../assets/comic2.jpg';
import comic3 from '../assets/comic3.jpg';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const panel1Ref = useRef<HTMLDivElement>(null);
    const panel2Ref = useRef<HTMLDivElement>(null);
    const panel3Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(panel1Ref.current,
            { x: -50, opacity: 0, rotateY: -10 },
            { x: 0, opacity: 1, rotateY: 0, duration: 1, delay: 0.5 }
        )
            .fromTo(panel2Ref.current,
                { y: 50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.8 },
                '-=0.7'
            )
            .fromTo(panel3Ref.current,
                { x: 50, opacity: 0, rotateY: 10 },
                { x: 0, opacity: 1, rotateY: 0, duration: 1 },
                '-=0.7'
            );

        const panels = [panel1Ref.current, panel2Ref.current, panel3Ref.current];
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

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            window.scrollTo({
                top: (element as HTMLElement).offsetTop - 100,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-40 pb-20 bg-[#fafafa]"
            ref={containerRef}
        >
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#000 1.5px, transparent 0)',
                    backgroundSize: '24px 24px'
                }}></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
                <div className="flex flex-col items-center mb-16 space-y-4">
                    <div className="bg-spider-red px-6 py-2 border-4 border-spider-dark transform rotate-[-1deg] comic-shadow-small">
                        <span className="font-comic text-white text-sm uppercase tracking-[0.2em] font-black italic">
                            Origin Story: Archive #001
                        </span>
                    </div>

                    <h1 className="text-6xl md:text-[11rem] font-comic text-spider-dark text-center leading-[0.9] uppercase tracking-tighter">
                        <span className="block drop-shadow-[5px_5px_0px_#E23636]">ABD ALRHMAN</span>
                        <span className="block text-spider-red stroke-text-thick drop-shadow-[7px_7px_0px_#000]">ALMUKHTAR</span>
                    </h1>

                    <p className="font-comic text-spider-dark/60 text-lg uppercase tracking-widest italic animate-pulse">
                        Scroll to uncover the developer's journey
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
                        <div ref={panel1Ref} className="comic-panel group">
                        <div className="relative h-[480px] lg:h-[580px] bg-white border-8 border-spider-dark comic-shadow-intense overflow-hidden">
                            <img
                                src={comic1}
                                alt="Abd Alrhman 1"
                                className="w-full h-full object-cover contrast-110 saturate-110 group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute top-4 left-4 bg-spider-dark text-white w-12 h-12 flex items-center justify-center font-comic text-2xl font-black border-4 border-white z-20">
                                01
                            </div>
                        </div>
                    </div>
                    <div ref={panel2Ref} className="comic-panel group">
                        <div className="relative h-[480px] lg:h-[580px] bg-white border-8 border-spider-dark comic-shadow-intense overflow-hidden">
                            <img
                                src={comic2}
                                alt="Abd Alrhman 2"
                                className="w-full h-full object-cover contrast-110 saturate-110 group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute top-4 left-4 bg-spider-dark text-white w-12 h-12 flex items-center justify-center font-comic text-2xl font-black border-4 border-white z-20">
                                02
                            </div>
                        </div>
                    </div>
                    <div ref={panel3Ref} className="comic-panel group">
                        <div className="relative h-[480px] lg:h-[580px] bg-white border-8 border-spider-dark comic-shadow-intense overflow-hidden">
                            <img
                                src={comic3}
                                alt="Abd Alrhman 3"
                                className="w-full h-full object-cover contrast-110 saturate-110 group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute top-4 left-4 bg-spider-dark text-white w-12 h-12 flex items-center justify-center font-comic text-2xl font-black border-4 border-white z-20">
                                03
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center gap-8 px-4">
                    <a
                        href="#projects"
                        className="group/btn relative inline-flex items-center gap-4 bg-spider-red text-white py-6 px-16 border-4 border-spider-dark comic-shadow-small hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 font-comic text-3xl font-black italic uppercase tracking-tighter"
                    >
                        ENTER HQ
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </a>
                    <div className="flex justify-center mt-4">
                        <div className="relative group cursor-pointer" onClick={() => scrollToSection('#projects')}>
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
