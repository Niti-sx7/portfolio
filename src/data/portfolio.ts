// Portfolio data structure
export interface PortfolioItem {
  id: number;
  title: string;
  category: 'reels' | 'short-form' | 'typography' | 'promotional' | 'motion-graphics';
  thumbnail: string;
  videoUrl: string;
  description: string;
}

// Sample portfolio data - replace with actual videos
export const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: 'Cinematic Edit #1',
    category: 'short-form',
    thumbnail: 'https://via.placeholder.com/400x600?text=Video+1',
    videoUrl: '/videos/WhatsApp Video 2026-05-26 at 9.42.34 PM.mp4',
    description: 'Professional short-form content with dynamic transitions',
  },
  {
    id: 2,
    title: 'Creative Cut #2',
    category: 'short-form',
    thumbnail: 'https://via.placeholder.com/400x600?text=Video+2',
    videoUrl: '/videos/WhatsApp Video 2026-05-26 at 9.42.49 PM.mp4',
    description: 'Fast-paced editing with smooth audio sync',
  },
  {
    id: 3,
    title: 'Visual Story #3',
    category: 'short-form',
    thumbnail: 'https://via.placeholder.com/400x600?text=Video+3',
    videoUrl: '/videos/WhatsApp Video 2026-05-26 at 9.45.23 PM.mp4',
    description: 'Narrative-driven editing with compelling visuals',
  },
  {
    id: 4,
    title: 'Trending Edit #4',
    category: 'short-form',
    thumbnail: 'https://via.placeholder.com/400x600?text=Video+4',
    videoUrl: '/videos/WhatsApp Video 2026-05-26 at 9.45.31 PM.mp4',
    description: 'Engaging content optimized for social platforms',
  },
  {
    id: 5,
    title: 'Professional Production',
    category: 'promotional',
    thumbnail: 'https://via.placeholder.com/400x600?text=Video+5',
    videoUrl: '/videos/WhatsApp Video 2026-05-26 at 9.45.32 PM.mp4',
    description: 'Complete video production with professional quality',
  },
];

// Skills data
export interface Skill {
  name: string;
  icon: string;
  level: number;
}

export const skillsData: Skill[] = [
  { name: 'Adobe Premiere Pro', icon: '', level: 95 },
  { name: 'Adobe After Effects', icon: '', level: 90 },
  { name: 'CapCut PC', icon: '', level: 95 },
  { name: 'Audio Syncing', icon: '', level: 92 },
  { name: 'Typography Editing', icon: '', level: 93 },
  { name: 'Motion Graphics', icon: '', level: 88 },
  { name: 'Short-form Editing', icon: '', level: 94 },
  { name: 'Social Media Optimization', icon: '', level: 91 },
];

// Testimonials data
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
  rating: number;
}

export const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: 'Alex Johnson',
    role: 'Content Creator',
    company: 'Creative Studios',
    text: 'Amazing editor! Turned my raw footage into viral content. Highly recommend for anyone serious about their content.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Marketing Manager',
    company: 'TechStart Inc',
    text: 'Professional, fast, and creative. The video edits exceeded our expectations and helped boost our brand visibility.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    rating: 5,
  },
  {
    id: 3,
    name: 'Michael Brown',
    role: 'Business Owner',
    company: 'Brown Media',
    text: 'Best investment for our business. The quality of edits and turnaround time is unmatched in the industry.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    rating: 5,
  },
];
