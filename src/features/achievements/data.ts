import type { AchievementItem } from './types';

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'best-paper',
    title: 'Best Paper Award',
    description: '"Smart Blind Belt" research paper at BIT V-Prayukti.',
    iconClass: 'fas fa-trophy',
  },
  {
    id: 'leetcode',
    title: 'LeetCode Rating',
    description: '1500+ contest rating with 300+ algorithmic problems solved.',
    iconClass: 'fas fa-medal',
  },
  {
    id: 'codechef',
    title: 'CodeChef',
    description: '180+ competitive programming problems solved.',
    iconClass: 'fas fa-code',
  },
  {
    id: 'psg-hack-fest',
    title: 'PSG iTech Hack Fest',
    description: 'National-level hackathon participant.',
    iconClass: 'fas fa-laptop-code',
  },
];
