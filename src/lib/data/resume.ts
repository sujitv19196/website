import { CodeIcon, Github, Globe, HomeIcon, Forward, NotebookIcon, Paperclip, Youtube, FileText, Download } from 'lucide-svelte';
// Navbar Icons
import GithubSvg from '$lib/imgs/github.svg';
import GithubDarkSvg from '$lib/imgs/github-dark.svg';

import GmailSvg from '$lib/imgs/gmail.svg';
import GmailDarkSvg from '$lib/imgs/gmail-dark.svg';

import LinkedinSvg from '$lib/imgs/linkedin.svg';
import LinkedinDarkSvg from '$lib/imgs/linkedin-dark.svg';

import XSvg from '$lib/imgs/x.svg';
import XDarkSvg from '$lib/imgs/x-dark.svg';

import SujitHeadshot from '$lib/imgs/sujit-headshot.png';
import InstalilyLogo from '$lib/imgs/instalily.jpeg';
import HanoverParkLogo from '$lib/imgs/hanover-park.svg';
import ClassTranscribeLogo from '$lib/imgs/ctlogo.ico';
import PandoraLogo from '$lib/imgs/pandora.png';
import UOFILOGO from '$lib/imgs/uofilogo.png';
import StrideFig from '$lib/imgs/stridefig2.png';
import CaptionBeeDemo from '$lib/imgs/cbdemo.png';
import CTDEMO from '$lib/imgs/ctdemo2.svg';
import CBSDemo from '$lib/imgs/cbs.svg';
import UWB from '$lib/imgs/UWB.png';
import MagnifyMyMusic from '$lib/imgs/magnify-my-music.png';
import Sujstack from '$lib/imgs/sujstack.png';
import DstilleryLogo from '$lib/imgs/dstillery.png';
import SubtitleMirror from '$lib/imgs/subtitle-mirror.jpg';
import ReadAloud from '$lib/imgs/read-aloud.png';

// Your resume data
export const DATA = {
    name: 'Sujit Varadhan',
    initials: 'SV',
    url: 'https://github.com/sujitv19196',
    img: SujitHeadshot,
    location: 'New York, NY',
    locationLink: 'https://www.google.com/maps/place/new+york+ny',
    description:
        'Full-Stack Software Engineer with a passion for web accessibility, assistive technologies, and P2P distributed systems',
    summary:
        "Experience building AI pipelines and full-stack E2E features at Hanover Park, agentic AI workflows at Instalily, web accessibility tools at ClassTranscribe, and recommendation systems at Pandora.",
    avatarUrl: 'https://media.licdn.com/dms/image/v2/C5603AQGQSfvU7J4_OQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1653598484052?e=1735171200&v=beta&t=rK4Rpj6N8BzqP4_3kXI8HzxZQ-BUg2UFO95RxXEMRWw',
    skills: [
        'Typescript',
        'React',
        'Python',
        'Java',
        'Go',
        'Swift',
        'Javascript',
        'SQL (PostgreSQL)',
        'Flask',
        'FastAPI',
        'Spring Boot',
        'REST',
        'Svelte',
        'Node.js',
        'Tailwind',
        'AWS',
        'GCP',
        'Docker',
        'CI/CD (GitHub Actions, Jenkins)',
        'Vercel',
        'LLMs / AI Agents',
        'RAG',
    ],
    navbar: [
        { href: '/', icon: HomeIcon, label: 'Home' },
        // { href: '/blog', icon: NotebookIcon, label: 'Blog' },
        // { href: '/Projects', icon: CodeIcon, label: 'Projects' }
    ],
    contact: {
        email: 'sujitvaradhan4@gmail.com',
        social: {
            GitHub: {
                name: 'GitHub',
                url: 'https://github.com/sujitv19196',
                // // icon: Icons.github,
                icon: GithubSvg,
                navbar: true,
                dark_icon: GithubDarkSvg
            },
            LinkedIn: {
                name: 'LinkedIn',
                url: 'https://www.linkedin.com/in/sujit-varadhan/',
                // // icon: Icons.linkedin,
                icon: LinkedinSvg,
                navbar: true,
                dark_icon: LinkedinDarkSvg
            },
            X: {
                name: 'X',
                url: 'https://x.com/sujitv19196',
                icon: XSvg,
                navbar: true,
                dark_icon: XDarkSvg
            },
            // PeerList: {
            //     name: 'PeerList',
            //     url: 'https://peerlist.io/bhide',
            //     // // icon: Icons.x,
            //     icon: PeerListSvg,
            //     navbar: true,
            //     dark_icon: PeerListDarkSvg
            // },
            // Youtube: {
            // 	name: 'Youtube',
            // 	url: 'https://github.com/SikandarJODD',
            // 	// // icon: Icons.youtube,
            // 	icon: Youtube,
            // 	navbar: true
            // },
            email: {
                name: 'Send Email',
                url: 'mailto:sujitvaradhan4@gmail.com',
                // // icon: Icons.email,
                icon: GmailSvg,
                navbar: true,
                dark_icon: GmailDarkSvg
            }
        }
    },
    work: [
        {
            company: 'Dstillery',
            href: 'https://dstillery.com/',
            badges: [],
            location: 'New York, NY',
            title: 'Software Engineer III',
            logoUrl: DstilleryLogo,
            start: 'April 2026',
            end: 'Current',
            description:
                'Predictive AI audience targeting for programmatic advertising.'
        },
        {
            company: 'Hanover Park',
            href: 'https://www.hanoverpark.com/',
            badges: [],
            location: 'New York, NY',
            title: 'Founding Software Engineer',
            logoUrl: HanoverParkLogo,
            start: 'December 2024',
            end: 'April 2026',
            description:
                'Automating fund administration, portfolio management and LP experience for venture capital firms.'
        },
        {
            company: 'Instalily',
            href: 'https://instalily.ai',
            badges: [],
            location: 'New York, NY',
            title: 'Software Engineer',
            logoUrl: InstalilyLogo,
            start: 'May 2024',
            end: 'December 2024',
            description:
                'Building AI Agents and full-stack solutions to automate and optimzie workflows for $1B+ companies.'
        },
        {
            company: 'ClassTranscribe',
            badges: [],
            href: 'https://classtranscribe.illinois.edu/',
            location: 'Urbana, IL',
            title: 'Research Assistant',
            logoUrl: ClassTranscribeLogo,
            start: 'September 2021',
            end: 'May 2024',
            description:
                'Shipped 100+ features to 10,000 users within a production lecture video platform by taking leadership role indeveloping new assistive technologies to improve user experience for persons of all abilities, using React and JS.'
        },
        {
            company: 'UDL and Accessibility Research Group',
            href: 'https://publish.illinois.edu/udl-accessibility-group/',
            location: 'Urbana, IL',
            title: 'Research Assistant',
            logoUrl: UOFILOGO,
            start: 'September 2021',
            end: 'May 2024',
            description:
                'Co-authored seven papers on the impact of Universal Design for Learning (UDL) on student learning outcomes and accessibility in higher education with a goal of improving education for students of all abilities.'
        },
        {
            company: 'Pandora',
            href: 'https://pandora.com',
            badges: [],
            location: 'Oakland, CA',
            title: 'Software Engineer Intern',
            logoUrl: PandoraLogo,
            start: 'June 2022',
            end: 'August 2022',
            description:
                'Shipped 8 new features to 40 million Pandora listeners within main song recommendation backend service, using Java, Spring Boot, JUnit, and Mockito.'
        },
        {
            company: 'Pandora',
            href: 'https://pandora.com',
            badges: [],
            location: 'Oakland, CA',
            title: 'Software Engineer Intern',
            logoUrl: PandoraLogo,
            start: 'June 2021',
            end: 'August 2021',
            description:
                'Enabled debugging of production issues for all dev and QA teams by creating internal website and Java service to display, filter, and search a users song recommendation history across all prod and dev environments using React, JS, and Java/Spring.'
        },
    ],
    education: [
        {
            school: 'University of Illinois Urbana Champaign',
            degree: 'M.S. in Computer Science',
            logoUrl: UOFILOGO,
            start: '2022',
            end: '2023'
        },
        {
            school: 'University of Illinois Urbana Champaign',
            degree: 'B.S. in Computer Science with Honors',
            logoUrl: UOFILOGO,
            start: '2019',
            end: '2022'
        },
        

    ],
    projects: [
        {
            title: 'Magnify My Music',
            href: 'https://magnifymymusic.com',
            dates: 'April 2023 - Present',
            active: true,
            description:
                'An iOS app for musicians with low vision, free on the App Store. Machine-learning models I trained on thousands of scores (RF-DETR object detection, run on the device with Core ML) find every row of music on a page, along with its repeats and jumps. The app then shows the rows one after another in a single line, magnified as large as you need, and when you reach a repeat sign, the passage you repeat comes next. Pages are added with the camera, photos, or PDFs, and turn hands-free with a Bluetooth pedal.',
            technologies: [
                'Machine Learning',
                'Computer Vision',
                'Swift',
                'SwiftUI',
                'UIKit',
                'Core ML',
                'Vision',
                'PencilKit',
                'Python',
                'PyTorch',
                'RF-DETR',
            ],
            links: [
                {
                    type: 'Website',
                    href: 'https://magnifymymusic.com',
                    icon: Globe
                },
                {
                    type: 'App Store',
                    href: 'https://apps.apple.com/app/id6841789148',
                    icon: Download
                },
            ],
            image: MagnifyMyMusic,
        },
        {
            title: 'Subtitle Mirror',
            href: 'https://github.com/sujitv19196/subtitle-mirror-enlarge',
            dates: 'November 2026 - Present',
            active: true,
            description:
                'An accessibility tool that mirrors the subtitles of whatever you are watching to your phone over Wi-Fi, in sync and in large, adjustable type, so the TV or laptop stays the same for everyone else. Desktop app for Mac and Windows, with mpv built in.',
            technologies: [
                'TypeScript',
                'Rust',
                'Tauri',
                'Bun',
                'mpv',
            ],
            links: [
                {
                    type: 'Source',
                    href: 'https://github.com/sujitv19196/subtitle-mirror-enlarge',
                    icon: Github
                },
                {
                    type: 'Download',
                    href: 'https://github.com/sujitv19196/subtitle-mirror-enlarge/releases/latest',
                    icon: Download
                },
            ],
            image: SubtitleMirror,
        },
        {
            title: 'Read Aloud for Claude Code',
            href: 'https://github.com/sujitv19196/claude-code-read-aloud-mod',
            dates: 'November 2026 - Present',
            active: true,
            description:
                'An accessibility mod for Claude Code that adds a screen reader you control. One hotkey reads the last reply, your selection, permission prompts, questions, or any row of the transcript aloud, in your macOS Spoken Content voice. For people who prefer to listen or have low vision.',
            technologies: [
                'TypeScript',
                'Swift',
                'macOS',
            ],
            links: [
                {
                    type: 'Source',
                    href: 'https://github.com/sujitv19196/claude-code-read-aloud-mod',
                    icon: Github
                },
            ],
            image: ReadAloud,
        },
        {
            title: 'sujstack',
            href: 'https://github.com/sujitv19196/sujstack',
            dates: 'September 2026 - Present',
            active: true,
            description:
                'A versioned full-stack template with a provider-agnostic data layer, built on ports and adapters. Storage, logging, metrics, and jobs sit behind typed interfaces from [sujstack-kit](https://github.com/sujitv19196/sujstack-kit), each with a contract test suite, so providers swap without touching call sites. Ships with a background worker and Terraform for Vercel, Neon, and Render.',
            technologies: [
                'TypeScript',
                'Bun',
                'Next.js',
                'React',
                'tRPC',
                'Drizzle',
                'PostgreSQL',
                'Terraform',
            ],
            links: [
                {
                    type: 'Website',
                    href: 'https://sujstack.vercel.app',
                    icon: Globe
                },
                {
                    type: 'Source',
                    href: 'https://github.com/sujitv19196/sujstack',
                    icon: Github
                },
                {
                    type: 'sujstack-kit',
                    href: 'https://github.com/sujitv19196/sujstack-kit',
                    icon: Github
                },
            ],
            image: Sujstack,
        },
        // {
        //     title: 'CaptionBee',
        //     href: '/projects/caption-bee',
        //     dates: 'June 2023 - Present',
        //     active: true,
        //     description: 'Free AI web app that allows users to auto-generate and easily edit subtitles for videos.',
        //     technologies: [
        //         'Python',
        //         'Svelte',
        //         'Typescript',
        //         'HTML',
        //         'CSS',
        //         'SQLite',
        //     ],
        //     links: [
        //         {
        //             type: 'Website Demo',
        //             href: 'https://anandramaka.github.io/CS-465-WebApp/',
        //             icon: Globe
        //         },
        //         {
        //             type: 'Source',
        //             href: 'https://github.com/sujitv19196/caption-bee-ui',
        //             icon: Github
        //         },
        //         // {
        //         //     'type': 'Learn More',
        //         //     'href': '/projects/caption-bee',
        //         //     'icon': Forward
        //         // }
        //     ],
        //     image: CaptionBeeDemo,
        // },
        // {
        //     title: 'Stride',
        //     href: '/projects/stride',
        //     dates: 'Jan 2024 - Feb 2024',
        //     active: true,
        //     description:
        //         'A PoC for an open ride-sharing system that computes optimal matches between riders and drivers w/o a central server, eliminating the need for a middleman taking profit away from drivers.',
        //     technologies: [
        //         'Go',
        //         'P2P',
        //         'Distriuted Systems',
        //         'Python',
        //     ],
        //     links: [
        //         {
        //             type: 'Source',
        //             href: 'https://github.com/sujitv19196/ridehost',
        //             icon: Github
        //         },
        //     ],
        //     image: StrideFig,
        // },
        // {
        //     title: 'Enlarge My Music (WIP)',
        //     href: 'https://llm.report',
        //     dates: 'April 2023 - September 2023',
        //     active: true,
        //     description:
        //         'Concpet for an IOS app that empowers visually imparied musicians to read and enlarge jazz sheet music',
        //     technologies: [
        //         'Swift',
        //         'CoreML',
        //         'Vision',
        //     ],
        //     links: [
        //         {
        //             type: 'Website',
        //             href: 'https://llm.report',
        //             icon: Globe
        //             // icon: <Icons.globe className="size-3" />,
        //         },
        //         {
        //             type: 'Source',
        //             href: 'https://github.com/dillionverma/llm.report',
        //             icon: Github
        //             // icon: <Icons.github className="size-3" />,
        //         }
        //     ],
        //     image: '',
        //     video: 'https://cdn.llm.report/openai-demo.mp4'
        // },
        {
            title: 'ClassTranscribe',
            href: '/projects/classtranscribe',
            dates: 'April 2023 - March 2024',
            technologies: [
                'React',
                'Javascript',
                'Redux',
                'Node.js',
            ],
            active: true,
            description:
                'Launched new features for an accessibility focused lecture video platform used at UIUC, including a new video player, video to textbook conversions using AI, and improved audio descriptions for blind users.',
            links: [
                {
                    type: 'Website',
                    href: 'https://classtranscribe.illinois.edu',
                    icon: Globe
                },
                {
                    type: 'Source',
                    href: 'https://github.com/classtranscribe/FrontEnd',
                    icon: Github
                },
                // {
                //     type: 'Learn More',
                //     href: '/projects/classtranscribe',
                //     icon: Forward
                // }
            ],
            image: CTDEMO,
        },
        // {
        //     title: 'Competitor Social Media Analysis Dashboard (Instalily)',
        //     href: '/projects/social-media-analysis',
        //     dates: 'April 2023 - March 2024',
        //     active: true,
        //     description:
        //         'Launched full-stack AI ad analysis tool used daily by 25+ marketing teams. Managed full project lifecycle from concept to delivery and provided troubleshooting/support.',
        //     technologies: [
        //         'Python',
        //         'Selenium',
        //         'React',
        //         'Javascript',
        //         'TailwindCSS',
        //         'Shadcn',
        //         'FastAPI',
        //         'Docker',
        //         'GCP Cloud Run',
        //         'GCP Firestore',
        //         'GCP App Engine',
        //         'GCP Cloud Functions'
        //     ],
        //     links: [
        //         // {
        //         //     type: 'Learn More',
        //         //     href: '/projects/social-media-analysis',
        //         //     icon: Forward
        //         // }
        //     ],
        //     image: CBSDemo,
        // },
        // {
        //     title: 'Ultra-Wideband Localization System for Real-Time Position Tracking',
        //     href: '/projects/uwb',
        //     technologies: [
        //         'C',
        //         'Ultra-Wideband',
        //         'Python',
        //         'MatPlotLib',
        //     ],
        //     active: true,
        //     dates: 'April 2023 - March 2024',
        //     description:
        //         'Built a UWB sensor array to triangulate the position of an object with 0.5-meter accuracy in real time by utilizing a two-way ranging time of arrival approach.',
        //     links: [
        //         {
        //             type: 'Video',
        //             href: 'https://www.youtube.com/watch?v=Qu59CW5JuwM',
        //             icon: Youtube
        //         },
        //         {
        //             type: 'Source',
        //             href: 'https://github.com/sujitv19196/cs439-uwb-proj',
        //             icon: Github
        //         },
        //         // {
        //         //     type: 'Learn More',
        //         //     href: '/projects/uwb',
        //         //     icon: Forward
        //         // }
        //     ],
        //     image: UWB,
        // }
    ],
    research: [
        {
            title: 'UDL and Accessibility Resarch Group',
            href: 'https://publish.illinois.edu/udl-accessibility-group/',
        },
    ],
    publications: [
        {
            year: '2023',
            title: 'Opportunities and Barriers to UDL-based Course Designs for Inclusive Learning in Undergraduate Engineering and other STEM courses',
            authors: '<strong>Varadhan, S.</strong>, Ding, X., Zhao, D., Agarwal, A., Dalpiaz, D., Vogiatzis, C., Huang, Y., Angrave, L., Liu, H.',
            venue: 'ASEE Conference 2023',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.box.com/s/n36my1cssg9zalckja3ypb8mn85qkr9l',
                    icon: FileText
                }
            ]
        },
        {
            year: '2023',
            title: 'Evaluating the low-stakes assessment performance, student perceived accessibility, belongingness, and self-efficacy in connection to the use of digital notes in engineering and computing courses',
            authors: 'Ding, X., Sun, K., Xiao, Z., <strong>Varadhan, S.</strong>, Li, J., Gersich, N., Agarwal, A., Gopannagari, M., Vogiatzis, C., Dalpiaz, D., Amos, J., Angrave, L., Liu, H.',
            venue: 'ASEE Conference 2023',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.box.com/s/1ni3zgu25ml069ft93svhv13393sa67e',
                    icon: FileText
                }
            ]
        },
        {
            year: '2023',
            title: 'The Inclusive Glossary: An Embedded, Interactive Approach to Accessible and Inclusive Learning',
            authors: 'Jiaxi Li, <strong>Sujit Varadhan</strong>, Aarya Bhatia, Yijun Lin, Colin P. Lualdi, Rob Kooper, Lawrence Angrave',
            venue: 'ASEE Conference 2023',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.box.com/s/9vz0ks755xzs87ou0skml3f0h9jcr09p',
                    icon: FileText
                }
            ]
        },
        {
            year: '2024',
            title: 'Evaluation of LLMs and Other Machine Learning Methods in the Analysis of Qualitative Survey Responses for Accessible Engineering Education Research',
            authors: 'Ding, X., Gopannagari, M., Sun, K., Tao, A., Zhao, D., <strong>Varadhan, S.</strong>, Hardy, B., Dalpiaz, D., Vogiatzis, C., Angrave, L., Liu, H.',
            venue: 'ASEE Conference 2024',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.app.box.com/file/1590021582847?box_action=go_to_item&box_source=legacy-notify_existing_collab_file&s=hwdmt39u935mtppa0qzrgroysjwf5fte',
                    icon: FileText
                }
            ]
        },
        {
            year: '2024',
            title: 'Accessibility Nuggets, Video Vignettes, and Other Instructor Development Approaches to Foster UDL Adoption and Inclusive Engineering Education',
            authors: 'Zhao, D., Gopannagari, M., Ding, X., Tao, A., <strong>Varadhan, S.</strong>, Vogiatzis, C., Dalpiaz, D., Huang, Y., Amos, J., Dignan, R., Hardy, B., Angrave, L., Liu, H.',
            venue: 'ASEE Conference 2024',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.app.box.com/file/1590012395653?s=khk9g83jwzomndaujgev7k5gozluyijg',
                    icon: FileText
                }
            ]
        },
      
       
        {
            year: '2022',
            title: 'A Digital Book-Based Pedagogy to Improve Course Content Accessibility for Students with and without Disabilities in Engineering and other STEM courses (WIP)',
            authors: 'Liu, H., Angrave, L., Amos, J., Dalpiaz, D., Vogiatzis, C., Xiao, Z.Y., <strong>Varadhan, S.</strong>, Louie J.',
            venue: 'Proceedings of the ASEE Conference 2022',
            award: 'Best DEI paper award in NEE session',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.box.com/s/lcv2rrx5lelnz0eg9yxf8pmkdek5al8q',
                    icon: FileText
                }
            ]
        },
        {
            year: '2022',
            title: 'Understanding the needs of students with and without disabilities for inclusive UDL-based design of Engineering courses through learning management systems',
            authors: 'Liu, H., Moparthi, D., Dalpiaz, D., Amos, J., Angrave, L., Vogiatzis, C., Reck, R., <strong>Varadhan, S.</strong>, Huang Y.',
            venue: 'Proceedings of the ASEE Conference 2022',
            links: [
                {
                    type: 'PDF',
                    href: 'https://uofi.box.com/s/7zxqm1wrwd836xblji5lh0a4915jwiq3',
                    icon: FileText
                }
            ]
        }
    ]
  
};
