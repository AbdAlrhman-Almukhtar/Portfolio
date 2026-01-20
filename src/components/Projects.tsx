import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'Aqarak | AI Real Estate',
        description: 'AI real estate platform with valuation models (83% accuracy) and LLM-powered discovery assistant.',
        tags: ['React', 'FastAPI', 'Python', 'Scikit-Learn'],
        color: 'border-spider-red',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop'
    },
    {
        title: 'Thimar App',
        description: 'Investment platform for syndicated funding. Recognized at App Olympics (UAE) and Crown Prince Award.',
        tags: ['Flutter', 'Node.js', 'FinTech'],
        color: 'border-spider-blue',
        image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'iPhone-15 Website',
        description: 'Sleek, interactive 3D product page with color variants and custom camera angles.',
        tags: ['React', 'Three.js', 'GSAP'],
        color: 'border-spider-dark',
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2070&auto=format&fit=crop'
    },
    {
        title: 'PC-2 Mock Judge',
        description: 'Prototype judging system using multithreading for parallel submissions and results reporting.',
        tags: ['Python', 'Multithreading', 'CLI'],
        color: 'border-spider-red',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop'
    }
];

const Projects = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const el = sectionRef.current;

        gsap.fromTo(headingRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: headingRef.current,
                    start: 'top 80%',
                }
            }
        );

        const projectCards = gsap.utils.toArray('.project-card', el as any);
        projectCards.forEach((card: any, i: number) => {
            gsap.fromTo(card,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: i * 0.1,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                    }
                }
            );
            const handleMouseMove = (e: MouseEvent) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 15;
                const rotateY = (centerX - x) / 15;

                gsap.to(card, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    scale: 1.02,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            };

            const handleMouseLeave = () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    scale: 1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            };

            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseleave', handleMouseLeave);
        });
    }, []);

    return (
        <section id="projects" className="py-24 bg-white relative overflow-hidden" ref={sectionRef}>
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row items-end justify-between mb-28 gap-6">
                    <div className="text-left">
                        <div className="mb-4 inline-block bg-spider-dark text-white font-comic px-4 py-1 text-sm uppercase tracking-widest -rotate-1">
                            Mission Dossier
                        </div>
                        <h2 ref={headingRef} className="text-5xl md:text-9xl font-comic text-spider-dark leading-none tracking-tighter">
                            TOP <span className="text-spider-red">SECRET</span><br />
                            MISSIONS
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-20">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card group relative`}
                        >
                            <div className="absolute -top-10 -right-10 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 rotate-12">
                                <div className="bg-spider-blue text-white font-comic p-6 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-lg uppercase tracking-tighter italic">
                                    Approved
                                </div>
                            </div>

                            <div className={`bg-white border-4 border-spider-dark comic-shadow transition-all duration-500 group-hover:-translate-y-4`}>
                                <div className="aspect-video overflow-hidden relative border-b-4 border-spider-dark bg-gray-100">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-spider-red opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                                    <div className={`absolute bottom-6 left-6 ${index % 2 === 0 ? 'bg-spider-red' : 'bg-spider-blue'} text-white font-comic px-6 py-2 text-xl uppercase italic border-2 border-spider-dark comic-shadow`}>
                                        Mission #{index + 1}: Success
                                    </div>
                                </div>
                                <div className="p-10">
                                    <h3 className="text-4xl font-comic mb-6 text-spider-dark group-hover:text-spider-red transition-colors italic uppercase leading-none tracking-tighter">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-600 mb-10 font-sans font-medium text-lg leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="bg-spider-dark text-white text-[12px] font-bold px-4 py-1 uppercase tracking-tighter">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
