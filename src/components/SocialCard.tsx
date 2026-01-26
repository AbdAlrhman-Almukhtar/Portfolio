import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { FaLinkedin, FaGithub, FaEnvelope, FaTimes } from 'react-icons/fa';
import comic1 from '../assets/coffee.jpg';

interface SocialCardProps {
    isOpen: boolean;
    onClose: () => void;
}

const SocialCard = ({ isOpen, onClose }: SocialCardProps) => {
    const overlayRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            gsap.to(overlayRef.current, { opacity: 1, pointerEvents: 'auto', duration: 0.3 });
            gsap.fromTo(cardRef.current,
                { scale: 0.9, opacity: 0, y: 50 },
                { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.2)' }
            );
        } else {
            document.body.style.overflow = 'unset';
            gsap.to(overlayRef.current, { opacity: 0, pointerEvents: 'none', duration: 0.3 });
        }
    }, [isOpen]);

    if (typeof document === 'undefined') return null;

    const socialLinks = [
        {
            name: 'LINKEDIN',
            icon: <FaLinkedin className="text-xl md:text-2xl" />,
            url: 'https://linkedin.com/in/abd-alrhman-almukhtar',
            label: 'Abd Alrhman Almukhtar',
            theme: 'bg-[#0077b5]'
        },
        {
            name: 'GITHUB',
            icon: <FaGithub className="text-xl md:text-2xl" />,
            url: 'https://github.com/AbdAlrhman-Almukhtar',
            label: '@AbdAlrhman-Almukhtar',
            theme: 'bg-spider-dark'
        },
        {
            name: 'E-MAIL',
            icon: <FaEnvelope className="text-xl md:text-2xl" />,
            url: 'mailto:almukhtarabdalrhman@gmail.com',
            label: 'almukhtarabdalrhman@gmail.com',
            theme: 'bg-spider-red'
        }
    ];

    const modalContent = (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-spider-dark/95 backdrop-blur-md opacity-0 pointer-events-none p-4 md:p-8"
            onClick={onClose}
        >
            <div
                ref={cardRef}
                className="relative bg-white border-8 border-spider-dark max-w-2xl w-full overflow-hidden comic-shadow-intense flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bg-spider-dark p-4 md:p-6 flex items-center justify-between border-b-8 border-spider-red">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 md:w-16 md:h-16 bg-white flex items-center justify-center rotate-3 border-2 border-spider-red overflow-hidden">
                            <img src="/spiderman-logo.svg" className="w-full h-full p-2 object-contain" alt="Identity Icon" />
                        </div>
                        <div>
                            <h2 className="font-comic text-white text-2xl md:text-4xl font-black uppercase leading-none italic">PERSONNEL FILE</h2>
                            <p className="font-comic text-spider-red text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold mt-1">STATUS: TOP PRIORITY</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="bg-spider-red text-white w-10 h-10 md:w-12 md:h-12 border-4 border-spider-dark flex items-center justify-center hover:bg-white hover:text-spider-red transition-all comic-shadow-small transform active:scale-95"
                    >
                        <FaTimes className="text-xl md:text-2xl" />
                    </button>
                </div>

                <div className="p-6 md:p-10 flex flex-col gap-8 md:gap-12">
                    <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
                        <div className="shrink-0 relative">
                            <div className="absolute inset-0 bg-spider-red translate-x-3 translate-y-3"></div>
                            <div className="relative w-48 h-56 md:w-56 md:h-64 border-4 border-spider-dark bg-gray-200 overflow-hidden">
                                <img
                                    src={comic1}
                                    className="w-full h-full object-cover grayscale-[20%]"
                                    alt="Hero Avatar"
                                />
                            </div>
                        </div>
                        <div className="w-full space-y-4">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block group"
                                >
                                    <div className="bg-white border-4 border-spider-dark p-3 md:p-4 group-hover:bg-spider-dark/5 group-hover:translate-x-2 transition-all duration-200">
                                        <div className="flex items-center gap-4 md:gap-6">
                                            <div className={`${link.theme} text-white p-3 md:p-4 border-4 border-spider-dark comic-shadow-small transform group-hover:rotate-6 transition-transform`}>
                                                {link.icon}
                                            </div>
                                            <div className="min-w-0 flex-grow">
                                                <p className="font-comic text-spider-red text-[10px] md:text-xs uppercase font-black tracking-widest mb-1">{link.name}</p>
                                                <p className="font-comic text-spider-dark text-lg md:text-xl font-black break-all md:break-words leading-tight uppercase font-bangers tracking-wide">
                                                    {link.label}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-4 w-full">
                        <div className="w-full h-1 bg-spider-dark/5"></div>
                        <div className="flex flex-col items-center">
                            <div className="bg-spider-red text-white px-10 py-3 border-4 border-spider-dark transform -rotate-1 comic-shadow-small mb-4">
                                <p className="font-comic text-xl md:text-2xl font-black italic tracking-tighter uppercase leading-none">
                                    CONTACT MISSION READY
                                </p>
                            </div>
                            <p className="font-comic text-spider-dark/40 text-[10px] md:text-xs uppercase font-bold tracking-[0.4em] text-center">
                                DECRYPTED BY SPIDER-DEV PROTOCOL
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default SocialCard;
