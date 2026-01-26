import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        role: 'Full Stack Web Developer (Intern → Part-Time)',
        company: 'Amanah Global',
        period: 'Jun 2025 - Dec 2025',
        description: 'Led end-to-end delivery of an Admin Panel. Built reusable React + TypeScript components and responsive layouts. Implemented FastAPI + SQLAlchemy backend services with JWT authentication.',
        tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Tailwind'],
        color: 'border-spider-red'
    },
    {
        role: 'Development Team Lead',
        company: 'GDG (ASU)',
        period: '2024 - Present',
        description: 'Previously a Core Team Member, now leading the development team. Responsible for technical strategy, mentoring members, and delivering community-focused web tools.',
        tech: ['Leadership', 'System Design', 'Community Building'],
        color: 'border-spider-blue'
    },
    {
        role: 'Co-Lead',
        company: 'ASU Coding Club',
        period: '2024 - Present',
        description: 'Co-leading the universities most active coding community. Organizing competitive programming sessions and tech bootcamps for 200+ students.',
        tech: ['Problem Solving', 'Mentoring', 'Event Org'],
        color: 'border-spider-dark'
    }
];

const Experience = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        gsap.utils.toArray('.exp-item').forEach((item: any, i) => {
            gsap.fromTo(item,
                { x: i % 2 === 0 ? -100 : 100, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                    }
                }
            );
        });
    }, []);

    return (
        <section id="experience" className="py-24 bg-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none select-none">
                <div className="text-[30rem] font-comic font-black rotate-12 -translate-x-20 translate-y-20">
                    JOURNEY
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
                <div className="text-center mb-20">
                    <div className="inline-block bg-spider-blue text-white font-comic px-6 py-2 text-base uppercase tracking-widest mb-4 rotate-1">
                        CAREER JOURNEY
                    </div>
                    <h2 className="text-6xl md:text-9xl font-comic text-spider-dark leading-none uppercase tracking-normal">
                        WORK <span className="text-spider-red italic">EXPERIENCE</span>
                    </h2>
                </div>
                <div className="relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-spider-dark/10 -translate-x-1/2 hidden md:block"></div>

                    <div className="space-y-16">
                        {experiences.map((exp, index) => (
                            <div
                                key={index}
                                className={`exp-item relative flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-0`}
                            >
                                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-4 border-spider-red rounded-full z-20 hidden md:block shadow-lg shadow-spider-red/20"></div>
                                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:text-left'}`}>
                                    <div className="bg-white border-4 border-spider-dark p-10 comic-shadow hover:translate-y-[-8px] transition-all duration-300 group">
                                        <span className="text-spider-red font-comic text-2xl tracking-widest block mb-2 italic">
                                            {exp.period}
                                        </span>
                                        <h3 className="text-4xl font-comic text-spider-dark mb-2 uppercase tracking-tight group-hover:text-spider-blue transition-colors">
                                            {exp.role}
                                        </h3>
                                        <p className="text-spider-blue font-comic font-bold text-2xl mb-6 uppercase">
                                            @ {exp.company}
                                        </p>
                                        <p className="text-gray-600 font-sans font-semibold text-xl mb-8 leading-relaxed">
                                            {exp.description}
                                        </p>
                                        <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                                            {exp.tech.map(t => (
                                                <span key={t} className="bg-spider-dark text-white text-[14px] font-black px-4 py-1 uppercase italic tracking-wider">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full md:w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
