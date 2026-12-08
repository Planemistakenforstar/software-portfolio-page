import { CodeIcon, Github, Globe, HomeIcon, NotebookIcon, Youtube } from 'lucide-svelte';
// Navbar Icons
import GithubSvg from '$lib/imgs/github.svg';
import GithubDarkSvg from '$lib/imgs/github-dark.svg';

import GmailSvg from '$lib/imgs/gmail.svg';
import GmailDarkSvg from '$lib/imgs/gmail-dark.svg';

import LinkedinSvg from '$lib/imgs/linkedin.svg';
import LinkedinDarkSvg from '$lib/imgs/linkedin-dark.svg';


import TopDoctorsImg from '$lib/imgs/top_doctors_europe_logo.jpg';
import RecoletasImg from '$lib/imgs/logo-vector-recoletas-red-hospitalaria.jpg';
import CultOfTheBladeImg from '$lib/imgs/cult-of-the-blade.png';
import FilmmakerPortfolioImg from '$lib/imgs/eirini-chatzi-website.png';
import MusicForumImg from '$lib/imgs/music-community-platform.jpg';
import EroticMuseumImg from '$lib/imgs/erotic-museum.png';
import ResnovaeImg from '$lib/imgs/resnovae-logo.png';
import OdiseaBcnImg from '$lib/imgs/odisea_barcelona_sl_logo.jpg';
import SalesiansImg from '$lib/imgs/logo-salesians-sarria.png';
import UdemyImg from '$lib/imgs/udemy-logo.png'
import DeustoFormacionImg from '$lib/imgs/deusto-formacion-logo.png'
import avatarImg from '$lib/imgs/avatar.jpg';
// Your resume data
export let DATA = {
	name: 'Orestis Synefakoulis',
	initials: 'SB',
	url: 'https://github.com/SikandarJODD',
	img: 'https://i.pinimg.com/736x/9e/dc/a6/9edca66eba199828bda2dbaf35642154.jpg',
	location: 'Athens, Greece',
	locationLink: 'https://www.google.com/maps/place/mumbai',
	description:
		'Software Engineer turned Entrepreneur. I love building things and helping people. Very active on Twitter.',
	summary: `My name is Orestis and I am from Greece. I was born in 1994 and from the summer of 2020 I have been relocated in Greece, after living 8 years in Barcelona, Spain.

As regarding the languages, I speak Spanish, English and Greek. Greek is my mother tongue and I have to say that for the part of not being born as a Spanish-speaking person, I deem that I surely speak better Spanish than English after spending almost a decade in Spain.

During my first year abroad in which I learned spanish, I registered for a Higher Technician Diploma in Graphic Design and Editorial Production (Salesians de Sarria). Thence was the beginning of my first contact with the world of programming. I had a subject which was more centered to Web Design and basic coding principles, and more or less that's how I got into HTML5, CSS3, and a bit of JavaScript.

As a person, I am proactive, passionate, hard-working, patient and resolute. Therefore, I always manage to be efficient with my time management, well organized and meticulous in order to attain a methodic and productive state day to day. I always try to separate my professional life from my personal since I believe that one must set boundaries to establish a balance between satisfying personal and professional needs. My aspiration as a programmer was never to be the best, but at the very least, to be able to collaborate and contribute new ideas and innovation.

I believe in teamwork, but I am also highly autonomous and capable of taking on major responsibilities, as I have been working as a programmer for approximately 9 years. That being said, I prefer to approach my career with a willingness to take on new challenges, expanding my knowledge, accelerating my learning, and sharpening my perception both as a professional and, above all, as a human being.

Moving into the more technical details of why I am writing this letter, I enjoy programming and designing architectures tailored for web and software applications. I focus on projects that improve user experience, interfaces, and infrastructure, aiming to build an ecosystem that does more than just work in production.

Furthermore, from my point of view, this ecosystem must be maintainable, durable, and viable for the long-term success of a business. Finally, to conclude this section, it is not that I don't believe in AI—far from it. I do use it on a daily basis, but with great caution and care. I always try to understand exactly why, where, and how I should apply it.

From what I have experienced as a programmer, there was an era when people asked questions, consulted forums, read, and thoroughly documented and questioned many technical programming concepts. Now, we are drowning in an ocean of information, and I sometimes believe it is better to focus on the real knowledge a person possesses rather than on what Claude or any other LLM generates. I am trying to truly reflect my opinion on this matter because, as time goes by, we must stay alert; otherwise, in a few years, we will lack the genuine knowledge of how ICT ecosystems actually work.

At this time, I have decided to submit my CV because I believe my profile aligns with the technical requirements for this job opening as a Front-end or Full Stack Developer. I have tried to be as detailed and clear as possible regarding my aspirations and how I can adapt to either a small or large team.

Sincerely, Orestis`,	
    avatarUrl: avatarImg,
	skills: [
		'C#',
		'.NET Framework',
		'.NET Core',
		'Entity Framework Core',
		'Javascript',
		'CSS',
		'TailwindCSS',
		'Typescript',
		'Node.js',
		'Python',
		'MySQL',
		'Docker',
		'React.js',
		'PHP 7-8',
		'Wordpress',
		'Windows Powershell',
		'Linux Terminal',
		'Git CLI',
		'Gitlab',
		'Github',
		'Azure DevOps',
		'IIS Express'
	],
	navbar: [
		{ href: '#', icon: HomeIcon, label: 'Home' },
		{ href: '#', icon: CodeIcon, label: 'Projects' }
	],
	contact: {
		email: 'orissin26@gmail.com',
		tel: '+306945027169',
		social: {
			GitHub: {
				name: 'GitHub',
				url: 'https://github.com/Planemistakenforstar',
				// // icon: Icons.github,
				icon: GithubSvg,
				navbar: true,
				dark_icon: GithubDarkSvg
			},
			LinkedIn: {
				name: 'LinkedIn',
				url: 'https://www.linkedin.com/in/orestis-synefakoulis-6abab181/',
				// // icon: Icons.linkedin,
				icon: LinkedinSvg,
				navbar: true,
				dark_icon: LinkedinDarkSvg
			},
			email: {
				name: 'Send Email',
				url: 'mailto:orissin26@gmail.com',
				// // icon: Icons.email,
				icon: GmailSvg,
				navbar: false,
				dark_icon: GmailDarkSvg
			}
		}
	},
	work: [
		{
			company: 'Resnovae Consultants',
			href: '#',
			badges: [],
			location: 'Athens, Greece',
			title: 'Fullstack / Software Developer',
			logoUrl: ResnovaeImg,
			start: 'March 2026',
			end: 'October 2026',
			description:
				`Web and software development across frontend and backend with .NET 9-10/C#, SQL querying and data migration, SSMS 2022, Python for custom LLMs, Azure Vision, GitHub Copilot (Claude, GPT-5, etc.) and agentic workflows.

Working with Razor, React 18/19, Vite, TypeScript, APIs and version control (GitHub and Azure).

Managing and deploying multiple corporate products on IIS, Windows PowerShell and desktop terminal applications for bulk data synchronization and updates.

Implementing Power BI queries for company data reports.`
		},
		{
			company: 'Grupo Hospitalario Recoletas',
			href: 'https://www.gruporecoletas.com/',
			badges: [],
			location: 'Valladolid, Spain',
			title: 'Fullstack Developer',
			logoUrl: RecoletasImg,
			start: 'October 2020',
			end: 'November 2025',
			description:
				`Web development with .NET 5.0-.NET 8.0/C#, HTML5, CSS3, Bootstrap 3/4/5, jQuery, integrations with Razor/Blazor, React, Vanilla JavaScript and Vue.js for the company web products and software, including telemedicine services.

Used Agile methodologies with Jira and version control using GitLab and SourceTree.

Unit testing with React Testing Library and Jest. Utilized Node.js, npm and Vite.`
		},
		{
			company: 'Top Doctors',
			href: 'https://www.topdoctorsgroup.com/',
			badges: [],
			location: 'Barcelona, Spain',
			title: 'Front-end / Full-stack Developer',
			logoUrl: TopDoctorsImg,
			start: 'April 2018',
			end: 'July 2020',
			description:
				`Web development and programming with PHP, CakePHP, JavaScript, jQuery, HTML5, CSS3, SASS and Vue.js for an online private healthcare services company.

Used Agile methodologies with Jira and version control using Subversion (SVN).

Utilized the Linux terminal and Docker for CI/CD (Continuous Integration/Continuous Deployment).`
		},
		{
			company: 'M.E.B Erotic Museum Barcelona',
			href: '#',
			badges: [],
			location: 'Barcelona, Spain',
			title: 'Web Developer',
			logoUrl: EroticMuseumImg,
			start: 'June 2017',
			end: 'March 2018',
			description:
				`Web development and programming with PHP, WordPress, PrestaShop, HTML5, CSS3 and jQuery.

Managed hosting and DNS for the Erotic Museum of Barcelona.`
		},
		{
			company: 'Odisea S.L.',
			href: '',
			badges: [],
			location: 'Barcelona, Spain',
			title: 'Web Designer / Developer',
			logoUrl: OdiseaBcnImg,
			start: 'January 2017',
			end: 'May 2017',
			description:
				`Built responsive landing pages, static websites and email newsletters for clients such as CaixaBank and Port Forum.

Stack: HTML5, CSS3, Vanilla JavaScript, jQuery and PHP.

Ensured cross-browser compatibility and pixel-perfect rendering across all devices and email clients.`
		},
		{
			company: 'tu tiendadevideojuegos.com',
			href: '#',
			badges: [],
			location: 'Barcelona, Spain',
			title: 'Web Designer / Developer Internship',
			logoUrl: null,
			start: 'October 2015',
			end: 'March 2016',
			description:
				`Web design and development for an online video games sales platform.

Prestashop management, HTML, CSS and JavaScript.

Used Smarty template engine (PHP). Designed and developed banners and newsletters.`
		},
		{
			company: 'Scorpio Digital S.L.A. / Rebeldes Marketing Online',
			href: '#',
			badges: [],
			location: 'Barcelona, Spain',
			title: 'Web Design Freelance',
			logoUrl: null,
			start: 'April 2015',
			end: 'February 2016',
			description:
				`Web design and development for a digital marketing agency.

Built and optimized responsive websites and digital assets to align with diverse client marketing strategies.`
		},
	],
	education: [
		{
			school: 'Salesians de Sarria',
			href: 'https://www.salesianssarria.com/ca/',
			degree: 'Grado Superior en Diseño Gráfico y Producción Editorial',
			logoUrl: SalesiansImg,
			start: '2013',
			end: '2016'
		},
		{
			school: 'Deusto Formación',
			href: 'https://www.deustoformacion.com/',
			degree: 'Grado Superior en Programación con HTML5, CSS3, JavaScript y PHP/MySQL',
			logoUrl: DeustoFormacionImg,
			start: '2017',
			end: '2020'
		},
		{
			school: 'Udemy',
			href: 'https://www.udemy.com/course/react-cero-experto/',
			degree: 'React.js Bootcamp - Fernando Herrera, de 0 a Experto',
			logoUrl: UdemyImg,
			start: 'January 2026',
			end: 'March 2026'
		}
	],
	projects: [
		{
			title: 'Cult of the Blade Barbershop',
			href: 'https://cultoftheblade.com/',
			dates: 'July 2025 - September 2025',
			active: true,
			description:
				'Custom WordPress website with a new theme based on BroBarbershop and a custom booking agenda for appointments. Built with PHP 8, Vanilla JavaScript, HTML5 and CSS3.',
			technologies: ['WordPress', 'PHP 8', 'JavaScript', 'HTML5', 'CSS3'],
			links: [
				{
					type: 'Website',
					href: 'https://cultoftheblade.com/',
					icon: Globe
				}
			],
			image: CultOfTheBladeImg,
			video: ''
		},
		{
			title: 'Filmmaker Portfolio',
			href: 'https://eirinichatzi.com/',
			dates: 'Nov 2026 - Nov 2026',
			active: true,
			description:
				'EN: Designed and developed a portfolio website for documentary filmmaker Eirini Chatzi. The site presents her selected films, filmmaking practice, and professional background through a clear, image-led experience. Its dark, editorial visual style supports the work’s focus on human rights, gender, and political memory, while making individual projects easy to explore.',
			technologies: [
				'PHP 8',
				'MySQL',
				'Javascript',
				'TailwindCSS',
				'Wordpress 7.1.5'
			],
			links: [
				{
					type: 'Website',
					href: 'https://eirinichatzi.com/',
					icon: Globe
					// icon: <Icons.globe className="size-3" />,
				},
			],
			image: FilmmakerPortfolioImg,
			video: ''
		},
		{
			title: 'Music Community Platform',
			href: '#',
			dates: 'Oct 2026 - present',
			active: true,
			description:
				'A music community platform demo. Music Forum is a community-focused music platform. It brings local musicians and listeners together to discover artists, share music, and participate in the local music scene. Artists can showcase their tracks for the community, while members can explore music and learn through community-provided lessons. The forum gives people a place to share instrument listings, announce gatherings, and organize open jams.',
			technologies: [
				'Laravel 10',
				'PHP 8.5.12',
				'MySQL',
				'TailwindCSS',
				'Alpine.js',
				'Blade'
			],
			links: [
				{
					type: 'Website',
					href: '#',
					icon: Globe
					// icon: <Icons.globe className="size-3" />,
				},
			],
			image: MusicForumImg,
			video: ''
		},

	]
};
