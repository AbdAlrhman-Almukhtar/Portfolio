import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import SocialCard from './SocialCard';

const Navbar = () => {
    const navRef = useRef<HTMLDivElement>(null);
    const [activeSection, setActiveSection] = useState('home');
    const [isSocialOpen, setIsSocialOpen] = useState(false);

    const navLinks = [
        { name: 'ABOUT', href: '#about' },
        { name: 'SKILLS', href: '#skills' },
        { name: 'ACHIEVEMENTS', href: '#achievements' },
        { name: 'PROJECTS', href: '#projects' },
        { name: 'EXPERIENCE', href: '#experience' },
    ];

    useEffect(() => {
        gsap.fromTo(navRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.5 }
        );

        const handleScroll = () => {
            const sections = ['home', 'about', 'skills', 'projects', 'experience', 'achievements'];
            const scrollPosition = window.scrollY + 250;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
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
        <nav
            ref={navRef}
            className="fixed w-full top-0 z-[100] px-4 sm:px-8 py-6 pointer-events-none"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
                <div
                    className="bg-spider-dark border-4 border-white p-3 rotate-[-1deg] comic-shadow-small cursor-pointer group flex items-center gap-4 transition-transform hover:rotate-0"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <div className="w-16 h-16 bg-spider-red flex items-center justify-center border-2 border-white transform group-hover:scale-110 transition-transform">
                        <img src="/spiderman-logo.svg" className="w-full h-full p-2 object-contain" alt="Logo" />
                    </div>
                    <div className="pr-4">
                        <div className="font-comic text-white text-3xl font-black uppercase tracking-tight leading-none">
                            SPIDER-DEV
                        </div>
                        <div className="font-comic text-spider-red text-xs uppercase tracking-[0.2em] mt-1">
                            EST. 2022
                        </div>
                    </div>
                </div>
                <div className="hidden lg:flex items-center bg-white border-4 border-spider-dark p-1 comic-shadow-small">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href.substring(1);
                        return (
                            <button
                                key={link.name}
                                onClick={() => scrollToSection(link.href)}
                                className={`relative px-6 py-3 font-comic font-black text-lg uppercase tracking-wide transition-all duration-300 ${isActive
                                    ? 'text-spider-red bg-spider-dark/5'
                                    : 'text-spider-dark hover:text-spider-red'
                                    }`}
                            >
                                {link.name}
                            </button>
                        );
                    })}
                </div>
                <div className="flex items-center gap-4">
                    <a
                        href="/Abd-alrhman-Almukhtar.pdf"
                        download
                        className="hidden sm:flex bg-spider-blue text-white px-8 py-3 border-4 border-spider-dark font-comic font-black text-base uppercase tracking-wider hover:bg-white hover:text-spider-blue transition-all duration-300 comic-shadow-small"
                    >
                        RESUME
                    </a>
                    <button
                        onClick={() => setIsSocialOpen(true)}
                        className="bg-spider-red text-white px-8 py-3 border-4 border-spider-dark font-comic font-black text-base uppercase tracking-wider hover:bg-white hover:text-spider-red transition-all duration-300 comic-shadow-small"
                    >
                        GET IN TOUCH
                    </button>
                </div>
            </div>
            <SocialCard isOpen={isSocialOpen} onClose={() => setIsSocialOpen(false)} />
        </nav>
    );
};

export default Navbar;
