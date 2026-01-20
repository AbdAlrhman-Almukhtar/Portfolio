import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import webBg from '../assets/web-bg.png';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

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
            const xPos = (clientX / window.innerWidth - 0.5) * 40;
            const yPos = (clientY / window.innerHeight - 0.5) * 40;

            gsap.to(bgRef.current, {
                x: xPos,
                y: yPos,
                duration: 2,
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
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
            ref={containerRef}
        >
            <div
                ref={bgRef}
                className="absolute inset-0 opacity-10 pointer-events-none scale-110"
                style={{ backgroundImage: `url(${webBg})`, backgroundSize: 'cover' }}
            ></div>
            <div className="relative z-10 text-center px-4">
                <div className="mb-6 inline-block animate-float">
                    <span className="bg-spider-blue text-white font-comic px-4 py-2 rounded-lg comic-shadow-blue text-sm uppercase tracking-widest">
                        Issue #001: The Beginning
                    </span>
                </div>

                <h1 ref={titleRef} className="text-6xl md:text-9xl font-comic text-spider-dark mb-6 leading-none">
                    ABD ALRHMAN <br />
                    <span className="text-spider-red">ALMUKHTAR</span>
                </h1>

                <p ref={subtitleRef} className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto font-sans font-medium italic">
                    "With great power comes great code." – <span className="text-spider-blue font-bold">Full-Stack Web Slinger</span> crafting robust digital experiences.
                </p>

                <div ref={btnRef} className="inline-block">
                    <a
                        href="#projects"
                        className="group relative inline-flex items-center gap-2 bg-spider-red text-white font-bold py-5 px-10 rounded-xl comic-shadow-red hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-200 font-comic tracking-widest text-2xl uppercase"
                    >
                        Launch Mission
                        <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-spider-blue rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-spider-red rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        </section>
    );
};


export default Hero;
