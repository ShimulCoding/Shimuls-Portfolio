// All text on the site lives here. Edit this file to update the site.

export const person = {
  name: 'Shimul Chowdhury',
  email: 'shimulc17@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shimul-chowdhury-cse' },
    { label: 'GitHub', href: 'https://github.com/ShimulCoding' },
    { label: 'Codeforces', href: 'https://codeforces.com/profile/shimulc17' },
  ],
};

export const intro = {
  question: ['Two people speak at once.', 'Can a computer tell them apart?'],
  about: [
    'I’m Shimul Chowdhury, a final-trimester Computer Science and Engineering student at Metropolitan University, Sylhet. That question is behind my undergraduate thesis, which studies overlapping voices in Bangladeshi Bengali.',
    'I also like explaining how things work. I have tutored school students since 2018, and I want to build a career in teaching and research.',
  ],
  facts: [
    ['CGPA', '3.93 out of 4.00, after 139 of 154 credits'],
    ['Vice Chancellor Scholarship', '2025 and 2026'],
    ['Based in', 'Sylhet, Bangladesh'],
  ],
};

export const teaching = {
  approach:
    'I start with why a topic is needed, then show how it works inside, and connect it to what the student already knows. The aim is that they can picture the idea, and understand it.',
  experience: [
    {
      title: 'Private tutor, Classes 6–10',
      when: '2018 to present',
      text: 'Physics, Chemistry and Mathematics, one-to-one and in small groups. 15 to 20 students so far.',
    },
    {
      title: 'Peer tutor (informal), Department of CSE',
      when: '2023 to 2025',
      text: 'Review sessions for classmates before examinations in core CSE courses.',
    },
  ],
  coursesNote: 'Courses I am prepared to teach. I earned an A+ in each of them.',
  courses: [
    'Structured Programming',
    'Data Structure',
    'Algorithm Design and Analysis',
    'Object Oriented Programming',
    'Computer Organization and Architecture',
    'Operating System',
    'Theory of Computation',
    'Compiler Construction',
    'Artificial Intelligence',
    'Machine Learning',
  ],
  slidesNote: 'Slides I made for Numerical Methods coursework',
  slides: [
    { label: 'Newton–Raphson', href: 'https://docs.google.com/presentation/d/13YqU0_A7OupknJ7j8vJYg3YQrDvmiCDYV9VW8KgITus' },
    { label: 'Bisection', href: 'https://docs.google.com/presentation/d/1Cl0RMn9Cq40pEFprlN9HtJQrucKzaE9P1bvpg40V5sI' },
    { label: 'Fixed point iteration', href: 'https://docs.google.com/presentation/d/1i9jxc2E_vhzFtnJ6IVEi8IMel5vR65hmzRDaFUqCo3E' },
    { label: 'Regula falsi', href: 'https://docs.google.com/presentation/d/1r5OxcWZyK5us-9dNTl5Umbujev78xVsPlRyhVSVaXog' },
    { label: 'All four in one deck', href: 'https://docs.google.com/presentation/d/1_5P-0IH_1YH53O3t2ifAqJLmW1ky2JLL4fIMcqgbboY' },
  ],
};

export const research = {
  thesisTitle:
    'Separating Overlapping Bangladeshi Bengali Speech: A Comparison of Classical and STFT-Based Deep Learning Methods on Simulated, Loudspeaker-Replayed and Live Recordings',
  supervisor: 'Undergraduate thesis in progress, supervised by Ruhul Amin, Senior Lecturer, Department of CSE',
  why:
    'Most separation methods are tested on mixtures made by a computer. My review of 77 sources found no real-room test in Bangladeshi Bengali.',
  plan:
    'I will compare classical methods (FastICA, AuxIVA, ILRMA) with a lightweight deep learning model on the same speech in three forms: simulated, replayed through loudspeakers and spoken live. The comparison uses the scale-invariant signal-to-distortion ratio (SI-SDR).',
  done: ['Literature review', 'Study design', 'Pilot reproduction of my supervisor’s published FastICA experiments'],
  next: ['Bengali recordings', 'Model training', 'Writing'],
  paper: {
    title:
      'Context-Aware and Disturbance-Informed Short-Term Load Forecasting: A Comparative Study Using Boosting and Hybrid Models',
    authors: 'C. Dhor, G. M. Naeem, S. Chowdhury, M. J. N. Talukder, A. Dey, G. D. Dipro and M. M. Hasan',
    venue:
      'Conference abstract, presented online at EFAST 2026, Pabna University of Science and Technology, 27–28 June 2026. Proceedings pp. 187–188.',
    finding:
      'Forecasting electricity demand in Bangladesh. Hour-specific boosted-tree models reduced error (MAPE) from about 3.37% to 2.1–2.3%.',
  },
};

export const projects = [
  {
    title: 'Alpona Studio',
    team: 'Two-member project with Gobindo Debnath Dipro, 2026',
    what:
      'A drawing studio for alpona, the traditional Bengali floor art, where a few strokes repeat around a centre to form a full design. It has browser and desktop versions and 110 automated tests.',
    part:
      'In TypeScript and C++, I wrote the code that draws lines and circles, fills shapes, and shows the design on a 3D floor with depth and lighting.',
    links: [
      { label: 'Open Alpona Studio', href: 'https://shimulcoding.github.io/Alphona/' },
      { label: 'Source code', href: 'https://github.com/ShimulCoding/Alphona' },
    ],
  },
  {
    title: 'MU CSE Financial Transparency Platform',
    team: 'Two-member course project, 2026',
    what:
      'A web system designed to show students how event money is collected and spent, from registration and budgets to a reconciled public summary. Built with Next.js, Express and PostgreSQL.',
    part:
      'I built two-step sign-in for privileged accounts, virus scanning of uploaded files, protection against duplicate financial entries, and PDF financial summaries.',
    links: [{ label: 'Source code', href: 'https://github.com/ShimulCoding/university-project' }],
  },
  {
    title: 'Mini Compiler',
    team: 'Four-member project, Team Chonnochara, 2026',
    what:
      'Translates programs in a small language into three-address code, an intermediate form used inside compilers, and reports errors with line numbers. Written in C11 with Flex and Bison.',
    part:
      'I defined the language rules and grammar, built the symbol table that tracks the type and scope of each variable, and joined the compiler stages into one command.',
    links: [
      { label: 'Source code', href: 'https://github.com/ShimulCoding/Compiler-Construction-Lab-Project-Team_Chonnochara' },
    ],
  },
];

export const background = [
  {
    heading: 'Education',
    rows: [
      ['2023 to present', 'B.Sc. Engineering in Computer Science and Engineering', 'Metropolitan University, Sylhet. CGPA 3.93/4.00, with A+ in 38 of 40 CSE courses. Expected completion: 2027.'],
      ['2021', 'Higher Secondary Certificate, Science', 'Shahid Syed Nazrul Islam College, Mymensingh. GPA 5.00/5.00.'],
      ['2019', 'Secondary School Certificate, Science', 'Atharabari M. C. High School, Mymensingh. GPA 5.00/5.00.'],
    ],
  },
  {
    heading: 'Honours',
    rows: [
      ['2026', 'Vice Chancellor Scholarship for Academic Excellence', 'For the Summer 2025, Autumn 2025 and Spring 2026 trimesters.'],
      ['2025', 'Vice Chancellor Scholarship for Academic Excellence', 'For the Summer 2024 and Spring 2025 trimesters.'],
      ['2025', 'Winner, Selection Round, ICT Olympiad Bangladesh, Season 2', ''],
    ],
  },
  {
    heading: 'Service',
    rows: [
      ['2026 to present', 'Commandant (Communication and Signal), MU Disaster Response Unit', 'Supervising a student survey of campus preparedness for earthquake, fire and flood.'],
      ['2025', 'Deputy Commandant (Finance), MU Disaster Response Unit', 'Kept the unit’s accounts, including flood relief and winter clothing drives.'],
      ['2025 to 2026', 'Assistant Treasurer, MU CSE Society', 'Financial records, event planning and budgets, including MU CSE Fest 2026.'],
      ['2026 to present', 'Assistant, Centre for Strategy and Policy Innovation', 'Research support, data collection and stakeholder work, as assigned.'],
      ['2026', 'Ambassador, International Computer Science Competition', 'Promoted the competition and guided students who asked for help with taking part.'],
    ],
  },
  {
    heading: 'Skills',
    rows: [
      ['Programming', 'C, C++, Java, Python, SQL, TypeScript, JavaScript, PHP', ''],
      ['Machine learning', 'scikit-learn, Pandas, NumPy', ''],
      ['Signal processing', 'Independent component analysis (FastICA), STFT', ''],
      ['Tools', 'Git, LaTeX, Linux, Flex and Bison, PostgreSQL, OpenGL', ''],
      ['Certificate', 'CS50’s Introduction to Artificial Intelligence with Python, Harvard University, 2026', ''],
      ['Languages', 'Bengali and English', ''],
    ],
  },
];
