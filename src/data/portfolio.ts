export const contentReadiness: 'draft' | 'ready' = 'ready';
export const profile = {
  name: 'Mohammed Aimman',
  role: 'Forward Deployed Engineering Intern',
  specialty: 'AI Application Developer',
  intro: 'Building intelligent systems for real-world problems.',
  email: 'mhmdaimman01@gmail.com',
  github: 'https://github.com/MhmdAimman',
  linkedin: 'https://linkedin.com/in/mohammed-aimman-709508289',
  resume: '/resume.pdf',
  portrait: '/mohammed-aimman.jpg',
  portraitAlt: 'Mohammed Aimman in a navy suit and tie',
  location: 'Trichy, India',
  about: [
    'I build full-stack applications and explore how machine learning and AI agents can help people get things done.',
    'I like to start with the person using the software. What information do they need? Where do they lose time? Those questions guide what I prototype and how I test it.',
  ],
};
export const sections = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
export const experience = [
  {
    role: profile.role,
    dates: 'March 2026 – Present',
    endYear: null,
    summary:
      'I build full-stack prototypes, experiment with retrieval and AI agents, and test how reliably applications handle real requests.',
    tasks: [
      'Translate practical requirements into full-stack prototypes and test AI features against the intended workflow.',
      'Experiment with document retrieval and tool-using agents to bring relevant context into model responses.',
      'Support AI evaluation by comparing outputs, tracing model behavior and investigating reliability issues.',
      'Connect Python services, APIs and data pipelines to automate repeatable tasks.',
    ],
  },
  {
    role: 'Data Science and Analytics Intern',
    organization: 'Alchronix',
    dates: 'July – August 2024',
    endYear: 2024,
    summary:
      'I built a Python model to classify movie reviews by sentiment, from cleaning the text to evaluating predictions.',
    tasks: [
      'Cleaned and prepared movie reviews with Python and Pandas for sentiment classification.',
      'Explored the review data and visualized patterns with Matplotlib.',
      'Built and evaluated a sentiment analysis model using Scikit-learn.',
    ],
  },
];
export const education = [
  {
    degree: 'Master of Computer Applications',
    school: 'University College of Engineering, BIT Campus, Anna University, Tiruchirappalli',
    dates: '2024 – 2026',
    endYear: 2026,
    cgpa: '7.8',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'Jamal Mohamed College (Autonomous), Tiruchirappalli',
    dates: '2021 – 2024',
    endYear: 2024,
    cgpa: '8.1',
  },
];
export const skills = [
  {
    group: 'Artificial Intelligence',
    items: [
      ['Machine Learning', 'Train and evaluate models that make predictions from patterns in data.'],
      [
        'Retrieval-Augmented Generation',
        'Retrieve relevant documents and use them to ground a model’s answer.',
        'RAG',
      ],
      ['AI Agents', 'Connect models to tools so they can carry out multi-step tasks.'],
      [
        'ReAct Architecture',
        'Alternate planning and tool use, adapting the next action to each result.',
        'ReAct',
      ],
      ['LLM Orchestration', 'Route requests between models, tools and application services.', 'LLM flows'],
      ['Prompt Engineering', 'Define instructions, context and examples for a consistent output format.'],
      ['AI Evaluation', 'Use repeatable test cases to compare model outputs and catch regressions.'],
    ],
  },
  {
    group: 'Software Development',
    items: [
      ['Python', 'Build data pipelines, model experiments and backend services.'],
      ['FastAPI', 'Define typed API endpoints with input validation and generated documentation.'],
      ['Flask', 'Prototype Python web services and connect routes to application logic.'],
      ['React.js', 'Build reusable UI components that respond to changing data.'],
      [
        'Android Development',
        'Design mobile screens and connect them to local storage and APIs.',
        'Android',
      ],
      ['Java', 'Organize Android application logic into testable classes.'],
      ['REST APIs', 'Design resource endpoints and consistent responses for client applications.'],
    ],
  },
  {
    group: 'Databases and Infrastructure',
    items: [
      ['PostgreSQL', 'Model relationships and use transactions to keep updates consistent.'],
      ['MySQL', 'Store and query structured records such as bookings and availability.'],
      ['Vector Databases', 'Search embeddings to find semantically related content.'],
      ['Pinecone', 'Index embeddings and filter search results using metadata.'],
      ['Supabase', 'Connect client applications to managed Postgres and authentication services.'],
    ],
  },
  {
    group: 'AI Observability',
    items: [
      ['Braintrust', 'Compare experiment runs using datasets, traces and evaluation scores.'],
      ['LLM Tracing', 'Inspect the sequence of model calls and tool responses behind an answer.'],
      ['Evaluation Pipelines', 'Run repeatable quality checks whenever an AI workflow changes.'],
    ],
  },
  {
    group: 'Professional Skills',
    items: [
      ['Communication', 'Explain engineering decisions in terms of the people and problems they affect.'],
      ['Teamwork', 'Coordinate interfaces, share context and review work with teammates.'],
      ['Leadership', 'Clarify priorities and help a team agree on the next step.'],
      ['Problem Solving', 'Break a difficult issue into smaller questions that can be tested.'],
      ['Rapport Building', 'Listen closely and build trust through clear, consistent follow-up.'],
    ],
  },
];
export const projects = [
  {
    slug: 'book-my-cook',
    title: 'Book My Cook',
    status: 'Academic project · Under development',
    summary:
      'A proposed booking platform for finding local cooks, comparing catering services and tracking requests in one place.',
    subtitle: 'An online catering and contract cooking service application',
    problem:
      'Finding a reliable cook often means asking for referrals, calling several providers and coordinating through an intermediary. Customers have little visibility into availability or booking progress, and both sides have to reconstruct past requests from messages.',
    solution:
      'Bring catering, home contract cooking and event services into one platform. Customers could search nearby providers, request a date and follow the booking. Providers could manage their listings and respond from the same record.',
    stack: [
      'Android · Java & XML',
      'React.js',
      'Python · Flask / FastAPI',
      'MySQL',
      'Scikit-learn',
      'REST API',
      'JSON',
      'Google Maps API',
      'Retrofit / Volley',
      'AndroidX',
      'Google Stitch',
      'Post-quantum cryptography · proposed',
    ],
    screenshots: [] as { src: string; alt: string }[],
  },
  {
    slug: 'focuslock',
    title: 'FocusLock',
    status: 'Personal project · Prototype',
    summary:
      'An Android digital wellbeing prototype for setting app limits and keeping essential tools within reach.',
    subtitle: 'A digital wellbeing prototype for Android',
    problem:
      'A quick check of a distracting app can turn into a long interruption. Blocking every app also puts useful tools out of reach.',
    solution:
      'Let people choose which apps stay available and how much time they want to spend in others. When a limit is reached, FocusLock would interrupt access and show when the allowance resets.',
    stack: ['Android', 'Usage limits', 'Allowed applications', 'Distraction management'],
    screenshots: [] as { src: string; alt: string }[],
  },
];
export const workflows = [
  {
    label: 'Customer',
    steps: [
      [
        'Find a service',
        'Register, sign in and browse nearby cooks and caterers by location and availability.',
      ],
      ['Request a booking', 'Choose the service type, date, location and duration, then send the request.'],
      ['Follow progress', 'Receive status updates, review past bookings and see personalized suggestions.'],
    ],
  },
  {
    label: 'Service provider',
    steps: [
      ['Publish services', 'Create an account, sign in and manage service listings and available dates.'],
      ['Review requests', 'Check each booking against the schedule, then accept or decline it.'],
      ['Keep records', 'Update the service status and retain a history of bookings.'],
    ],
  },
];
export const architecture = [
  [
    'Android app / React web platform',
    'Customers and providers would use mobile or web screens to search, book and manage services.',
  ],
  [
    'Python REST API',
    'Flask or FastAPI would validate JSON requests and coordinate calls between clients and services.',
  ],
  [
    'Authentication & booking management',
    'Verify account access, check availability and manage booking state changes for both roles.',
  ],
  [
    'MySQL database',
    'Store accounts, service listings, availability and booking history in related tables.',
  ],
  [
    'Google Maps API',
    'Support location-based searches and help customers identify nearby service providers.',
  ],
  [
    'ML recommendation engine',
    'Use Python and Scikit-learn to analyze preferences and past bookings and suggest relevant services.',
  ],
  [
    'Post-quantum security layer',
    'A proposed enhancement to explore post-quantum cryptography for protecting communications. Implementation, review and testing remain future work.',
  ],
];

export const resume = {
  summary:
    'AI application developer with a background in data analysis and full-stack prototyping. My work focuses on retrieval, agent workflows and evaluating how well AI applications respond to real requests.',
  projectDetails: [
    {
      title: projects[0].title,
      status: projects[0].status,
      tools: 'Proposed stack · Android (Java, XML), React.js, Python, MySQL, Scikit-learn, Google Maps API',
      points: [
        'Designing a shared booking flow for catering and home cooking. Customers would search nearby providers, specify a date and duration, and follow a request through completion.',
        'The proposed provider workflow covers service listings, availability, booking decisions and status updates. A Python REST API would connect both clients to a shared MySQL booking history.',
        'The planned recommendation feature would use preferences and past bookings to rank services.',
      ],
    },
    {
      title: projects[1].title,
      status: projects[1].status,
      tools: 'Android · Digital wellbeing',
      points: [
        'Exploring per-app time limits and an allowed-app list so users can reduce distractions while keeping essential tools available.',
        'The proposed Android workflow compares usage with daily limits and prompts the user when time runs out. Permission handling and enforcement still need device testing.',
      ],
    },
    {
      title: 'AI Resume Critiquer',
      tools: 'Python · Streamlit · Natural language processing · Scikit-learn',
      points: [
        'Built an interactive résumé review tool that extracts keywords and highlights gaps between a résumé and a target role.',
        'Presented suggestions for content, structure and applicant tracking system compatibility through a Streamlit interface.',
      ],
    },
    {
      title: 'Library Management System',
      tools: 'Python · MySQL',
      points: [
        'Developed a database-backed catalog for books, journals and multimedia with tools to create, search, edit and delete records.',
      ],
    },
  ],
  milestones: [
    ['Finance Committee Chairman', 'VARIT 2K24, Jamal Mohamed College'],
    ['Best Performer, Titan LeAP', 'Naandi Foundation · 36-hour program'],
    ['Generative AI Mastery Workshop', 'NxtWave & OpenAI Academy · 8 hours'],
  ],
};
