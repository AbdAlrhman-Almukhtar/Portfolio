import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { FaSpider } from 'react-icons/fa';

const Navbar = () => {
    const navRef = useRef<HTMLDivElement>(null);
    const pillRef = useRef<HTMLDivElement>(null);
    const megaMenuRef = useRef<HTMLDivElement>(null);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    const navLinks = [
        {
            name: 'Missions',
            href: '#projects',
            hasDropdown: true,
            dropdown: [
                { category: 'AI & Real Estate', items: ['Aqarak Platform', 'Valuation Model', 'LLM Assistant'] },
                { category: 'Systems & Web', items: ['Thimar App', 'GDG ASU Website', 'Security JWT'] }
            ]
        },
        { name: 'History', href: '#experience' },
        { name: 'Reports', href: '#achievements' },
        { name: 'HQ', href: '#contact' },
    ];

    useEffect(() => {
        gsap.fromTo(navRef.current,
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.5 }
        );
    }, []);

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
        const { offsetLeft, offsetWidth } = e.currentTarget;
        setHoveredLink(link);
        gsap.to(pillRef.current, {
            left: offsetLeft,
            width: offsetWidth,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out'
        });

        if (link === 'Missions') {
            gsap.fromTo(megaMenuRef.current,
                { opacity: 0, scale: 0.95, y: -10, display: 'none' },
                { opacity: 1, scale: 1, y: 0, display: 'block', duration: 0.4, ease: 'expo.out' }
            );
        } else {
            closeMegaMenu();
        }
    };

    const handleMouseLeaveNav = () => {
        setHoveredLink(null);
        gsap.to(pillRef.current, { opacity: 0, duration: 0.3 });
        closeMegaMenu();
    };

    const closeMegaMenu = () => {
        gsap.to(megaMenuRef.current, {
            opacity: 0,
            scale: 0.95,
            y: -10,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                if (megaMenuRef.current) megaMenuRef.current.style.display = 'none';
            }
        });
    };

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
            className="fixed w-full top-6 z-[100] px-6 pointer-events-none"
            onMouseLeave={handleMouseLeaveNav}
        >
            <div className="max-w-6xl mx-auto flex items-center justify-between bg-white/[0.9] backdrop-blur-2xl border border-black/10 h-20 rounded-full px-6 shadow-[0_12px_40px_rgba(0,0,0,0.12)] pointer-events-auto relative">
                <div className="flex items-center gap-3 pl-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <div className="w-12 h-12 bg-spider-dark rounded-2xl flex items-center justify-center group-hover:bg-spider-red transition-all duration-500 transform group-hover:rotate-[360deg] shadow-lg group-hover:shadow-spider-red/40">
                        <FaSpider className="text-white text-2xl" />
                    </div>
                    <div className="flex flex-col -gap-1">
                        <span className="font-comic font-black text-spider-dark tracking-tighter text-3xl leading-none">
                            A<span className="text-spider-red">B</span>D
                        </span>
                        <span className="text-[10px] font-black tracking-[0.3em] text-spider-dark/40 uppercase">Dev-Slinger</span>
                    </div>
                </div>

                <div className="flex items-center gap-2 relative">
                    <div
                        ref={pillRef}
                        className="absolute h-12 bg-spider-red/10 rounded-full -z-10 opacity-0 pointer-events-none border border-spider-red/20"
                    ></div>

                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onMouseEnter={(e) => handleMouseEnter(e, link.name)}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(link.href);
                            }}
                            className={`px-6 py-3 text-[16px] font-black uppercase tracking-widest transition-colors duration-300 ${hoveredLink === link.name ? 'text-spider-red' : 'text-spider-dark/70'}`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4 pr-1">
                    <a
                        href="/resume.pdf"
                        download
                        className="hidden lg:flex items-center gap-2 bg-white border-2 border-spider-dark text-spider-dark px-6 py-3 rounded-xl text-[14px] font-black uppercase tracking-tighter hover:bg-spider-dark hover:text-white transition-all duration-300 comic-shadow h-12"
                    >
                        Dossier
                    </a>
                    <button
                        onClick={() => scrollToSection('#contact')}
                        className="bg-spider-red text-white px-8 py-3 rounded-xl text-[14px] font-black uppercase tracking-widest border-2 border-spider-dark hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300 comic-shadow-red h-12"
                    >
                        SIGNAL ME
                    </button>
                </div>
                <div
                    ref={megaMenuRef}
                    className="absolute top-[calc(100%+12px)] left-0 w-full hidden"
                >
                    <div className="bg-white border border-black/5 rounded-[2.5rem] p-10 shadow-2xl overflow-hidden relative">
                        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
                            <svg width="100%" height="100%">
                                <pattern id="silk" width="80" height="80" patternUnits="userSpaceOnUse">
                                    <circle cx="40" cy="40" r="1.5" fill="black" />
                                    <path d="M40 0 L40 80 M0 40 L80 40" stroke="black" strokeWidth="0.5" />
                                </pattern>
                                <rect width="100%" height="100%" fill="url(#silk)" />
                            </svg>
                        </div>
                        <div className="grid grid-cols-2 gap-12 relative z-10">
                            {navLinks[0].dropdown?.map((group, i) => (
                                <div key={i}>
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-spider-red mb-6 border-b border-black/5 pb-2 inline-block">
                                        {group.category}
                                    </h4>
                                    <div className="space-y-4">
                                        {group.items.map((item, j) => (
                                            <div key={j} className="group/item flex items-center gap-3 cursor-pointer">
                                                <div className="w-1.5 h-1.5 rounded-full bg-spider-dark/10 group-hover/item:bg-spider-red group-hover/item:scale-150 transition-all"></div>
                                                <span className="text-lg font-bold text-spider-dark/80 group-hover/item:text-spider-dark transition-colors tracking-tight">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
