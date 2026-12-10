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
	initials: 'OS',
	url: 'https://github.com/Planemistakenforstar/',
	img: 'https://i.pinimg.com/736x/9e/dc/a6/9edca66eba199828bda2dbaf35642154.jpg',
	location: 'Athens, Greece',
	locationLink: 'https://www.google.com/maps/place/Athens,+Greece',
	description: 'Full-stack engineer.',
	summary: `
My name is Orestis and I am from Greece. I was born in 1994 and, after living in Barcelona, Spain for eight years, I relocated back to Greece in the summer of 2020.

I speak Spanish, English and Greek. Greek is my mother tongue. Although I did not grow up speaking Spanish, I consider my Spanish stronger than my English after spending almost a decade in Spain.

During my first year abroad, while learning Spanish, I enrolled in a Higher Technician Diploma in Graphic Design and Editorial Production at Salesians de Sarria.

That marked my first real contact with programming. I took a subject focused on web design and basic coding principles, and that experience introduced me to HTML5, CSS3 and a little JavaScript.

As a person, I am proactive, passionate, hard-working, patient and determined. I try to keep my professional and personal lives separate because clear boundaries help me balance personal and professional needs.

My ambition as a programmer was never to be the best, but to collaborate effectively and contribute new ideas and innovation.

I approach my career with a willingness to take on new challenges, expand my knowledge, learn faster and sharpen my perspective as both a professional and, above all, a person.
`,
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
		{ href: '/#projects', icon: CodeIcon, label: 'Projects' }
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
				navbar: true,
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
				'Designed and developed a portfolio website for documentary filmmaker Eirini Chatzi. The site presents her selected films, filmmaking practice and professional background through a clear, image-led experience. Its dark, editorial visual style supports the work’s focus on human rights, gender and political memory, while making individual projects easy to explore.',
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
		title: 'Full-stack / προγραμματιστής λογισμικού',
		start: 'Μάρτιος 2026',
		end: 'Οκτώβριος 2026',
		description: `Ανάπτυξη ιστοσελίδων και λογισμικού σε frontend και backend με .NET 9-10/C#, ερωτήματα SQL και μεταφορά δεδομένων, SSMS 2022, Python για προσαρμοσμένα LLM, Azure Vision, GitHub Copilot (Claude, GPT-5 κ.ά.) και ροές εργασίας agentic.

Εργασία με Razor, React 18/19, Vite, TypeScript, APIs και έλεγχο εκδόσεων με GitHub και Azure.

Διαχείριση και διάθεση πολλών εταιρικών προϊόντων σε IIS και Windows PowerShell, καθώς και εφαρμογών τερματικού για υπολογιστές γραφείου για μαζικό συγχρονισμό και ενημέρωση δεδομένων.

Υλοποίηση ερωτημάτων Power BI για εταιρικές αναφορές δεδομένων.`
	},
	{
		location: 'Βαγιαδολίδ, Ισπανία',
		title: 'Full-stack προγραμματιστής',
		start: 'Οκτώβριος 2020',
		end: 'Νοέμβριος 2025',
		description: `Ανάπτυξη ιστοσελίδων με .NET 5.0–.NET 8.0/C#, HTML5, CSS3, Bootstrap 3/4/5, jQuery και ενσωμάτωση Razor/Blazor, React, Vanilla JavaScript και Vue.js σε εταιρικά προϊόντα και λογισμικό, συμπεριλαμβανομένων υπηρεσιών τηλεϊατρικής.

Εργασία με Agile μεθοδολογίες μέσω Jira και έλεγχο εκδόσεων με GitLab και SourceTree.

Δοκιμές μονάδων με React Testing Library και Jest. Χρήση Node.js, npm και Vite.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Front-end / Full-stack προγραμματιστής',
		start: 'Απρίλιος 2018',
		end: 'Ιούλιος 2020',
		description: `Ανάπτυξη ιστοσελίδων και προγραμματισμός με PHP, CakePHP, JavaScript, jQuery, HTML5, CSS3, SASS και Vue.js για εταιρεία ιδιωτικών υπηρεσιών υγείας στο διαδίκτυο.

Εργασία με Agile μεθοδολογίες μέσω Jira και έλεγχο εκδόσεων με Subversion (SVN).

Χρήση του τερματικού Linux και του Docker για CI/CD (Συνεχής Ενσωμάτωση/Συνεχής Ανάπτυξη).`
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
		title: 'Σχεδιαστής / προγραμματιστής ιστοσελίδων',
		start: 'Ιανουάριος 2017',
		end: 'Μάιος 2017',
		description: `Δημιουργία responsive landing pages, στατικών ιστοσελίδων και ενημερωτικών email για πελάτες όπως η CaixaBank και το Port Forum.

Τεχνολογίες: HTML5, CSS3, Vanilla JavaScript, jQuery και PHP.

Διασφάλιση συμβατότητας μεταξύ προγραμμάτων περιήγησης και ακριβούς απόδοσης σε όλες τις συσκευές και εφαρμογές email.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Πρακτική άσκηση: σχεδιαστής / προγραμματιστής ιστοσελίδων',
		start: 'Οκτώβριος 2015',
		end: 'Μάρτιος 2016',
		description: `Σχεδιασμός και ανάπτυξη ιστοσελίδων για ηλεκτρονική πλατφόρμα πώλησης βιντεοπαιχνιδιών.

Διαχείριση PrestaShop, HTML, CSS και JavaScript.

Χρήση του template engine Smarty (PHP). Σχεδιασμός και ανάπτυξη banners και ενημερωτικών email.`
	},
	{
		location: 'Βαρκελώνη, Ισπανία',
		title: 'Freelance σχεδιαστής ιστοσελίδων',
		start: 'Απρίλιος 2015',
		end: 'Φεβρουάριος 2016',
		description: `Σχεδιασμός και ανάπτυξη ιστοσελίδων για εταιρεία ψηφιακού μάρκετινγκ.

Δημιουργία και βελτιστοποίηση responsive ιστοσελίδων και ψηφιακού υλικού, προσαρμοσμένων στις στρατηγικές μάρκετινγκ διαφορετικών πελατών.`
	}
];

const greekEducation = [
	{ degree: 'Ανώτερος κύκλος επαγγελματικής κατάρτισης στη Γραφιστική και την Εκδοτική Παραγωγή' },
	{
		degree:
			'Ανώτερος κύκλος επαγγελματικής κατάρτισης στον Προγραμματισμό με HTML5, CSS3, JavaScript και PHP/MySQL'
	},
	{ degree: 'Εντατικό πρόγραμμα React.js — Fernando Herrera, από αρχάριο έως προχωρημένο επίπεδο' }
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
			'Σχεδιασμός και ανάπτυξη ιστοσελίδας portfolio για τη δημιουργό ντοκιμαντέρ Ειρήνη Χατζή. Η ιστοσελίδα παρουσιάζει επιλεγμένες ταινίες, τη δημιουργική της πρακτική στον κινηματογράφο και το επαγγελματικό της υπόβαθρο μέσα από μια σαφή, οπτικά εστιασμένη εμπειρία. Η σκοτεινή, editorial αισθητική υποστηρίζει τη θεματολογία των έργων γύρω από τα ανθρώπινα δικαιώματα, το φύλο και την πολιτική μνήμη, ενώ διευκολύνει την εξερεύνηση κάθε έργου.',
		linkType: 'Ιστοσελίδα'
	},
	{
		title: 'Πλατφόρμα μουσικής κοινότητας',
		dates: 'Οκτώβριος 2026 - σήμερα',
		description:
			'Demo μιας πλατφόρμας μουσικής με επίκεντρο την κοινότητα. Το Music Forum φέρνει κοντά τοπικούς μουσικούς και ακροατές, ώστε να ανακαλύπτουν καλλιτέχνες, να μοιράζονται μουσική και να συμμετέχουν στην τοπική μουσική σκηνή. Οι καλλιτέχνες μπορούν να παρουσιάζουν τα κομμάτια τους στην κοινότητα, ενώ τα μέλη μπορούν να ανακαλύπτουν μουσική και να μαθαίνουν μέσα από μαθήματα που προσφέρει η κοινότητα. Το forum προσφέρει έναν χώρο για αγγελίες μουσικών οργάνων, ανακοινώσεις συναντήσεων και οργάνωση open jam.',
		linkType: 'Ιστοσελίδα'
	}
];

export function getResume(locale: Locale) {
	if (locale === 'en') return DATA;

	return {
		...DATA,
		name: 'Ορέστης Συνεφακούλης',
		location: 'Αθήνα, Ελλάδα',
		description: 'Μηχανικός full-stack.',
		contact: {
			...DATA.contact,
			social: {
				...DATA.contact.social,
				email: {
					...DATA.contact.social.email,
					name: 'Αποστολή email'
				}
			}
		},
		summary: `
Ονομάζομαι Ορέστης και κατάγομαι από την Ελλάδα. Γεννήθηκα το 1994 και, αφού έζησα οκτώ χρόνια στη Βαρκελώνη της Ισπανίας, επέστρεψα στην Ελλάδα το καλοκαίρι του 2020.

Μιλάω ισπανικά, αγγλικά και ελληνικά. Τα ελληνικά είναι η μητρική μου γλώσσα. Παρότι δεν μεγάλωσα μιλώντας ισπανικά, θεωρώ ότι μιλάω ισπανικά καλύτερα από αγγλικά, έπειτα από σχεδόν μία δεκαετία στην Ισπανία.

Κατά τον πρώτο χρόνο μου στο εξωτερικό, ενώ μάθαινα ισπανικά, γράφτηκα σε πρόγραμμα ανώτερης επαγγελματικής κατάρτισης στη Γραφιστική και την Εκδοτική Παραγωγή στο Salesians de Sarria.

Αυτή ήταν η πρώτη μου ουσιαστική επαφή με τον προγραμματισμό. Παρακολούθησα ένα μάθημα με επίκεντρο τον σχεδιασμό ιστοσελίδων και τις βασικές αρχές προγραμματισμού. Αυτή η εμπειρία με έφερε σε επαφή με τα HTML5, CSS3 και λίγη JavaScript.

Ως άνθρωπος, είμαι δραστήριος, παθιασμένος, εργατικός, υπομονετικός και αποφασιστικός. Προσπαθώ να διατηρώ χωριστή την επαγγελματική και την προσωπική μου ζωή, καθώς τα σαφή όρια με βοηθούν να ισορροπώ τις προσωπικές και επαγγελματικές μου ανάγκες.

Η φιλοδοξία μου ως προγραμματιστής δεν ήταν ποτέ να είμαι ο καλύτερος, αλλά να συνεργάζομαι αποτελεσματικά και να συνεισφέρω νέες ιδέες και καινοτομία.

Προσεγγίζω την επαγγελματική μου πορεία με διάθεση να αναλαμβάνω νέες προκλήσεις, να διευρύνω τις γνώσεις μου, να μαθαίνω γρηγορότερα και να εξελίσσω την οπτική μου τόσο ως επαγγελματίας όσο και, πάνω απ’ όλα, ως άνθρωπος.
`,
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
