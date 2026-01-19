import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'Web Slinger App',
        description: 'A React application that helps you track your daily tasks with style.',
        tags: ['React', 'Tailwind', 'GSAP'],
        color: 'border-spider-red'
    },
    {
        title: 'Daily Bugle News',
        description: 'News aggregator built with Next.js and public APIs.',
        tags: ['Next.js', 'API', 'CSS Modules'],
        color: 'border-spider-blue'
    },
    {
        title: 'Stark Tech Dashboard',
        description: 'Data visualization dashboard for monitoring system metrics.',
        tags: ['Vue', 'D3.js', 'Firebase'],
        color: 'border-spider-dark'
    }
];

const Projects = () => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);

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

        gsap.utils.toArray('.project-card', el).forEach((card: any, i) => {
            gsap.fromTo(card,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: i * 0.2,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                    }
                }
            );
        });
    }, []);

    return (
        <section id="projects" className="py-20 bg-white" ref={sectionRef}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 ref={headingRef} className="text-4xl font-comic text-spider-dark mb-4">
                        MY <span className="text-spider-red">MISSIONS</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Check out some of the projects I've been working on to save the web.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`project-card bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border-t-4 ${project.color} group`}
                        >
                            <div className="h-48 bg-gray-100 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-spider-blue opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                                <span className="text-gray-400 font-comic text-5xl opacity-20 group-hover:scale-110 transition-transform duration-500">
                                    IMG
                                </span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-spider-red transition-colors">{project.title}</h3>
                                <p className="text-gray-600 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full font-semibold">
                                            {tag}
                                        </span>
                                    ))}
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
