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
import UdemyImg from '$lib/imgs/udemy-logo.png';
import DeustoFormacionImg from '$lib/imgs/deusto-formacion-logo.png';
import avatarImg from '$lib/imgs/avatar.jpg';
import type { Locale } from '$lib/paraglide/runtime.js';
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
			description: `Web and software development across frontend and backend with .NET 9-10/C#, SQL querying and data migration, SSMS 2022, Python for custom LLMs, Azure Vision, GitHub Copilot (Claude, GPT-5, etc.) and agentic workflows.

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
			description: `Web development with .NET 5.0-.NET 8.0/C#, HTML5, CSS3, Bootstrap 3/4/5, jQuery, integrations with Razor/Blazor, React, Vanilla JavaScript and Vue.js for the company web products and software, including telemedicine services.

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
			description: `Web development and programming with PHP, CakePHP, JavaScript, jQuery, HTML5, CSS3, SASS and Vue.js for an online private healthcare services company.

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
			description: `Web development and programming with PHP, WordPress, PrestaShop, HTML5, CSS3 and jQuery.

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
			description: `Built responsive landing pages, static websites and email newsletters for clients such as CaixaBank and Port Forum.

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
			description: `Web design and development for an online video games sales platform.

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
			description: `Web design and development for a digital marketing agency.

Built and optimized responsive websites and digital assets to align with diverse client marketing strategies.`
		}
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
			technologies: ['PHP 8', 'MySQL', 'Javascript', 'TailwindCSS', 'Wordpress 7.1.5'],
			links: [
				{
					type: 'Website',
					href: 'https://eirinichatzi.com/',
					icon: Globe
					// icon: <Icons.globe className="size-3" />,
				}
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
			technologies: ['Laravel 10', 'PHP 8.5.12', 'MySQL', 'TailwindCSS', 'Alpine.js', 'Blade'],
			links: [
				{
					type: 'Website',
					href: '#',
					icon: Globe
					// icon: <Icons.globe className="size-3" />,
				}
			],
			image: MusicForumImg,
			video: ''
		}
	]
};

const greekWork = [
	{
		location: 'Αθήνα, Ελλάδα',
		title: 'Full-stack / Προγραμματιστής λογισμικού',
		start: 'Μάρτιος 2026',
		end: 'Οκτώβριος 2026',
		description: `Ανάπτυξη ιστοσελίδων και λογισμικού σε frontend και backend με .NET 9-10/C#, ερωτήματα SQL και μεταφορά δεδομένων, SSMS 2022, Python για προσαρμοσμένα LLM, Azure Vision, GitHub Copilot (Claude, GPT-5 κ.ά.) και agentic workflows.

Εργασία με Razor, React 18/19, Vite, TypeScript, API και έλεγχο εκδόσεων με GitHub και Azure.

Διαχείριση και ανάπτυξη πολλών εταιρικών προϊόντων σε IIS, Windows PowerShell και εφαρμογές τερματικού για μαζικό συγχρονισμό και ενημέρωση δεδομένων.

Υλοποίηση ερωτημάτων Power BI για εταιρικές αναφορές δεδομένων.`
	},
	{
		location: 'Βαγιαδολίδ, Ισπανία',
		title: 'Full-stack προγραμματιστής',
		start: 'Οκτώβριος 2020',
		end: 'Νοέμβριος 2025',
		description: `Ανάπτυξη ιστοσελίδων με .NET 5.0–.NET 8.0/C#, HTML5, CSS3, Bootstrap 3/4/5, jQuery και ενσωμάτωση Razor/Blazor, React, Vanilla JavaScript και Vue.js σε εταιρικά προϊόντα και λογισμικό, συμπεριλαμβανομένων υπηρεσιών τηλεϊατρικής.

Εργασία με Agile μεθοδολογίες μέσω Jira και έλεγχο εκδόσεων με GitLab και SourceTree.

Unit testing με React Testing Library και Jest. Χρήση Node.js, npm και Vite.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Front-end / Full-stack προγραμματιστής',
		start: 'Απρίλιος 2018',
		end: 'Ιούλιος 2020',
		description: `Ανάπτυξη ιστοσελίδων και προγραμματισμός με PHP, CakePHP, JavaScript, jQuery, HTML5, CSS3, SASS και Vue.js για εταιρεία ιδιωτικών υπηρεσιών υγείας στο διαδίκτυο.

Εργασία με Agile μεθοδολογίες μέσω Jira και έλεγχο εκδόσεων με Subversion (SVN).

Χρήση Linux terminal και Docker για CI/CD (Συνεχή Ενσωμάτωση/Συνεχή Παράδοση).`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Προγραμματιστής ιστοσελίδων',
		start: 'Ιούνιος 2017',
		end: 'Μάρτιος 2018',
		description: `Ανάπτυξη ιστοσελίδων και προγραμματισμός με PHP, WordPress, PrestaShop, HTML5, CSS3 και jQuery.

Διαχείριση φιλοξενίας και DNS για το Erotic Museum της Βαρκελώνης.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Web designer / προγραμματιστής',
		start: 'Ιανουάριος 2017',
		end: 'Μάιος 2017',
		description: `Δημιουργία responsive landing pages, στατικών ιστοσελίδων και ενημερωτικών email για πελάτες όπως η CaixaBank και το Port Forum.

Τεχνολογίες: HTML5, CSS3, Vanilla JavaScript, jQuery και PHP.

Διασφάλιση συμβατότητας μεταξύ προγραμμάτων περιήγησης και ακριβούς απόδοσης σε όλες τις συσκευές και εφαρμογές email.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Πρακτική άσκηση: Web designer / προγραμματιστής',
		start: 'Οκτώβριος 2015',
		end: 'Μάρτιος 2016',
		description: `Σχεδιασμός και ανάπτυξη ιστοσελίδων για ηλεκτρονική πλατφόρμα πώλησης βιντεοπαιχνιδιών.

Διαχείριση PrestaShop, HTML, CSS και JavaScript.

Χρήση του template engine Smarty (PHP). Σχεδιασμός και ανάπτυξη banners και ενημερωτικών email.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Freelance σχεδιασμός ιστοσελίδων',
		start: 'Απρίλιος 2015',
		end: 'Φεβρουάριος 2016',
		description: `Σχεδιασμός και ανάπτυξη ιστοσελίδων για εταιρεία ψηφιακού μάρκετινγκ.

Δημιουργία και βελτιστοποίηση responsive ιστοσελίδων και ψηφιακού υλικού, προσαρμοσμένων στις στρατηγικές μάρκετινγκ διαφορετικών πελατών.`
	}
];

const greekEducation = [
	{ degree: 'Ανώτερος τίτλος σπουδών στον Γραφιστικό Σχεδιασμό και την Εκδοτική Παραγωγή' },
	{ degree: 'Ανώτερος τίτλος σπουδών στον Προγραμματισμό με HTML5, CSS3, JavaScript και PHP/MySQL' },
	{ degree: 'Bootcamp React.js — Fernando Herrera, από αρχάριος σε expert' }
];

const greekProjects = [
	{
		title: 'Cult of the Blade Barbershop',
		dates: 'Ιούλιος 2025 - Σεπτέμβριος 2025',
		description:
			'Προσαρμοσμένη ιστοσελίδα WordPress με νέο θέμα βασισμένο στο BroBarbershop και σύστημα κρατήσεων για ραντεβού. Υλοποιήθηκε με PHP 8, Vanilla JavaScript, HTML5 και CSS3.',
		linkType: 'Ιστοσελίδα'
	},
	{
		title: 'Portfolio δημιουργού ντοκιμαντέρ',
		dates: 'Νοέμβριος 2026 - Νοέμβριος 2026',
		description:
			'Σχεδιασμός και ανάπτυξη ιστοσελίδας portfolio για τη δημιουργό ντοκιμαντέρ Ειρήνη Χατζή. Η ιστοσελίδα παρουσιάζει επιλεγμένες ταινίες, τη δημιουργική της πορεία και την επαγγελματική της εμπειρία μέσα από μια καθαρή, οπτικά εστιασμένη παρουσίαση. Η σκοτεινή, editorial αισθητική υποστηρίζει τη θεματολογία των έργων γύρω από τα ανθρώπινα δικαιώματα, το φύλο και την πολιτική μνήμη, ενώ διευκολύνει την εξερεύνηση κάθε έργου.',
		linkType: 'Ιστοσελίδα'
	},
	{
		title: 'Πλατφόρμα μουσικής κοινότητας',
		dates: 'Οκτώβριος 2026 - σήμερα',
		description:
			'Demo πλατφόρμας μουσικής κοινότητας. Το Music Forum συνδέει τοπικούς μουσικούς και ακροατές, ώστε να ανακαλύπτουν καλλιτέχνες, να μοιράζονται μουσική και να συμμετέχουν στην τοπική μουσική σκηνή. Οι καλλιτέχνες παρουσιάζουν τα κομμάτια τους, ενώ τα μέλη ανακαλύπτουν μουσική και μαθαίνουν μέσα από μαθήματα της κοινότητας. Το forum προσφέρει χώρο για αγγελίες μουσικών οργάνων, ανακοινώσεις συναντήσεων και οργάνωση open jam.',
		linkType: 'Ιστοσελίδα'
	}
];

export function getResume(locale: Locale) {
	if (locale === 'en') return DATA;

	return {
		...DATA,
		location: 'Αθήνα, Ελλάδα',
		description: 'Μηχανικός λογισμικού με επιχειρηματικό πνεύμα. Μου αρέσει να δημιουργώ και να βοηθώ ανθρώπους.',
		summary: `Ονομάζομαι Ορέστης και κατάγομαι από την Ελλάδα. Γεννήθηκα το 1994 και από το καλοκαίρι του 2020 ζω ξανά στην Ελλάδα, έπειτα από οκτώ χρόνια στη Βαρκελώνη της Ισπανίας.

Μιλάω ισπανικά, αγγλικά και ελληνικά. Τα ελληνικά είναι η μητρική μου γλώσσα. Παρότι δεν γεννήθηκα σε ισπανόφωνη χώρα, θεωρώ ότι σήμερα μιλάω ισπανικά καλύτερα από αγγλικά, έπειτα από σχεδόν μία δεκαετία στην Ισπανία.

Τον πρώτο χρόνο μου στο εξωτερικό, ενώ μάθαινα ισπανικά, ξεκίνησα ανώτερες σπουδές στον Γραφιστικό Σχεδιασμό και την Εκδοτική Παραγωγή στο Salesians de Sarrià. Εκεί ήρθα για πρώτη φορά σε επαφή με τον προγραμματισμό, μέσα από ένα μάθημα με επίκεντρο το web design και τις βασικές αρχές του κώδικα. Έτσι γνώρισα τα HTML5, CSS3 και, σε κάποιο βαθμό, τη JavaScript.

Είμαι δραστήριος, παθιασμένος με τη δουλειά μου, εργατικός, υπομονετικός και αποφασιστικός. Διαχειρίζομαι αποτελεσματικά τον χρόνο μου και εργάζομαι με οργάνωση και προσοχή στη λεπτομέρεια, ώστε να διατηρώ μια μεθοδική και παραγωγική καθημερινότητα. Προσπαθώ να διαχωρίζω την επαγγελματική από την προσωπική μου ζωή, καθώς πιστεύω ότι τα όρια συμβάλλουν στην ισορροπία ανάμεσα στις προσωπικές και επαγγελματικές ανάγκες. Στόχος μου ως προγραμματιστής δεν ήταν ποτέ να είμαι ο καλύτερος, αλλά να συνεργάζομαι και να συνεισφέρω νέες ιδέες και καινοτομία.

Πιστεύω στην ομαδική εργασία, αλλά είμαι επίσης αυτόνομος και ικανός να αναλαμβάνω σημαντικές ευθύνες. Εργάζομαι ως προγραμματιστής περίπου εννέα χρόνια. Αντιμετωπίζω την πορεία μου με διάθεση για νέες προκλήσεις, διεύρυνση των γνώσεών μου, ταχύτερη μάθηση και συνεχή εξέλιξη, τόσο ως επαγγελματίας όσο και, κυρίως, ως άνθρωπος.

Σε τεχνικό επίπεδο, μου αρέσει να προγραμματίζω και να σχεδιάζω αρχιτεκτονικές για διαδικτυακές και software εφαρμογές. Εστιάζω σε έργα που βελτιώνουν την εμπειρία χρήστη, τις διεπαφές και τις υποδομές, με στόχο να δημιουργώ ένα οικοσύστημα που δεν περιορίζεται απλώς στο να λειτουργεί στην παραγωγή.

Πιστεύω ότι ένα τέτοιο οικοσύστημα πρέπει να είναι συντηρήσιμο, ανθεκτικό και βιώσιμο, ώστε να συμβάλλει στη μακροπρόθεσμη επιτυχία μιας επιχείρησης. Δεν απορρίπτω την τεχνητή νοημοσύνη — το αντίθετο. Τη χρησιμοποιώ καθημερινά, αλλά με προσοχή και κρίση, προσπαθώντας πάντα να κατανοώ γιατί, πού και πώς πρέπει να την εφαρμόζω.

Από την εμπειρία μου στον προγραμματισμό, θυμάμαι μια εποχή που οι άνθρωποι έκαναν ερωτήσεις, συμβουλεύονταν forums, διάβαζαν και τεκμηρίωναν διεξοδικά τις τεχνικές έννοιες. Σήμερα πνιγόμαστε σε έναν ωκεανό πληροφοριών και μερικές φορές θεωρώ σημαντικότερο να εστιάζουμε στην πραγματική γνώση που διαθέτει κάποιος παρά σε όσα παράγει ο Claude ή κάποιο άλλο LLM. Προσπαθώ να εκφράσω με ειλικρίνεια την άποψή μου, γιατί πρέπει να παραμένουμε σε εγρήγορση· διαφορετικά, σε λίγα χρόνια μπορεί να έχουμε χάσει την ουσιαστική γνώση για το πώς λειτουργούν τα οικοσυστήματα ΤΠΕ.

Υποβάλλω το βιογραφικό μου επειδή πιστεύω ότι το προφίλ μου ανταποκρίνεται στις τεχνικές απαιτήσεις θέσεων Front-end ή Full-stack Developer. Προσπάθησα να περιγράψω με σαφήνεια τις φιλοδοξίες μου και την ικανότητά μου να προσαρμόζομαι τόσο σε μικρές όσο και σε μεγάλες ομάδες.

Με εκτίμηση,
Ορέστης`,
		navbar: DATA.navbar.map((item, index) => ({
			...item,
			label: index === 0 ? 'Αρχική' : 'Έργα'
		})),
		work: DATA.work.map((item, index) => ({ ...item, ...greekWork[index] })),
		education: DATA.education.map((item, index) => ({ ...item, ...greekEducation[index] })),
		projects: DATA.projects.map((item, index) => {
			const translation = greekProjects[index];
			return {
				...item,
				title: translation.title,
				dates: translation.dates,
				description: translation.description,
				links: item.links.map((link) => ({ ...link, type: translation.linkType }))
			};
		})
	};
}
