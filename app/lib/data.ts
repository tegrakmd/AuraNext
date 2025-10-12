export interface ProfileData {
  id: number;
  name: string;
  profil: string;
  link: string;
  fallback: string;
  description: string;
}

export interface SocialBadge {
  id: number;
  platform: string;
  followers: string;
  icon: string;
}

export interface FinishItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  Start: number;
  isFinish: boolean;
  Link: string;
}
export interface ProgressItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  Start: string;
  Link: string;
}
export interface StackItem {
  id: number;
  name: string;
  imageIcon: string;
  type: string;
}

// ==================================================

export const ProfileData: ProfileData[] = [
  {
    id: 1,
    name: "Tegra Kmd",
    profil: "/tegrakmd.webp",
    link: "Digitatix Agency.",
    fallback: "TG",
    description: "Entrepreneur & Designer",
  },
];

export const SocialData: SocialBadge[] = [
  {
    id: 1,
    platform: "Instagram",
    followers: "1.5k+",
    icon: "Instagram",
  },
  {
    id: 2,
    platform: "Twitch",
    followers: "2.5k+",
    icon: "TwitchIcon",
  },
  {
    id: 3,
    platform: "Twitter",
    followers: "1.2k+",
    icon: "Twitter",
  },
  {
    id: 4,
    platform: "YouTube",
    followers: "13.2k+",
    icon: "YouTube",
  },
];

// ==================================================

export const StacksData: StackItem[] = [
  {
    id: 1,
    name: "Html",
    imageIcon: "/public/projects/pro1.png",
    type: "language",
  },
  {
    id: 2,
    name: "Css",
    imageIcon: "/public/projects/pro1.png",
    type: "language",
  },
  {
    id: 3,
    name: "Javascript",
    imageIcon: "/public/projects/pro1.png",
    type: "language",
  },
  {
    id: 4,
    name: "React",
    imageIcon: "/public/projects/pro1.png",
    type: "FrameWork",
  },
  {
    id: 5,
    name: "Nextjs",
    imageIcon: "/public/projects/pro1.png",
    type: "FrameWork",
  },
  {
    id: 6,
    name: "TailwindCss",
    imageIcon: "/public/projects/pro1.png",
    type: "FrameWork",
  },
  {
    id: 7,
    name: "Shadcn",
    imageIcon: "/public/projects/pro1.png",
    type: "Librairy",
  },
  {
    id: 8,
    name: "Gsap",
    imageIcon: "/public/projects/pro1.png",
    type: "Librairy",
  },
  {
    id: 9,
    name: "Github",
    imageIcon: "/public/projects/pro1.png",
    type: "Librairy",
  },
  {
    id: 10,
    name: "Figma",
    imageIcon: "/public/projects/pro1.png",
    type: "desktop",
  },
  {
    id: 11,
    name: "Overleaf/Latex",
    imageIcon: "/public/projects/pro1.png",
    type: "desktop",
  },
  {
    id: 12,
    name: "Vscode",
    imageIcon: "/public/projects/pro1.png",
    type: "desktop",
  },
  {
    id: 13,
    name: "Cursor",
    imageIcon: "/public/projects/pro1.png",
    type: "desktop",
  },
];

// ==================================================

export const ProgressData: ProgressItem[] = [
  {
    id: 1,
    title: "Safari vizuri",
    subtitle: "Booking Hotel-Africa",
    image: "/public/projects/pro1.png",
    Start: "Coming Soon",
    Link: "www.instagram.com",
  },
  {
    id: 2,
    title: "Eugene",
    subtitle: "Portfolio",
    image: "/public/projects/pro1.png",
    Start: "Coming Soon",
    Link: "www.instagram.com",
  },
  {
    id: 3,
    title: "Eugene",
    subtitle: "Portfolio",
    image: "/public/projects/pro1.png",
    Start: "Coming Soon",
    Link: "www.instagram.com",
  },
];

// ==================================================

export const FinishData: FinishItem[] = [
  {
    id: 1,
    title: "Eugene",
    subtitle: "Dashfolio",
    image: "/public/projects/pro1.png",
    Start: 150,
    isFinish: true,
    Link: "www.instagram.com",
  },
  {
    id: 2,
    title: "Kevin Kyn",
    subtitle: "Portfolio/Artiste",
    image: "/public/projects/pro1.png",
    Start: 150,
    isFinish: true,
    Link: "www.instagram.com",
  },
  {
    id: 3,
    title: "Wadoria",
    subtitle: "Dashboard",
    image: "/public/projects/pro1.png",
    Start: 150,
    isFinish: true,
    Link: "www.instagram.com",
  },
];
