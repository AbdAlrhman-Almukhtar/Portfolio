import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import webBg from '../assets/web-bg.png';

const Hero = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const btnRef = useRef(null);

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
    }, []);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
            ref={containerRef}
        >
            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: `url(${webBg})`, backgroundSize: 'cover' }}
            ></div>

            <div className="relative z-10 text-center px-4">
                <h1 ref={titleRef} className="text-5xl md:text-7xl font-comic text-spider-dark mb-4">
                    <span className="text-spider-red">FRIENDLY</span> NEIGHBORHOOD<br />
                    <span className="text-spider-blue">DEVELOPER</span>
                </h1>
                <p ref={subtitleRef} className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-sans font-light">
                    Creating amazing web experiences with great power and great responsibility.
                </p>
                <div ref={btnRef}>
                    <a
                        href="#projects"
                        className="inline-block bg-spider-red text-white font-bold py-4 px-8 rounded-full shadow-lg hover:bg-red-700 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-comic tracking-wider text-xl"
                    >
                        VIEW PROJECTS
                    </a>
                </div>
            </div>
            <div className="absolute top-1/4 left-10 w-20 h-20 bg-spider-blue rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute top-1/3 right-10 w-20 h-20 bg-spider-red rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-spider-red rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </section>
    );
};

export default Hero;
