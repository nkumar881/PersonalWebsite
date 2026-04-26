const resumeUrl = `${import.meta.env.BASE_URL}resume/nikhil-kumar-resume.pdf`;

export const portfolio = {
  name: 'Nikhil Kumar',
  title: 'Computer Engineering + Data Science',
  university: 'Iowa State University',
  graduation: 'Spring 2027',
  gpa: '3.97',
  email: 'nkumar88@iastate.edu',
  location: 'Ames, Iowa',
  intro:
    'Computer Engineering major and Data Science minor building systems that span embedded hardware, telecom infrastructure, analytics, and modern web software.',
  about: [
    'Hi, I’m Nikhil Kumar, a Computer Engineering major with a minor in Data Science at Iowa State University, graduating in Spring 2027 with a current GPA of 3.97. I’m passionate about designing scalable systems, leveraging data for impactful decision-making, and exploring AI applications that can transform industries.',
    'My research focuses on integrating the Open5GS open-source telecom core with commercial Ericsson gNB infrastructure under the ARA program, where I work with Dockerized services, Flask APIs, Linux tooling, and network performance analysis.',
    'Outside the lab, I work as a Lead Peer Tutor and serve in multiple student leadership roles, experiences that sharpened my communication, teaching, and execution under pressure.',
  ],
  focusAreas: [
    'Embedded Systems',
    'Systems Software',
    'AI Engineering',
    'Quantitative Research',
    'Networking',
  ],
  stats: [
    { label: 'Graduation', value: 'Spring 2027' },
    { label: 'GPA', value: '3.97' },
    { label: 'Research Track', value: 'ARA + Open5GS' },
  ],
  socialLinks: {
    github: 'https://github.com/nkumar881',
    linkedin: 'https://www.linkedin.com/in/nikhilkumar631/',
    email: 'mailto:nkumar88@iastate.edu',
    resume: resumeUrl,
  },
  experience: [
    {
      role: 'Research Assistant - Network Systems',
      organization: 'Iowa State University / ARA Program',
      period: 'Jan 2025 - Present',
      summary: [
        'Integrated the Open5GS core with a commercial Ericsson gNB across containerized test environments.',
        'Exposed control and operations workflows through Flask APIs and automated deployment and telemetry using Docker and Linux.',
        'Authored documentation and analyses covering network performance, reliability, and deployment behavior.',
      ],
      tech: ['Open5GS', 'Ericsson gNB', 'Docker', 'Flask APIs', 'Linux', 'Networking'],
    },
    {
      role: 'Lead Peer Tutor',
      organization: 'Iowa State University',
      period: 'Aug 2024 - Present',
      summary: [
        'Led tutoring across core computer engineering, programming, and foundational engineering courses including calculus, physics, and chemistry.',
        'Built reusable problem sets and structured learning plans tailored to student progress and course needs.',
      ],
      tech: ['Leadership', 'Mentorship', 'Curriculum Design', 'STEM Tutoring'],
    },
    {
      role: 'Web Developer',
      organization: 'Indian Students Association (ISA)',
      period: 'Feb 2025 - Aug 2025',
      summary: [
        'Designed and maintained the ISA website while aligning implementation with university IT policies.',
        'Delivered responsive UI, content workflows, and analytics support during domain and branding review for the Iowa State rollout.',
      ],
      tech: ['HTML/CSS', 'JavaScript', 'WordPress', 'Accessibility'],
    },
    {
      role: 'Treasurer',
      organization: 'Indian Students Association (ISA)',
      period: 'Aug 2025 - Present',
      summary: [
        'Managed budgets, reimbursements, and vendor payments in line with university process requirements.',
        'Built lightweight dashboards to track spending, event costs, and future budget forecasts.',
      ],
      tech: ['Budgeting', 'Reporting', 'Forecasting', 'Operations'],
    },
    {
      role: 'CELT Session Recorder',
      organization: 'Iowa State University CELT',
      period: 'Jan 2025 - May 2025',
      summary: [
        'Worked directly with professors to record and troubleshoot live lectures.',
        'Edited lecture recordings to ensure clean delivery to university channels.',
      ],
      tech: ['Troubleshooting', 'Video Editing', 'Session Recording'],
    },
  ],
  projects: [
    {
      title: 'Cynance',
      subtitle: 'COMS 309',
      description:
        'AI-driven financial management for students with budgeting workflows, predictive analytics, and personalized financial guidance.',
      tags: ['Python', 'AI', 'Finance', 'Student Product'],
      github: 'https://github.com/nkumar881/Cynance',
      imageLabel: 'AI budgeting dashboard concept',
    },
    {
      title: 'Embedded Systems Robot',
      subtitle: 'CPRE 288',
      description:
        'Manual and autonomous robot designed to navigate under vehicles and diagnose mechanical issues using sensors, microcontrollers, and C.',
      tags: ['Embedded Systems', 'C', 'Sensors', 'Autonomy'],
      github: 'https://github.com/nkumar881/FinalProject',
      imageLabel: 'Autonomous robot schematic',
    },
    {
      title: 'ISA Website',
      subtitle: 'Indian Students Association',
      description:
        'Responsive organizational website with backend integration and university-compliant content delivery.',
      tags: ['React/UI', 'Backend Integration', 'Student Org'],
      demo: 'https://github.com/nikhil/isa-website',
      github: 'https://github.com/nikhil/isa-website',
      imageLabel: 'Campus organization website mockup',
    },
    {
      title: 'Vent',
      subtitle: 'Custom Programming Language',
      description:
        'Collaborative language project in Go featuring an interpreter, compiler, arrays, functions, and reference-counting garbage collection.',
      tags: ['Go', 'Compiler Design', 'Language Runtime'],
      github: 'https://github.com/lazyLegend05/vent',
      imageLabel: 'Programming language compiler terminal',
    },
    {
      title: 'Weather Analysis on LoRa',
      description:
        'Research-driven analysis of how humidity, wind, rain, and snow impact LoRa network performance using correlation and regression models.',
      tags: ['LoRa', 'Data Science', 'Networking', 'Research'],
      github: 'https://github.com/nkumar881/LORA',
      imageLabel: 'LoRa weather telemetry map',
    },
    {
      title: 'Task List',
      description:
        'Task management application built with Streamlit to track daily priorities and simplify lightweight planning.',
      tags: ['Python', 'Streamlit', 'Productivity'],
      github: 'https://github.com/nkumar881/TaskList',
      imageLabel: 'Productivity app preview',
    },
    {
      title: 'Stock Price Predictor',
      description:
        'Regression-based forecasting app for stock price trends built with Python, scikit-learn, and yfinance.',
      tags: ['Python', 'ML', 'Time Series', 'Finance'],
      github: 'https://github.com/nikhil/stock-price-predictor',
      imageLabel: 'Stock trend analysis chart',
    },
    {
      title: 'DS4 Controller Projects',
      subtitle: 'CPRE 185',
      description:
        'Interactive controller-driven applications exploring input handling, sensors, and real-time system responses.',
      tags: ['Controllers', 'Real-Time Systems', 'Input Handling'],
      github: 'https://github.com/nikhil/ds4-projects',
      imageLabel: 'Controller input visualization',
    },
  ],
  skillGroups: [
    {
      title: 'Languages',
      items: ['Python', 'Java', 'C', 'C++', 'SQL', 'MongoDB', 'Cypher', 'Bash'],
    },
    {
      title: 'Frameworks & Libraries',
      items: ['Spring Boot', 'Flask', 'React', 'Node.js', 'JUnit', 'REST APIs'],
    },
    {
      title: 'Developer Tools',
      items: ['Docker', 'Linux', 'Git', 'GitHub', 'GitLab', 'CLI', 'VS Code', 'IntelliJ'],
    },
    {
      title: 'Cloud & Delivery',
      items: ['Google Cloud', 'CI/CD', 'Unit Testing', 'OOP', 'Agile'],
    },
  ],
  coursework: [
    'Data Structures & Algorithms',
    'Algorithms',
    'Computer Architecture',
    'Embedded Systems',
    'Electric Circuits and Systems',
  ],
};
