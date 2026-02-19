export const SKILL_LIBRARY = {
    coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
    languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'],
    web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
    data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
    cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest']
};

export const extractSkills = (text) => {
    const extracted = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };
    const lowerText = text.toLowerCase();

    let foundAny = false;
    Object.entries(SKILL_LIBRARY).forEach(([category, skills]) => {
        skills.forEach(skill => {
            const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`\\b${escaped}\\b`, 'i');
            if (regex.test(lowerText)) {
                extracted[category].push(skill);
                foundAny = true;
            }
        });
    });

    if (!foundAny) {
        extracted.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    return extracted;
};

export const calculateBaseScore = (data) => {
    let score = 35;
    const categoriesPresent = Object.values(data.extractedSkills).filter(arr => (arr || []).length > 0).length;
    score += Math.min(categoriesPresent * 5, 30);
    if (data.company && data.company.trim()) score += 10;
    if (data.role && data.role.trim()) score += 10;
    if (data.jdText && data.jdText.length > 800) score += 10;
    return Math.min(score, 100);
};

export const getCompanyIntel = (companyName, jdText) => {
    const list = ['amazon', 'google', 'microsoft', 'meta', 'apple', 'netflix', 'tcs', 'infosys', 'wipro', 'hcl', 'cognizant', 'ibm', 'oracle', 'sap', 'accenture'];
    const name = (companyName || "").toLowerCase();

    const isEnterprise = list.some(c => name.includes(c));
    const size = isEnterprise ? 'Enterprise (2000+)' : 'Startup (<200)';

    const industryKeywords = {
        'FinTech': ['finance', 'bank', 'payment', 'trading', 'investment'],
        'E-commerce': ['shopping', 'cart', 'retail', 'marketplace'],
        'SaaS': ['software', 'cloud', 'subscription', 'platform'],
        'Healthcare': ['health', 'medical', 'patient', 'clinic'],
    };

    let industry = 'Technology Services';
    const lowerJD = (jdText || "").toLowerCase();
    for (const [ind, keys] of Object.entries(industryKeywords)) {
        if (keys.some(k => lowerJD.includes(k))) {
            industry = ind;
            break;
        }
    }

    return {
        name: companyName || "Unknown Company",
        size,
        industry,
        isEnterprise,
        focus: isEnterprise
            ? 'Strong emphasis on core DSA, system design fundamentals, and scalable architecture.'
            : 'Focus on rapid problem solving, stack-specific depth, and product-first thinking.'
    };
};

export const getRoundMapping = (intel, skills) => {
    const hasDSA = (skills.coreCS || []).length > 0;

    if (intel.isEnterprise) {
        return [
            { id: 1, title: 'Online Assessment', focus: hasDSA ? 'DSA + Aptitude' : 'Skill-based MCQs', goal: 'Initial screening to filter for logical and coding proficiency.' },
            { id: 2, title: 'Technical Interview I', focus: 'DSA & Core Fundamentals', goal: 'Depth check on data structures, algorithms, and OS/DBMS basics.' },
            { id: 3, title: 'Technical Interview II', focus: 'Project & System Design', goal: 'Evaluating architectural thinking and practical application of skills.' },
            { id: 4, title: 'HR & Leadership', focus: 'Culture & Motivation', goal: 'Assessing fitness for the company values and long-term potential.' }
        ];
    } else {
        return [
            { id: 1, title: 'Practical Coding Round', focus: 'Live Feature Build', goal: 'Evaluating ability to build a working module within time constraints.' },
            { id: 2, title: 'Technical Discussion', focus: 'Stack Depth & Internals', goal: 'In-depth conversation about framework choices and problem-solving approach.' },
            { id: 3, title: 'Culture Fit / Founder Round', focus: 'Product Mindset', goal: 'Ensuring alignment with the startup speed and ownership culture.' }
        ];
    }
};

export const generatePlanAndChecklist = (skills) => {
    const hasWeb = (skills.web || []).length > 0;
    const hasData = (skills.data || []).length > 0;

    const checklist = [
        { roundTitle: 'Round 1: Aptitude / Basics', items: ['Quantitative Aptitude', 'Verbal Reasoning', 'Logical Ability', 'Basic Programming Syntax', 'Project Overview'] },
        { roundTitle: 'Round 2: DSA + Core CS', items: ['Arrays & HashMaps', 'Linked Lists & Stacks', 'Complexity Analysis', 'OS: Process Management', 'DBMS: Normalization'] },
        {
            roundTitle: 'Round 3: Tech Interview',
            items: [
                'In-depth Project Walkthrough',
                hasWeb ? 'Frontend/Backend Architecture' : 'Functional Design',
                'System Design Basics',
                hasData ? 'Database Schema Design' : 'Memory Management',
                'Code Refactoring'
            ]
        },
        { roundTitle: 'Round 4: Managerial / HR', items: ['Behavioral Questions', 'Cultural Fit', 'Salary Expectation', 'Future Aspirations', 'Questions for Interviewer'] }
    ];

    const plan = [
        { day: 'Day 1–2', focus: 'Basics + Core CS', tasks: ['Review OS/DBMS fundamentals', 'Practice core language syntax'] },
        { day: 'Day 3–4', focus: 'DSA + Coding', tasks: ['Solve 5 Medium DSA problems', 'Review patterns: Sliding window, Two pointers'] },
        { day: 'Day 5', focus: 'Project & Resume', tasks: ['Sync resume achievements with JD keywords', 'Prepare project impact metrics'] },
        { day: 'Day 6', focus: 'Mock Interview', tasks: ['Practice specific questions', 'Record and review behavioral answers'] },
        { day: 'Day 7', focus: 'Revision', tasks: ['Quick review of weak areas', 'Relax and mental prep'] }
    ];

    if (hasWeb) {
        plan[0].tasks.push('Review Web Request/Response cycle');
        plan[4].tasks.push('Quick revision of web security (CORS, XSS)');
    }

    return { checklist, plan };
};

export const generateQuestions = (skills) => {
    const allFound = Object.values(skills).flat();
    const questions = [];

    const pool = {
        'SQL': 'Explain indexing and when it helps to optimize query performance.',
        'React': 'Explain state management options in React and when to use Context vs Redux.',
        'DSA': 'How would you optimize search in a sorted dataset? Explain binary search time complexity.',
        'Node.js': 'What is the Event Loop in Node.js and how does it handle concurrency?',
        'DBMS': 'What are ACID properties and why are they important in databases?',
        'Java': 'What is the difference between JDK, JRE, and JVM?',
        'Python': 'Explain the difference between deep copy and shallow copy.',
        'AWS': 'What are the main differences between EC2 and Lambda in terms of scaling?',
        'Docker': 'What is the difference between a Docker Image and a Docker Container?',
        'JavaScript': 'Explain closures and provide a real-world use case.',
        'TypeScript': 'How does TypeScript interfaces differ from types?',
        'OOP': 'Explain Polymorphism with a practical example in your favorite language.',
        'System Design': 'How would you handle horizontal scaling in a high-traffic system?',
        'REST': 'What are the primary HTTP methods and their idempotency?',
    };

    allFound.forEach(skill => {
        if (pool[skill]) questions.push(pool[skill]);
    });

    const defaults = [
        'Tell me about a challenging technical project you worked on.',
        'How do you stay updated with the latest industry trends?',
        'Describe a time you had to debug a complex production issue.',
        'How do you handle conflict in a team environment?'
    ];

    while (questions.length < 10) {
        const q = defaults[questions.length % defaults.length];
        if (!questions.includes(q)) questions.push(q);
        else break;
    }

    return questions.slice(0, 10);
};
