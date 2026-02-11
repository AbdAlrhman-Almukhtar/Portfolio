import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
    {
        title: "Web-Slinging (Frontend)",
        skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "HTML5/CSS3", "Redux", "Framer Motion", "GSAP"],
        color: "border-spider-red",
        shadow: "comic-shadow-red"
    },
    {
        title: "Gadgets (Backend & Tools)",
        skills: ["Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "Git", "Docker"],
        color: "border-spider-blue",
        shadow: "comic-shadow-blue"
    },
    {
        title: "Spider-Sense (Soft Skills)",
        skills: ["Problem Solving", "Team Leadership", "Communication", "System Design"],
        color: "border-spider-dark",
        shadow: "comic-shadow"
    }
];

const Skills = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        gsap.utils.toArray('.skill-card').forEach((card: any, index) => {
            gsap.fromTo(card,
                { y: 50, opacity: 0, rotate: index % 2 === 0 ? -2 : 2 },
                {
                    y: 0,
                    opacity: 1,
                    rotate: 0,
                    duration: 0.8,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                    }
                }
            );
        });
    }, []);

    return (
        <section id="skills" className="py-24 bg-spider-light relative overflow-hidden">
            <div className="absolute top-10 right-10 w-64 h-64 bg-spider-red/5 rounded-full blur-[80px] animate-pulse-slow"></div>
            <div className="absolute bottom-10 left-10 w-64 h-64 bg-spider-blue/5 rounded-full blur-[80px] animate-pulse-slow animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={sectionRef}>
                <div className="text-center mb-20">
                    <div className="inline-block bg-spider-dark text-white font-comic px-6 py-2 text-base uppercase tracking-widest mb-4 transform -rotate-1">
                        SUPER POWERS
                    </div>
                    <h2 className="text-6xl md:text-8xl font-comic text-spider-dark leading-none uppercase tracking-normal">
                        MY <span className="text-spider-red italic">ABILITIES</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <div
                            key={idx}
                            className={`skill-card bg-white border-4 ${category.color} p-8 ${category.shadow} flex flex-col h-full transform transition-transform hover:-translate-y-2 duration-300`}
                        >
                            <h3 className="font-comic text-2xl font-black text-spider-dark mb-6 uppercase tracking-wide border-b-4 border-spider-light pb-2">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        className="bg-spider-light text-spider-dark border-2 border-spider-dark px-3 py-1 font-comic font-bold text-sm uppercase tracking-wide hover:bg-spider-dark hover:text-white transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
