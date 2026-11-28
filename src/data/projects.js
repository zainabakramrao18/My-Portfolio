// ─────────────────────────────────────────────────────────────
// PROJECT REGISTRY
// Add a project = add one object to the array below.
//
// Fields
//   id           unique, kebab-case
//   title        project name
//   category     one of PROJECT_CATEGORIES
//   status       'Completed' | 'In progress' | 'Prototype' | 'Status to be confirmed'
//   description  one or two sentences for the card
//   problem      what problem it tackles
//   solution     how it tackles it
//   tech         array of technologies
//   thumbnail    optional image path inside /public (e.g. 'images/projects/x.webp')
//   githubUrl    optional
//   liveUrl      optional
//   artifactId   optional — links to an entry in artifacts.js ("Try it" button)
//   featured     true → may appear in the homepage highlight row
//   hidden       true → kept in data but not shown on the site
//   experimental true → shows an "Experimental" tag
//   highlights   optional bullet points for the details view
// ─────────────────────────────────────────────────────────────

export const PROJECT_CATEGORIES = [
  'AI',
  'Machine Learning',
  'Data Science',
  'Mathematics',
  'Software Development',
  'Automation',
  'Research',
]

const GH = 'https://github.com/zainabakramrao18'

export const projects = [
  // ── Machine learning & data science ─────────────────────────
  {
    id: 'smart-stock-ai',
    title: 'Smart Stock AI',
    subtitle: 'Decision-tree stockout risk prediction for FMCG inventory',
    category: 'Machine Learning',
    status: 'In progress',
    featured: true,
    description:
      'Predicts which products are at risk of running out of stock, using PepsiCo beverages and snacks as the case study.',
    problem:
      'Stockouts in fast-moving consumer goods cost sales and customer trust, and are often noticed only after shelves are empty.',
    solution:
      'A decision-tree classifier that learns from inventory and demand signals to flag products at risk early, with interpretable rules a manager can read.',
    tech: ['Python', 'Decision Trees', 'pandas'],
  },
  {
    id: 'stock-volatility-app',
    title: 'Stock Volatility Predictor',
    subtitle: 'Web app for forecasting stock volatility',
    category: 'Data Science',
    status: 'In progress',
    description: 'A web application that estimates how volatile a stock is likely to be.',
    problem: 'Investors need a sense of risk, not just price — volatility is the mathematical measure of that risk.',
    solution: 'A web interface that takes market data and returns a volatility estimate.',
    tech: ['Python', 'Web app'],
  },

  // ── AI & agentic AI ─────────────────────────────────────────
  {
    id: 'rag-chatbot',
    title: 'Institutional RAG Chatbot',
    subtitle: 'Retrieval-augmented chatbot with guardrails',
    category: 'AI',
    status: 'Completed',
    featured: true,
    description:
      'A Streamlit chatbot that answers questions from its own document base, running a local Llama 3.1 model with streaming responses.',
    problem: 'General chatbots hallucinate and drift off-topic when people need answers grounded in specific documents.',
    solution:
      'Retrieval-augmented generation: documents are embedded into Chroma, relevant passages are retrieved per question, and institutional guardrails keep answers in scope.',
    tech: ['Python', 'Streamlit', 'LangChain', 'Ollama', 'Llama 3.1', 'Chroma'],
    highlights: ['Local LLM via Ollama — no paid API needed', 'Streaming responses', 'Institutional guardrails'],
  },
  {
    id: 'insight-agent',
    title: 'Insight Agent',
    subtitle: 'Data-to-dashboard AI agent',
    category: 'AI',
    status: 'In progress',
    featured: true,
    experimental: true,
    description: 'An agent that turns a raw dataset into an interactive dashboard. Currently in its Stage 1 MVP.',
    problem: 'Turning a spreadsheet into useful charts takes analysts hours of repetitive work.',
    solution:
      'A LangGraph agent that inspects the data with pandas, decides what is worth showing and builds a Plotly Dash dashboard.',
    tech: ['Python', 'LangChain', 'LangGraph', 'pandas', 'Plotly Dash'],
  },

  // ── Mathematics & financial modeling ────────────────────────
  {
    id: 'gbm-simulation',
    title: 'Stock Price Simulation (GBM)',
    subtitle: 'Geometric Brownian Motion, in the browser',
    category: 'Mathematics',
    status: 'Status to be confirmed',
    artifactId: 'gbm-simulator',
    description: 'Monte Carlo simulation of stock price paths using geometric Brownian motion.',
    problem: 'Stock prices are random, but their randomness has structure that can be modelled.',
    solution: 'Simulate many GBM paths dS = μS dt + σS dW and look at the spread of outcomes.',
    tech: ['JavaScript', 'Canvas', 'Stochastic calculus'],
  },
  {
    id: 'black-scholes',
    title: 'Black–Scholes Options Pricing Calculator',
    category: 'Mathematics',
    status: 'Status to be confirmed',
    artifactId: 'black-scholes',
    description: 'Prices European call and put options and shows the Greeks.',
    problem: 'Option prices depend on volatility, time and rates in a non-obvious way.',
    solution: 'An interactive calculator implementing the closed-form Black–Scholes formula.',
    tech: ['JavaScript', 'Financial mathematics'],
  },

  // ── Web & software development ──────────────────────────────
  {
    id: 'zgdc-caspam-website',
    title: 'ZGDC CASPAM Chapter Website',
    subtitle: 'Zakariyan Google Developer Club, BZU',
    category: 'Software Development',
    status: 'In progress',
    featured: true,
    description:
      'Website for the CASPAM chapter of the Zakariyan Google Developer Club, with a futuristic blue-and-cyan identity and dark/light modes.',
    problem: 'The chapter needed one place to present its events, activities and team.',
    solution: 'A React + TypeScript site with sections for events, activities, team, gallery and a join call-to-action.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide'],
  },
  {
    id: 'sessional-exam-website',
    title: 'Sessional Exam Website',
    category: 'Software Development',
    status: 'Status to be confirmed',
    description: 'A website built around sessional examinations.',
    problem: 'Add the problem this site solves.',
    solution: 'Add how the site works.',
    tech: ['Web'],
  },
  {
    id: 'bank-management',
    title: 'Bank Management System',
    category: 'Software Development',
    status: 'Completed',
    artifactId: 'bank-management',
    githubUrl: `${GH}/Bank-Management-system`,
    description: 'Account creation, deposits, withdrawals, balance checks and loans — with a working in-browser demo.',
    problem: 'Banking operations involve many linked actions that must stay consistent.',
    solution: 'A JavaScript interface that manages accounts, transactions and loan records with validation and notifications.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'daily-brew',
    title: 'Daily Brew',
    subtitle: 'Café website',
    category: 'Software Development',
    status: 'Completed',
    artifactId: 'daily-brew',
    githubUrl: `${GH}/daily-brew`,
    description: 'A multi-page website for a coffee shop: home, menu, about, contact and table booking.',
    problem: 'A small café needs a simple, warm online presence.',
    solution: 'A static multi-page site with a hero, navigation and a book-a-table form.',
    tech: ['HTML', 'CSS'],
  },
  {
    id: 'house-device-system',
    title: 'House Device System',
    subtitle: 'Smart-home simulator',
    category: 'Software Development',
    status: 'Completed',
    githubUrl: `${GH}/house-device-system`,
    description: 'Command-line smart-home simulator to control lights, fans and security cameras.',
    problem: 'Practise modelling real devices with object-oriented design.',
    solution: 'Device classes with shared behaviour (on/off) and specialised settings like brightness, fan speed and recording.',
    tech: ['Python', 'OOP', 'CLI'],
  },
  {
    id: 'to-do-list',
    title: 'To-Do List Manager',
    category: 'Software Development',
    status: 'Completed',
    githubUrl: `${GH}/to-do-list`,
    description: 'Desktop to-do app that adds, deletes and saves tasks between sessions.',
    problem: 'Tasks are lost when a simple app does not persist data.',
    solution: 'A Tkinter interface backed by JSON storage, structured with OOP.',
    tech: ['Python', 'Tkinter', 'JSON'],
  },
  {
    id: 'movie-booking',
    title: 'Movie Booking System',
    category: 'Software Development',
    status: 'Completed',
    githubUrl: `${GH}/Movie_Booking_system`,
    description: 'Console booking system with user accounts, movie listings and seat booking.',
    problem: 'Seat booking must prevent two people taking the same seat.',
    solution: 'Classes for User, Movie, Seat, Theater and BookingSystem with double-booking validation.',
    tech: ['Python', 'OOP'],
  },
  {
    id: 'health-fitness-tracker',
    title: 'Health & Fitness Tracker',
    category: 'Software Development',
    status: 'Completed',
    githubUrl: `${GH}/Health-and-Fitness-Tracker`,
    description: 'Tracks activity, workouts, nutrition and fitness goals.',
    problem: 'Health data is scattered and hard to act on.',
    solution: 'A Python tracker that logs activity and food intake against personal goals.',
    tech: ['Python'],
  },

  // ── Inventory items not yet verified: kept, but hidden ──────
  // Set hidden: false (and fill in details) once each is ready to show.
  ...[
    ['customer-churn', 'Customer Churn Prediction System', 'Machine Learning'],
    ['psx-analytics', 'PSX Data Analysis & Stock Analytics', 'Data Science'],
    ['financial-analytics', 'Financial Data Analytics', 'Data Science'],
    ['dashboards', 'Data Analysis & Dashboard Projects', 'Data Science'],
    ['mathbot', 'MathBot — Algebra & Linear Algebra Tutor', 'AI'],
    ['policypulse', 'PolicyPulse Pakistan — Fiscal & Monetary Policy Observatory', 'AI'],
    ['documind', 'DocuMind AI — Document Intelligence Assistant', 'AI'],
    ['pkm-agent', 'Personal Knowledge Management Agent', 'AI'],
    ['whatsapp-n8n', 'WhatsApp AI Chatbot (n8n)', 'Automation'],
    ['excel-dashboard-agent', 'Excel-to-Dashboard Agent', 'AI'],
    ['crewai-resume', 'CrewAI Resume Screening Agent', 'AI'],
    ['dept-knowledge', 'Department Knowledge Assistant', 'AI'],
    ['text-to-sql', 'Text-to-SQL AI Application', 'AI'],
    ['multan-metro', 'Multan Metro Chatbot', 'AI'],
    ['bi-agent', 'AI Business Intelligence Agent', 'AI'],
    ['automation-experiments', 'AI Automation Experiments', 'Automation'],
    ['var-simulator', 'Portfolio Value at Risk Simulator', 'Mathematics'],
    ['expected-shortfall', 'Expected Shortfall Analysis', 'Mathematics'],
    ['stochastic-finance', 'Stochastic Finance Simulations', 'Mathematics'],
    ['optimization', 'Mathematical Optimization Experiments', 'Research'],
  ].map(([id, title, category]) => ({
    id,
    title,
    category,
    status: 'Status to be confirmed',
    hidden: true,
    description: 'Details to be added.',
    tech: [],
  })),
]
