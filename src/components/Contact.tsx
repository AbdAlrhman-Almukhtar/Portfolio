import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './Loader';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                }
            }
        );
    }, []);

    return (
        <section id="contact" className="py-24 bg-spider-light relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            <div className="max-w-6xl mx-auto px-4 relative z-10" ref={containerRef}>
                <div className="flex flex-col lg:flex-row items-stretch border-4 border-spider-dark bg-white comic-shadow transform lg:-rotate-1">
                    <div className="lg:w-2/5 bg-spider-dark text-white p-12 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
                            style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '12px 12px' }}></div>

                        <div className="relative z-10">
                            <div className="bg-spider-red text-white inline-block px-3 py-1 font-comic text-xs uppercase tracking-[0.2em] mb-8">
                                Extra! Extra!
                            </div>
                            <h3 className="text-6xl md:text-7xl font-comic mb-8 leading-none italic uppercase tracking-tighter">
                                THE <span className="text-spider-red">SIGNAL</span> IS UP!
                            </h3>
                            <p className="text-xl font-medium italic opacity-80 leading-relaxed mb-8">
                                "In a world of complex bugs, one developer stands ready to swing into action."
                            </p>
                        </div>
                        <div className="absolute top-0 right-4 opacity-30 scale-50 -translate-y-[20%]">
                            <Loader />
                        </div>

                        <div className="relative z-10 space-y-6 pt-12 border-t border-white/20">
                            <div className="flex items-center gap-4 group cursor-pointer">
                                <div className="p-3 bg-white/10 rounded-full group-hover:bg-spider-red transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-50">Secure Channel</p>
                                    <p className="font-sans font-bold text-lg">almukhtarabdalrhman@gmail.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-10 -left-10 text-[12rem] font-comic opacity-[0.05] select-none pointer-events-none -rotate-12">
                            NEWS
                        </div>
                    </div>
                    <div className="lg:w-3/5 p-12 md:p-16">
                        <div className="mb-12">
                            <h4 className="text-3xl font-comic text-spider-dark mb-2 uppercase tracking-tighter italic">Mission Debriefing</h4>
                            <div className="w-20 h-2 bg-spider-red"></div>
                        </div>

                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-spider-dark/40">Codename / Identity</label>
                                    <input
                                        type="text"
                                        className="w-full border-b-4 border-spider-dark p-4 focus:border-spider-red outline-none transition-colors font-sans font-bold text-lg bg-transparent"
                                        placeholder="Peter Parker"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-spider-dark/40">Return Frequency</label>
                                    <input
                                        type="email"
                                        className="w-full border-b-4 border-spider-dark p-4 focus:border-spider-red outline-none transition-colors font-sans font-bold text-lg bg-transparent"
                                        placeholder="hero@dailybugle.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-spider-dark/40">The Incident Report</label>
                                <textarea
                                    rows={4}
                                    className="w-full border-b-4 border-spider-dark p-4 focus:border-spider-red outline-none transition-colors font-sans font-bold text-lg bg-transparent resize-none"
                                    placeholder="The Green Goblin has deployed a recursive bug in our production environment..."
                                ></textarea>
                            </div>
                            <button
                                className="group relative w-full bg-spider-red py-6 text-white font-comic text-2xl uppercase tracking-[0.2em] comic-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95 overflow-hidden"
                            >
                                <span className="relative z-10 italic">Launch Pulse Signal</span>
                                <div className="absolute inset-0 bg-spider-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="absolute top-20 right-20 w-32 h-32 border-8 border-spider-red/10 rounded-full animate-float"></div>
            <div className="absolute bottom-20 left-10 w-20 h-20 border-4 border-spider-blue/10 rotate-45 animate-float delay-1000"></div>
        </section>
    );
};

export default Contact;
