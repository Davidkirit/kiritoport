import { Logo } from "@once-ui-system/core";

const person = {
  firstName: "Kirito",
  lastName: "Rebirth",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Software Engineer",
  avatar: "/images/KIRITO.png",
  email: "kiritorebirth@gmail.com",
  location: "Nigeria/Lagos",
  languages: ["English", "French", "Yoruba"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      I occasionally write about my development in blockchain, ecommerce, and
      share thoughts on the intersection of decentralization and RWA
      engineering.
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Davidkirit",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/david-babalola-096510258",
  },

  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Connecting people with the aid of code</>,
  featured: {
    display: true,
    title: (
      <>
        Recent project: <strong className="ml-4">Ecommerce</strong>
      </>
    ),
    href: "/work/building-once-ui-a-customizable-design-system", //comimng back to you
  },
  subline: (
    <>
      I'm Kirito, a freelance software engineer , who helps building
      <br /> user desired website/software.
    </>
  ),
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Kirito is a software developer who a builds robust apps with Node.js,
        Web3.js, Solidity, Express.js and other Frontend Libraries. I manage
        postgreSQL and mongoDB database, create scalable APIs and deliver
        high-quality, innovative solutions that meet business needs.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "LitBid",
        timeframe: "January 2025 - May 2025",
        role: "Frontend Developer",
        achievements: [
          <>
            Built a retro-style, responsive UI with NEXT.js and Tailwind CSS,
            including countdown timers, interactive bidding, and staking
            component.
          </>,
          <>
            Spearheaded the development of a solana-based decentralization
            application(dApps), featuring time-based, last-bidder-wins game
            mechanics with real SOL wagering.
          </>,
        ],
        images: [],
      },
      {
        company: "Decentralized Proof of Authenticity App | solo Project",
        timeframe: "Apr 2025 - present",
        role: "software Developer",
        achievements: [
          <>
            Developed a file upload system using React DropZone and implemented
            Arweave-backed file integrity checks via irys.
          </>,
          <>
            Integrated wallet conection and on-chain proof verification for
            users to verify uploaded conten's authenticity.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Federal University of Oye Ekiti",
        description: <>Studied mechatronics engineering.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Javascript/Typescript",
        description: <></>,

        images: [],
      },
      {
        title: "Next.js",
        description: <></>,
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Node.js",
        description: <></>,

        images: [],
      },
      {
        title: "Express.js",
        description: <></>,

        images: [],
      },
      {
        title: "Restful APIs & GraphQL APIs",
        description: <></>,

        images: [],
      },
      {
        title: "Web3.js",
        description: <></>,

        images: [],
      },
      {
        title: "Docker",
        description: <></>,

        images: [],
      },
      {
        title: "Server-side rendering",
        description: <></>,

        images: [],
      },
      {
        title: "Tailwind CSS/ SCSS",
        description: <></>,

        images: [],
      },
    ],
  },
};

const work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

export { person, social, newsletter, home, about, work };
