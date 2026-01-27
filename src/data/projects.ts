import aqarakLogo from '../assets/aqarak.png';
import thimarLogo from '../assets/thimar_logo.png';
import iPhone15Logo from '../assets/iphone15.png';
import gdgLogo from '../assets/gdg-website.png';

export interface Project {
    title: string;
    description: string;
    tags: string[];
    color: string;
    image: string;
    isLogo: boolean;
    github?: string;
    demo?: string;
}

export const projects: Project[] = [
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
