/**
 * chatbot.js - NLP simulated terminal chat logic.
 * Creates an interactive shell emulator mapping queries to Ojeswani's profile dataset.
 */

document.addEventListener('DOMContentLoaded', () => {
    initChatbot();
});

function initChatbot() {
    const terminalScreen = document.getElementById('terminal-screen');
    const terminalForm = document.getElementById('terminal-form');
    const terminalInput = document.getElementById('terminal-input');
    const presetBtns = document.querySelectorAll('.preset-btn');
    
    if (!terminalScreen || !terminalForm || !terminalInput) return;
    
    // Command response datasets
    const responses = {
        about: {
            intent: 'GET_DEVELOPER_BIO',
            confidence: 0.994,
            text: [
                "Ithamraju Ojeswani is an analytical and forward-thinking Data Analyst & AI Full Stack Developer.",
                "Currently completing a B.Tech in Information Technology (2026) at Vasireddy Venkatadri Institute of Technology (8.5 CGPA).",
                "She possesses a unique cross-disciplinary skill set spanning machine learning modeling, statistical analysis, and full-stack web application development.",
                "Her mission is to leverage data insights and NLP to engineer smart, user-first tools that automate decision pipelines."
            ]
        },
        skills: {
            intent: 'QUERY_SKILLS_INVENTORY',
            confidence: 0.987,
            text: [
                "SYSTEM TECHNICAL STACK DIRECTORY:",
                "--------------------------------------------------",
                "• LANGUAGES: Python, SQL (MySQL, MongoDB), Java, C",
                "• FRONTEND: HTML5, CSS3, JavaScript (ES6+), React.js",
                "• BACKEND: FastAPI, Flask RESTful APIs",
                "• ANALYTICS: Power BI, Tableau, Excel, Pandas, NumPy",
                "• DATA SCIENCE: Scikit-learn, SeaBorn, Matplotlib, Probability & Stats",
                "• ML / AI: Machine Learning algorithms, XGBoost, Deep Learning, NLP"
            ]
        },
        projects: {
            intent: 'RETRIEVE_PORTFOLIO_PROJECTS',
            confidence: 0.991,
            text: [
                "FEATURED APPLICATIONS LOGGED:",
                "--------------------------------------------------",
                "1. Smart Notes Generator Using AI & NLP",
                "   - Automatically generates structured notes summaries, study flashcards, and MCQs from raw textbooks.",
                "   - Tech: Python, NLP processing libraries, HTML, CSS, JavaScript.",
                "2. EduPredict — Student Performance Prediction System",
                "   - Employs an XGBoost classifier (95.4% accuracy) to identify students in high-risk failure zones.",
                "   - Tech: Python, FastAPI, React.js, Scikit-learn, Pandas.",
                "   - Features: Personalized study logs and educator analytics dashboards."
            ]
        },
        timeline: {
            intent: 'GET_ACADEMIC_PROFESSIONAL_TIMELINE',
            confidence: 0.978,
            text: [
                "SYSTEM CHRONOLOGICAL LOGS:",
                "--------------------------------------------------",
                "• [2026] Vasireddy Venkatadri Institute of Technology",
                "  B.Tech in IT | Graduating Class of 2026 | CGPA: 8.5 / 10",
                "• [2026] Vangrove Tech Private Ltd. (3 Months)",
                "  Junior Analyst Intern | Worked on Python data cleanup, database queries, and Power BI dashboards.",
                "• ACCREDITED VERIFIED CREDENTIALS:",
                "  1. SQL and Relational Databases 101 — Cognitive Class",
                "  2. Intro to Generative AI Studio — SkillUp",
                "  3. Zero Trust Cloud Security Virtual Internship — Zscaler",
                "  4. AI-ML Virtual Internship — Eduskills"
            ]
        },
        resume: {
            intent: 'DOWNLOAD_RESUME_CV',
            confidence: 0.999,
            text: [
                "RESUME PAYLOAD READY:",
                "--------------------------------------------------",
                "You can access and download Ithamraju Ojeswani's CV via Google Drive:",
                "👉 LINK: https://drive.google.com/file/d/18vtBoZlAanMWB4HHAZejjz_i9TJnbeD5/view?usp=sharing",
                "Note: A direct download link is also available on the top bar of this dashboard."
            ]
        },
        contact: {
            intent: 'GET_COMMUNICATION_CHANNELS',
            confidence: 0.995,
            text: [
                "SYS CHANNELS DETECTED:",
                "--------------------------------------------------",
                "• Primary Email: iojeswini@gmail.com",
                "• Mobile Hotline: +91 6303720995",
                "• LinkedIn Node: linkedin.com/in/ithamraju-ojeswani-25b99a269",
                "• GitHub Repos: github.com/ojeswini1205",
                "• HQ Base: Hyderabad, KPHB Road Number 1, Pin 500072, India."
            ]
        },
        unknown: {
            intent: 'UNKNOWN_FALLBACK',
            confidence: 0.000,
            text: [
                "Sorry, my classification confidence threshold was too low for that query.",
                "Please specify one of the preset system terminal commands:",
                "👉 /about, /skills, /projects, /timeline, /resume, /contact"
            ]
        }
    };
    
    // Bind click events to quick buttons
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const command = btn.getAttribute('data-cmd');
            executeCommand(command);
        });
    });
    
    // Form submission
    terminalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawInput = terminalInput.value.trim();
        if (!rawInput) return;
        
        terminalInput.value = '';
        executeCommand(rawInput);
    });
    
    function executeCommand(input) {
        // Output User Line
        printLine(`user@ojeswani:~$ ${input}`, 'text-primary');
        
        // Analyze Input Intent (basic classification matching keywords)
        const cleanInput = input.toLowerCase();
        let key = 'unknown';
        
        if (cleanInput.startsWith('/') || cleanInput.includes('cmd')) {
            // Command direct matching
            const cmd = cleanInput.replace('/', '');
            if (responses[cmd]) {
                key = cmd;
            }
        } else {
            // Keyword vector matching logic
            if (matchKeywords(cleanInput, ['who', 'about', 'bio', 'intro', 'ojeswani', 'name'])) {
                key = 'about';
            } else if (matchKeywords(cleanInput, ['skills', 'skill', 'language', 'python', 'java', 'sql', 'stack', 'code'])) {
                key = 'skills';
            } else if (matchKeywords(cleanInput, ['project', 'projects', 'work', 'build', 'notes', 'predict'])) {
                key = 'projects';
            } else if (matchKeywords(cleanInput, ['timeline', 'experience', 'intern', 'education', 'college', 'vvit', 'vangrove', 'degree'])) {
                key = 'timeline';
            } else if (matchKeywords(cleanInput, ['resume', 'cv', 'download', 'pdf'])) {
                key = 'resume';
            } else if (matchKeywords(cleanInput, ['contact', 'email', 'phone', 'mail', 'phone', 'hire'])) {
                key = 'contact';
            }
        }
        
        const response = responses[key];
        
        // Print classifier processing tags to highlight NLP profile
        setTimeout(() => {
            printLine(`[Classification Result: Intent=${response.intent} | Confidence=${response.confidence}]`, 'text-muted');
            
            setTimeout(() => {
                // Print response lines sequentially with a minor delay
                printLinesSequentially(response.text, 0);
            }, 300);
        }, 200);
    }
    
    function matchKeywords(input, keywords) {
        return keywords.some(keyword => input.includes(keyword));
    }
    
    function printLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.textContent = text;
        terminalScreen.appendChild(line);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }
    
    function printLinesSequentially(linesArray, index) {
        if (index >= linesArray.length) return;
        
        const lineText = linesArray[index];
        const line = document.createElement('div');
        line.className = 'terminal-line';
        
        // Highlight headers or links
        if (lineText.includes('SYSTEM') || lineText.includes('LOGS:') || lineText.includes('READY:') || lineText.includes('CHANNELS:')) {
            line.classList.add('text-accent');
        } else if (lineText.includes('👉 LINK:') || lineText.includes('iojeswini@gmail.com') || lineText.includes('linkedin.com')) {
            // Style links nicely
            line.classList.add('text-info');
        }
        
        terminalScreen.appendChild(line);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
        
        // Custom typewriter effect for this specific line
        let charIndex = 0;
        const speed = 12; // ms per character
        
        function typeChar() {
            if (charIndex < lineText.length) {
                line.textContent += lineText.charAt(charIndex);
                charIndex++;
                terminalScreen.scrollTop = terminalScreen.scrollHeight;
                setTimeout(typeChar, speed);
            } else {
                // Finished typing this line, proceed to next
                setTimeout(() => {
                    printLinesSequentially(linesArray, index + 1);
                }, 100);
            }
        }
        
        typeChar();
    }
}
