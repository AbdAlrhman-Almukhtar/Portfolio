import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { FaSpider } from 'react-icons/fa';

const Navbar = () => {
    const navRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(navRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'bounce.out', delay: 0.5 }
        );
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav ref={navRef} className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <FaSpider className="text-spider-red text-3xl" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-spider-red to-spider-blue font-comic tracking-wider">
                            SPIDER-DEV
                        </span>
                    </div>
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-700 hover:text-spider-red font-semibold transition-colors duration-300 relative group"
                            >
                                {link.name}
                                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-spider-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                            </a>
                        ))}
                    </div>
                    <div className="md:hidden">
                        <button className="text-gray-700 focus:outline-none">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
