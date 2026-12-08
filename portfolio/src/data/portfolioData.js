import charisFoundationImage from '../assets/images/Charis Foundation.png';
import reactImage from '../assets/images/React.jpg';
import mondoImage from '../assets/images/mondo.jpg';
import image2379 from '../assets/images/5942964797898952379_121.jpg';
import image2380 from '../assets/images/5942964797898952380_120.jpg';
import image2381 from '../assets/images/5942964797898952381_120.jpg';
import image2382 from '../assets/images/5942964797898952382_120.jpg';
import image2383 from '../assets/images/5942964797898952383_120.jpg';
import image2384 from '../assets/images/5942964797898952384_120.jpg';
import image2385 from '../assets/images/5942964797898952385_120.jpg';
import MySQL from '../assets/images/MySQL.jpg';

export const STATS = [
  { value: '3+', label: 'Years Experience' },
  { value: '15+', label: 'Projects Done' },
  { value: '10+', label: 'Global Clients' },
];

export const PROJECTS = [
  {
    _id: '1',
    title: 'Charis Foundation',
    description: 'Web platform built for community programs and outreach.',
    tags: ['React', 'NextJS'],
    image: charisFoundationImage,
    liveUrl: '',
    repoUrl: '',
  },
];

export const EXPERIENCES = [
  {
    _id: '1',
    period: 'Jan 2023 — Present',
    role: 'Lead Full Stack Developer',
    description:
      'Spearheading the development of scalable web architectures. Focused on optimizing performance and implementing robust backend systems using Node.js and AWS.',
    highlights: [
      'Architected microservices that handled 1M+ monthly requests.',
      'Mentored a team of 5 junior developers in React best practices.',
    ],
  },
  {
    _id: '2',
    period: 'June 2020 — Dec 2022',
    role: 'Software Engineer',
    description:
      'Developed cross-platform mobile applications and responsive web interfaces. Leveraged Flutter and Vue.js to deliver seamless user experiences.',
    highlights: [
      'Reduced application load time by 40% through code splitting.',
      'Integrated third-party APIs for real-time data synchronization.',
    ],
  },
  {
    _id: '3',
    period: 'Mar 2018 — May 2020',
    role: 'Junior Developer',
    description:
      'Collaborated with senior engineers to build internal tools and automate deployment pipelines using Docker and CI/CD workflows.',
    highlights: [],
  },
];

export const SKILLS = [
  { name: 'React', image: reactImage },
  { name: 'Vue.js', image: image2380 },
  { name: 'Flutter', image: image2381 },
  { name: 'Node.js', image: image2379 },
  { name: 'Laravel', image: image2384 },
  { name: 'MySQL', image: MySQL },
  { name: 'Postgres', image: image2385 },
  { name: 'MongoDB', image: mondoImage },
  { name: 'AWS Cloud', image: image2382 },
  { name: 'Docker', image: image2383 },
];