import type { ReactNode } from 'react';
import { FaTrophy, FaAward } from 'react-icons/fa';
import acc1 from '../assets/acc1.jpg';
import acc2 from '../assets/acc2.jpg';
import hoc1 from '../assets/hoc1.jpg';
import hoc2 from '../assets/hoc2.jpg';
import jcpc23 from '../assets/jcpc23.jpg';
import jcpc25 from '../assets/jcpc25.jpg';
import acpc25 from '../assets/acpc25.jpg';
import ammancpc25 from '../assets/ammancpc25.jpg';
import jcpc23cert from '../assets/jcpc23.pdf';
import jcpc25cert from '../assets/jcpc25.pdf';
import acpc25cert from '../assets/acpc25.pdf';
import ammancpc25cert from '../assets/ammancpc25.pdf';

export interface Achievement {
    title: string;
    subtitle: string;
    description: string;
    icon: ReactNode;
    image: string;
    certificate?: string;
    color: string;
    stats: string;
}

export const achievements: Achievement[] = [
    {
        title: 'ACPC 2025 Finalist',
        subtitle: 'Africa Arab CPC',
        description: 'Represented Jordan at the regional level, finishing as the 2nd highest-ranked team in the country.',
        icon: <FaAward className="text-3xl" />,
        image: acpc25,
        certificate: acpc25cert,
        color: 'bg-spider-red',
        stats: 'Rank #2'
    },
    {
        title: 'JCPC 2025 - 9th Place',
        subtitle: 'Jordan Collegiate Programming Contest',
        description: 'Secured a top-10 national ranking out of 100+ competing teams across the kingdom.',
        icon: <FaTrophy className="text-3xl" />,
        image: jcpc25,
        certificate: jcpc25cert,
        color: 'bg-spider-blue',
        stats: 'Rank #9'
    },
    {
        title: 'Amman CPC 2025',
        subtitle: 'Amman Regional Contest',
        description: 'Finished in the top 10 at the regional qualifiers to secure a spot in the national finals.',
        icon: <FaAward className="text-3xl" />,
        image: ammancpc25,
        certificate: ammancpc25cert,
        color: 'bg-spider-dark',
        stats: 'Rank #10'
    },
    {
        title: 'JCPC 2023 - 19th Place',
        subtitle: 'Jordan Collegiate Programming Contest',
        description: 'Achieved 19th place in the national programming contest, qualifying for regional representation.',
        icon: <FaTrophy className="text-3xl" />,
        image: jcpc23,
        certificate: jcpc23cert,
        color: 'bg-spider-blue',
        stats: 'Rank #19'
    },
    {
        title: 'HOC 5 Winner',
        subtitle: 'Hour of Code #5',
        description: 'Won 1st place in the fast-paced algorithmic challenge during the official Hour of Code event.',
        icon: <FaTrophy className="text-3xl" />,
        image: hoc2,
        color: 'bg-spider-red',
        stats: '1st Place'
    },
    {
        title: 'ACC 10 Runner-up',
        subtitle: 'ASU Coding Cup #10',
        description: 'Secured 2nd place in the university-wide competitive programming contest.',
        icon: <FaAward className="text-3xl" />,
        image: acc2,
        color: 'bg-spider-blue',
        stats: '2nd Place'
    },
    {
        title: 'HOC 4 Runner-up',
        subtitle: 'Hour of Code #4',
        description: 'Finished as the runner-up in the first official Hour of Code problem-solving competition.',
        icon: <FaAward className="text-3xl" />,
        image: hoc1,
        color: 'bg-spider-dark',
        stats: '2nd Place'
    },
    {
        title: 'ACC 8 Third Place',
        subtitle: 'ASU Coding Cup #8',
        description: 'Placed 3rd in the inaugural ASU Coding Cup, laying the foundation for competitive growth.',
        icon: <FaTrophy className="text-3xl" />,
        image: acc1,
        color: 'bg-spider-red',
        stats: '3rd Place'
    },
];
