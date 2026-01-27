import { FaFileAlt } from 'react-icons/fa';
import type { Achievement } from '../data/achievements';

interface AchievementCardProps {
    achievement: Achievement;
}

const AchievementCard = ({ achievement }: AchievementCardProps) => {
    return (
        <div className="achievement-card group">
            <div className="bg-white border-4 border-spider-dark comic-shadow transition-all duration-300 group-hover:-translate-y-4 overflow-hidden flex flex-col h-full">
                <div className="h-64 relative overflow-hidden border-b-4 border-spider-dark bg-gray-200">
                    <img
                        src={achievement.image}
                        alt={achievement.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-spider-dark/20 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
                    <div className={`absolute top-0 right-0 ${achievement.color} text-white font-comic px-6 py-2 border-l-4 border-b-4 border-spider-dark text-xl italic`}>
                        {achievement.stats}
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                        <div className="bg-white border-2 border-spider-dark p-2 rounded-lg text-spider-dark shadow-sm">
                            {achievement.icon}
                        </div>
                    </div>
                </div>

                <div className="p-8 pb-10 flex-grow flex flex-col">
                    <h4 className="text-spider-red font-comic text-sm tracking-[0.2em] mb-2 uppercase italic text-base">{achievement.subtitle}</h4>
                    <h3 className="text-3xl font-comic text-spider-dark mb-4 leading-none uppercase tracking-tight">
                        {achievement.title}
                    </h3>
                    <p className="text-gray-600 font-sans font-medium mb-6 leading-relaxed text-base">
                        {achievement.description}
                    </p>

                    {achievement.certificate && (
                        <div className="mt-auto pt-4 border-t border-spider-dark/5">
                            <div className="flex flex-col">
                                <span className="text-[12px] uppercase tracking-widest text-spider-dark/60 font-black mb-1">CERTIFICATE</span>
                                <a
                                    href={achievement.certificate}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-spider-blue font-black hover:text-spider-red transition-colors group/cert w-fit text-base"
                                >
                                    <FaFileAlt className="text-lg group-hover/cert:scale-110 transition-transform" />
                                    <span className="underline decoration-2 underline-offset-4">Open Document</span>
                                </a>
                            </div>
                        </div>
                    )}
                    <div className="w-12 h-1.5 bg-spider-dark/10 group-hover:bg-spider-red transition-colors duration-300 mt-6"></div>
                </div>
            </div>
        </div>
    );
};

export default AchievementCard;
