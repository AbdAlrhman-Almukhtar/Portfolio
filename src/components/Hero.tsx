import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import webBg from '../assets/web-bg.png';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(titleRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.2 }
        )
            .fromTo(subtitleRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                '-=0.5'
            )
            .fromTo(btnRef.current,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' },
                '-=0.3'
            );
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5);
            const yPos = (clientY / window.innerHeight - 0.5);

            gsap.to('.web-layer-1', {
                x: xPos * 20,
                y: yPos * 20,
                duration: 2,
                ease: 'power2.out'
            });
            gsap.to('.web-layer-2', {
                x: xPos * 50,
                y: yPos * 50,
                duration: 3,
                ease: 'power2.out'
            });
            gsap.to('.comic-stats', {
                x: -xPos * 10,
                y: -yPos * 10,
                rotate: xPos * 2,
                duration: 1.5,
                ease: 'power2.out'
            });
        };
        const btn = btnRef.current;
        if (btn) {
            const handleMagnetic = (e: MouseEvent) => {
                const rect = btn.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const distanceX = e.clientX - centerX;
                const distanceY = e.clientY - centerY;

                gsap.to(btn, {
                    x: distanceX * 0.3,
                    y: distanceY * 0.3,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            };
            const resetMagnetic = () => {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: 'elastic.out(1, 0.3)'
                });
            };

            btn.addEventListener('mousemove', handleMagnetic);
            btn.addEventListener('mouseleave', resetMagnetic);
        }

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-[#fafafa]"
            ref={containerRef}
        >
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#000 2px, transparent 0)',
                    backgroundSize: '24px 24px'
                }}></div>
            <div
                className="web-layer-1 absolute inset-0 opacity-[0.05] pointer-events-none scale-110"
                style={{ backgroundImage: `url(${webBg})`, backgroundSize: 'cover' }}
            ></div>
            <div
                className="web-layer-2 absolute inset-0 opacity-[0.03] pointer-events-none scale-125 rotate-12"
                style={{ backgroundImage: `url(${webBg})`, backgroundSize: 'cover' }}
            ></div>

            <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
                <div className="comic-stats mb-8 inline-block">
                    <div className="relative">
                        <div className="absolute inset-0 bg-spider-red rotate-2 translate-x-1 translate-y-1"></div>
                        <span className="relative block bg-spider-blue text-white font-comic px-6 py-2 border-2 border-spider-dark text-sm uppercase tracking-widest -rotate-2">
                            Mission Dossier #001: THE ORIGIN
                        </span>
                    </div>
                </div>

                <div className="relative mb-8">
                    <h1 ref={titleRef} className="text-7xl md:text-[11rem] font-comic text-spider-dark leading-[0.85] tracking-tighter uppercase relative">
                        <span className="block italic drop-shadow-[8px_8px_0_rgba(226,54,54,0.1)]">ABD ALRHMAN</span>
                        <span className="block text-spider-red stroke-text italic drop-shadow-[8px_8px_0_rgba(0,0,0,1)]">ALMUKHTAR</span>
                    </h1>
                </div>

                <p ref={subtitleRef} className="text-2xl md:text-3xl text-spider-dark/80 mb-12 max-w-3xl mx-auto font-comic italic leading-tight">
                    "With great power comes <span className="text-spider-red underline underline-offset-8 decoration-4">great code.</span>" <br />
                    <span className="text-spider-blue not-italic font-bold">Elite Web-Slinger</span> specializing in high-impact digital architectures.
                </p>

                <div ref={btnRef} className="inline-block group">
                    <a
                        href="#projects"
                        className="relative inline-flex items-center gap-4 bg-spider-red text-white py-6 px-12 border-4 border-spider-dark comic-shadow-red hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-200 font-comic tracking-tighter text-3xl uppercase italic"
                    >
                        LAUNCH MISSION
                        <span className="group-hover:translate-x-2 transition-transform duration-300">➜</span>
                    </a>
                </div>
            </div>

            {/* Decorative comic elements */}
            <div className="absolute top-20 right-10 md:right-40 opacity-20 rotate-12 pointer-events-none select-none">
                <div className="text-6xl md:text-9xl font-comic text-spider-red font-black">POW!</div>
            </div>
            <div className="absolute bottom-40 left-10 md:left-20 opacity-20 -rotate-12 pointer-events-none select-none">
                <div className="text-6xl md:text-9xl font-comic text-spider-blue font-black">THWIP!</div>
            </div>

            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-spider-blue rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-blob"></div>
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-spider-red rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-blob animation-delay-2000"></div>
        </section>
    );
};


export default Hero;
