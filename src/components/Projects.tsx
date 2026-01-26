import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aqarakLogo from '../assets/aqarak.png';
import thimarLogo from '../assets/thimar_logo.png';
import iPhone15Logo from '../assets/iphone15.png';
import gdgLogo from '../assets/gdg-website.png';
gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'Aqarak | AI Real Estate',
        description: 'AI real estate platform with valuation models (83% accuracy) and LLM-powered discovery assistant.',
        tags: ['React', 'FastAPI', 'Python', 'Scikit-Learn'],
        color: 'border-spider-red',
        image: aqarakLogo,
        isLogo: false,
        github: 'https://github.com/AbdAlrhman-Almukhtar/Aqarak',
        demo: 'https://aqarak-bzu1.onrender.com'
    },
    {
        title: 'Thimar App',
        description: 'Investment platform for syndicated funding. Recognized at App Olympics (UAE) and Crown Prince Award.',
        tags: ['Flutter', 'Node.js', 'FinTech'],
        color: 'border-spider-blue',
        image: thimarLogo,
        isLogo: true
    },
    {
        title: 'iPhone-15 Website',
        description: 'Sleek, interactive 3D product page with color variants and custom camera angles.',
        tags: ['React', 'Three.js', 'GSAP'],
        color: 'border-spider-dark',
        image: iPhone15Logo,
        isLogo: true,
        github: 'https://github.com/AbdAlrhman-Almukhtar/iPhone-15',
        demo: 'https://main.d3sm58gn3z4jn5.amplifyapp.com'
    },
    {
        title: 'GDG on Campus - ASU Website & Admin Dashboard',
        description: 'Elite landing page and administrative hub for GDG ASU. Built for performance with fluid animations and responsive design.',
        tags: ['React', 'TypeScript', 'Tailwind', 'GSAP'],
        color: 'border-spider-blue',
        image: gdgLogo,
        isLogo: false,
        github: 'https://github.com/AbdAlrhman-Almukhtar/GDG-ASU-Landing-Website'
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
                        <div className="mb-4 inline-block bg-spider-dark text-white font-comic px-6 py-2 text-base uppercase tracking-widest -rotate-1">
                            PROJECT GALLERY
                        </div>
                        <h2 ref={headingRef} className="text-6xl md:text-[10rem] font-comic text-spider-dark leading-[0.9] uppercase tracking-normal">
                            FEATURED <br />
                            <span className="text-spider-red">PROJECTS</span>
                        </h2>
                        <p className="mt-8 text-2xl text-gray-600 font-sans font-semibold max-w-2xl opacity-90 leading-relaxed">
                            A curated selection of my technical work and innovative web solutions.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card group relative`}
                        >
                            <div className="absolute -top-10 -right-10 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100 rotate-12">
                                <div className="bg-spider-blue text-white font-comic p-8 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-xl uppercase tracking-tighter italic">
                                    COMPLETED
                                </div>
                            </div>

                            <div className={`bg-white border-4 border-spider-dark comic-shadow transition-all duration-500 group-hover:-translate-y-4`}>
                                <div className="aspect-video overflow-hidden relative border-b-4 border-spider-dark bg-white">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className={`w-full h-full ${project.isLogo ? 'object-contain p-2' : 'object-cover object-top'} group-hover:scale-105 transition-transform duration-700`}
                                    />
                                    <div className="absolute inset-0 bg-spider-red opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                                    <div className={`absolute bottom-4 left-4 ${index % 2 === 0 ? 'bg-spider-red' : 'bg-spider-blue'} text-white font-comic px-6 py-2 text-xl uppercase italic border-2 border-spider-dark comic-shadow`}>
                                        Project #{index + 1}: Done
                                    </div>
                                </div>
                                <div className="p-10">
                                    <h3 className="text-5xl font-comic mb-6 text-spider-dark group-hover:text-spider-red transition-colors italic uppercase leading-tight tracking-tight">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-600 mb-10 font-sans font-semibold text-xl leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="bg-spider-dark text-white text-[14px] font-black px-4 py-1 uppercase tracking-widest">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {(project.github || project.demo) && (
                                        <div className="flex gap-4">
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 bg-spider-dark text-white font-comic px-8 py-3 uppercase tracking-tighter border-2 border-spider-dark hover:bg-white hover:text-spider-dark transition-all duration-300 comic-shadow text-lg"
                                                >
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                                    </svg>
                                                    GitHub
                                                </a>
                                            )}
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 bg-spider-red text-white font-comic px-8 py-3 uppercase tracking-tighter border-2 border-spider-dark hover:bg-white hover:text-spider-red transition-all duration-300 comic-shadow text-lg"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                    </svg>
                                                    Live Demo
                                                </a>
                                            )}
                                        </div>
                                    )}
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
