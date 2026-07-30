/**
 * SarahOS - Portfolio Data
 * Updated with 10 Wallpapers & Custom Music
 */

var PORTFOLIO_DATA = {
    // ============================================
    // PERSONAL INFORMATION
    // ============================================
    user: {
        name: "Sara",
        fullName: "Sara Hussain",
        title: "Information Security Analyst | Web Developer | Graphic Designer",
        bio: "Multidisciplinary Designer and Developer in my 6th semester of BS Computer Science, with one year of graphic design experience and the ability to take digital products from concept to deployment. Actively exploring cybersecurity through hands-on lab work and expanding into Information Security, backend development, and mobile application development.",
        location: "Islamabad, Pakistan",
        email: "sarahhussainn027@gmail.com",
        phone: "03275363020",
        github: "https://github.com/sarahussainn",
        linkedin: "https://www.linkedin.com/in/sara-hussain-2724a5366/",
        website: "sarahhussain.dev"
    },

    // ============================================
    // SKILLS
    // ============================================
    skills: [
        // Programming
        { name: "C++", percentage: 85 },
        { name: "Python", percentage: 85 },
        { name: "JavaScript", percentage: 80 },
        { name: "HTML & CSS", percentage: 95 },
        { name: "React", percentage: 70 },

        // Cybersecurity
        { name: "Kali Linux / Linux", percentage: 50 },
        { name: "GoPhish / Phishing Simulation", percentage: 70 },
        { name: "Ethical Hacking Basics", percentage: 25 },

        // Design
        { name: "Figma", percentage: 88 },
        { name: "Canva", percentage: 95 },
        { name: "UI/UX Design", percentage: 85 },
        { name: "Graphic Design", percentage: 88 },

        // Development Tools
        { name: "Git & GitHub", percentage: 82 },
        { name: "Responsive Design", percentage: 85 },

        // Machine Learning
        { name: "Machine Learning", percentage: 70 },
        { name: "NLP / BERT", percentage: 50 },

        // Soft Skills
        { name: "Problem Solving", percentage: 88 },
        { name: "Team Collaboration", percentage: 85 },
        { name: "Communication", percentage: 82 }
    ],

    // ============================================
    // PROJECTS
    // ============================================
    projects: {
        websites: [
            {
                id: 'employee-analyzer',
                title: 'Shape Modern Media',
                subtitle: 'Responsive Framer Website',
                description: 'Designed and developed a modern, fully responsive media agency website in Framer. The project features a bold editorial-inspired layout, smooth interactions, reusable components, and optimized responsiveness across desktop, tablet, and mobile devices.',
                tech: ['Framer', 'Responsive Design', 'CMS', 'UI/UX Design'],
                challenge: 'Creating a visually engaging editorial-style layout while maintaining responsiveness and a seamless experience across all screen sizes.',
                solution: 'Built the website using Framer with reusable components, responsive breakpoints, and modern animations to deliver a clean, fast, and consistent user experience.',
                image: 'assets/projects/w1.png',
                link: 'https://sarasproject1.framer.website/',
                github: '#'
            },
            {
                id: 'ecommerce-chatbot',
                title: 'AI E-Commerce Chatbot',
                subtitle: 'Intelligent Shopping Assistant',
                description: 'Developed a full-stack AI-powered shopping assistant for an e-commerce website that provides personalized product recommendations, answers customer queries, maintains conversation memory, and displays interactive product cards in real time.',
                tech: ['React', 'Node.js', 'Express.js', 'JavaScript', 'Axios', 'Gemini API'],
                challenge: 'Building a context-aware AI chatbot with conversation memory, backend integration, and intelligent product recommendations.',
                solution: 'Implemented a full-stack chatbot using React and Express.js with AI integration, conversation memory, custom system prompts, and dynamic product card recommendations for an enhanced shopping experience.',
                image: 'assets/projects/ew.png',
                link: '',
                github: 'https://github.com/sarahussainn/Ecommerce-Chatbot.git'
            },
            {
                id: 'fake-news-detector',
                title: 'Fake News Detector',
                subtitle: 'ML-Based Misinformation Detection',
                description: 'Trained BERT and Logistic Regression classifiers on public datasets to detect misinformation. Performed full data preprocessing, model training, and evaluation pipeline for accurate classification.',
                tech: ['Python', 'BERT', 'NLP', 'Machine Learning'],
                challenge: 'Detecting misinformation with high accuracy.',
                solution: 'Used BERT and Logistic Regression with comprehensive preprocessing.',
                image: 'assets/projects/fake-news.jpg',
                link: 'https://sarasproject1.framer.website/',
                github: '#'
            }
        ],

        posters: [
            {
                id: 'brand-identity',
                title: 'Zyarat Poster',
                description: 'Code Tech Society is a hub for innovation and collaboration. The circuit-inspired design symbolizes connectivity, coding, and collective progress, while the tagline "Code · Innovate · Elevate" reflects its mission to empower tech enthusiasts and creators.',
                image: 'assets/posters/Poster.jpeg'
            },
            {
                id: 'social-media',
                title: 'XEE TECH Logo',
                description: 'XEE TECH represents speed, innovation, and growth in the digital era. Its bold geometric design and vibrant tech-inspired colors highlight a futuristic identity that blends creativity with cutting-edge technology.',
                image: 'assets/posters/logo1.jpeg'
            },
            {
                id: 'ui-ux',
                title: 'Code Tech Society Logo',
                description: 'Code Tech Society is a hub for innovation and collaboration. The circuit-inspired design symbolizes connectivity, coding, and collective progress, while the tagline "Code · Innovate · Elevate" reflects its mission to empower tech enthusiasts and creators.',
                image: 'assets/posters/logo2.jpeg'
            },
            {
                id: 'logo-design',
                title: 'Logo Design Portfolio',
                description: 'Professional logo designs created for various clients with focus on brand identity and visual communication. Each logo tells a unique brand story through typography and color.',
                image: 'assets/posters/logo-design.jpg'
            }
        ],

        apps: [
            {
                id: 'phishing-simulator',
                title: 'Phishing Simulation',
                subtitle: 'Cybersecurity Training Tool',
                description: 'Conducted phishing simulations using GoPhish to study social engineering vectors and user security awareness. Analyzed user responses and created security recommendations.',
                tech: ['GoPhish', 'Cybersecurity', 'Social Engineering'],
                image: 'assets/projects/phishing-simulator.jpg'
            },
            {
                id: 'kali-labs',
                title: 'Kali Linux Security Labs',
                subtitle: 'Ethical Hacking Practice',
                description: 'Explored Kali Linux environments and researched keylogging mechanisms with defensive security countermeasures in controlled lab settings.',
                tech: ['Kali Linux', 'Ethical Hacking', 'Security'],
                image: 'assets/projects/kali-labs.jpg'
            }
        ]
    },

    // ============================================
    // WALLPAPERS - 10 WALLPAPERS
    // ============================================
    wallpapers: [
        // Original 4
        {
            id: 'xp',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p1.jfif',
            style: 'xp'
        },
        {
            id: 'luna',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p2.jfif',
            style: 'luna'
        },
        {
            id: 'dark',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p3.jfif',
            style: 'dark'
        },
        {
            id: 'purple',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p5.jfif',
            style: 'purple'
        },
        // 6 New Wallpapers
        {
            id: 'nature',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p4.jfif',
            style: 'nature'
        },
        {
            id: 'ocean',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/w2.jfif',
            style: 'ocean'
        },
        {
            id: 'sunset',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/w3.jfif',
            style: 'sunset'
        },
        {
            id: 'forest',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p6.jfif',
            style: 'forest'
        },
        {
            id: 'city',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p7.jfif',
            style: 'city'
        },
        {
            id: 'abstract',
            name: '𝜗ৎ',
            file: 'assets/wallpapers/p8.jfif',
            style: 'abstract'
        }
    ],

    // ============================================
    // RESUME
    // ============================================
    resume: {
        experience: [
            {
                title: 'Graphic Designer',
                company: 'Freelance / Student Designer',
                period: '2023 - Present',
                description: 'Designed social media posts, logos, branding materials, and promotional content using Canva and Figma. Created visual identities through typography, color palettes, and branding concepts; collaborated with clients to deliver professional digital content.'
            },
            {
                title: 'Front-End Web Designer & Developer',
                company: 'Freelance',
                period: '2024 - Present',
                description: 'Designed and developed responsive websites with modern, user-friendly interfaces using HTML, CSS, and React. Created UI/UX prototypes in Figma; implemented responsive layouts following modern web design principles.'
            },
            {
                title: 'Cybersecurity Training & Practical Experience',
                company: 'Self-Study / Lab Work',
                period: '2024 - Present',
                description: 'Conducted phishing simulations using GoPhish to study social engineering vectors and user security awareness. Explored Kali Linux environments; researched keylogging mechanisms and defensive security countermeasures in lab settings.'
            }
        ],
        education: [
            {
                degree: 'Bachelor of Science in Computer Science (Ongoing)',
                institution: 'Ibadat International University',
                period: '2023 - 2027',
                description: '7th Semester Student. Relevant Coursework: Information Security, Data Structures, OOP, Web Technologies, AI'
            }
        ],
        additional: {
            languages: ['English', 'Urdu'],
            interests: ['Information Security', 'Ethical Hacking', 'Digital Forensics', 'Web Development', 'Graphic Design']
        }
    }
};

console.log('Data loaded successfully!');
console.log('📚 Wallpapers available:', PORTFOLIO_DATA.wallpapers.length);
console.log('🎵 : Dua Ahad, Hadeese Kisa, Gule e Narjis');