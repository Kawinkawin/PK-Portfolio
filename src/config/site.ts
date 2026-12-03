import { env } from './env';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroStat {
  id: string;
  target: number;
  suffix?: string;
  label: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  iconClass: string;
}

export const TRACKED_SECTION_IDS: string[] = [
  'home',
  'about',
  'internships',
  'education',
  'projects',
  'skills',
  'certifications',
  'achievements',
  'contact',
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'internships', label: 'Experience', href: '#internships' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_LINKS: NavItem[] = [
  { id: 'home', label: 'Top', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'internships', label: 'Experience', href: '#internships' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_STATS: HeroStat[] = [
  { id: 'leetcode', target: 300, suffix: '+', label: 'LeetCode Problems' },
  { id: 'codechef', target: 180, suffix: '+', label: 'CodeChef Solutions' },
  { id: 'certifications', target: 9, label: 'Verified Credentials' },
];

export const CONTACT_DETAILS = {
  email: env.contactEmail,
  phoneDisplay: '+91 99949 68155',
  phoneHref: 'tel:+919994968155',
  resumeUrl: env.resumeUrl,
  location: 'Coimbatore, Tamil Nadu, India',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Kawinkawin',
    href: 'https://github.com/Kawinkawin',
    iconClass: 'fab fa-github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/kawinprabhakaran',
    href: 'https://www.linkedin.com/in/kawinprabhakaran/',
    iconClass: 'fab fa-linkedin-in',
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: 'discord.com/users/1577279392571199539',
    href: 'https://discord.com/users/1577279392571199539',
    iconClass: 'fab fa-discord',
  },
];
