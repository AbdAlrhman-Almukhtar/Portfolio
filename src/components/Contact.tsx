import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
        <section id="contact" className="py-20 bg-spider-light">
            <div className="max-w-4xl mx-auto px-4" ref={containerRef}>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden md:flex">
                    <div className="bg-spider-blue md:w-1/3 p-8 flex flex-col justify-between text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-3xl font-comic mb-4">GET IN TOUCH</h3>
                            <p className="mb-6 opacity-90">Need a web hero? Signal me!</p>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 border-8 border-white opacity-10 rounded-full"></div>
                        <div className="absolute -top-10 -left-10 w-40 h-40 border-8 border-white opacity-10 rounded-full"></div>
                    </div>
                    <div className="md:w-2/3 p-8">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-spider-red focus:ring-spider-red bg-gray-50 h-10 px-3"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-spider-red focus:ring-spider-red bg-gray-50 h-10 px-3"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-spider-red focus:ring-spider-red bg-gray-50 p-3"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>
                            <button
                                type="button"
                                className="w-full bg-spider-red text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-300 shadow-lg"
                            >
                                SEND SIGNAL
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
