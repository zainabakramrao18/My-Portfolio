// ─────────────────────────────────────────────────────────────
// ARTIFACT REGISTRY — things visitors can open and use.
//
// To add an artifact:
//   1. Put its files in  public/artifacts/<id>/   (entry file: index.html)
//   2. Optionally add a screenshot: public/artifacts/<id>/thumb.jpg
//   3. Add an entry below.
//
// Fields
//   id            unique folder-friendly id
//   title, description
//   category      one of ARTIFACT_CATEGORIES
//   type          'html' (local web app) | 'external' (another URL) | 'pdf'
//   technologies  array of strings
//   thumbnail     path inside /public, or null for a generated cover
//   localPath     path inside /public, e.g. 'artifacts/<id>/index.html' or 'artifacts/<id>/report.pdf'
//   externalUrl   full URL (used when type === 'external', or as a fallback)
//   githubUrl     optional source link
//   status        free text, e.g. 'Live', 'Archived', 'Draft · review'
//   featured      true → highlighted first in the gallery
//   hidden        true → not shown
//   date          'YYYY' or 'YYYY-MM' (optional)
//   sandbox       optional override of the iframe sandbox permissions
//
// Note: some external sites refuse to be embedded (X-Frame-Options).
// The viewer then offers "Open in new tab".
// ─────────────────────────────────────────────────────────────

export const ARTIFACT_CATEGORIES = [
  'Mathematical Visualization',
  'Interactive App',
  'Website',
  'AI Application',
  'Dashboard',
  'Report',
]

const GH = 'https://github.com/zainabakramrao18'

export const artifacts = [
  {
    id: 'gbm-simulator',
    title: 'GBM Stock Price Simulator',
    description:
      'Simulate hundreds of stock price paths with geometric Brownian motion and watch the distribution of outcomes spread with time.',
    category: 'Mathematical Visualization',
    type: 'html',
    technologies: ['JavaScript', 'Canvas', 'Monte Carlo'],
    thumbnail: 'artifacts/gbm-simulator/thumb.jpg',
    localPath: 'artifacts/gbm-simulator/index.html',
    status: 'Draft · review',
    featured: true,
    date: '2026',
  },
  {
    id: 'black-scholes',
    title: 'Black–Scholes Calculator',
    description:
      'Price European calls and puts, read off the Greeks, and see how the option value curve moves as you change volatility and time.',
    category: 'Mathematical Visualization',
    type: 'html',
    technologies: ['JavaScript', 'SVG', 'Financial mathematics'],
    thumbnail: 'artifacts/black-scholes/thumb.jpg',
    localPath: 'artifacts/black-scholes/index.html',
    status: 'Draft · review',
    featured: true,
    date: '2026',
  },
  {
    id: 'bank-management',
    title: 'Bank Management System',
    description: 'Create accounts, deposit, withdraw, check balances and apply for loans — a working banking demo in the browser.',
    category: 'Interactive App',
    type: 'html',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: 'artifacts/bank-management/thumb.jpg',
    localPath: 'artifacts/bank-management/index.html',
    githubUrl: `${GH}/Bank-Management-system`,
    status: 'Live',
  },
  {
    id: 'daily-brew',
    title: 'Daily Brew',
    description: 'A multi-page café website — browse the pages and try the book-a-table form.',
    category: 'Website',
    type: 'html',
    technologies: ['HTML', 'CSS'],
    thumbnail: 'artifacts/daily-brew/thumb.jpg',
    localPath: 'artifacts/daily-brew/index.html',
    githubUrl: `${GH}/daily-brew`,
    status: 'Live',
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio v1',
    description: 'My first portfolio, hand-written in HTML and CSS — kept exactly as it was, to show where this started.',
    category: 'Website',
    type: 'html',
    technologies: ['HTML', 'CSS'],
    thumbnail: 'artifacts/portfolio-v1/thumb.jpg',
    localPath: 'artifacts/portfolio-v1/index.html',
    githubUrl: `${GH}/My-Portfolio/tree/backup/original-site`,
    status: 'Archived',
    date: '2025',
  },
  // Example of a PDF artifact (uncomment after adding the file):
  // {
  //   id: 'internship-report',
  //   title: 'Industrial Internship Report',
  //   description: 'Fazal Cloth Weaving Mill — team report.',
  //   category: 'Report',
  //   type: 'pdf',
  //   technologies: ['Research', 'Writing'],
  //   thumbnail: null,
  //   localPath: 'artifacts/internship-report/report.pdf',
  //   status: 'Published',
  // },
  // Example of an external app (e.g. a Streamlit or Hugging Face Space):
  // {
  //   id: 'rag-chatbot-live',
  //   title: 'RAG Chatbot',
  //   type: 'external',
  //   category: 'AI Application',
  //   externalUrl: 'https://your-app.streamlit.app/?embed=true',
  //   technologies: ['Streamlit', 'LangChain'],
  //   status: 'Live',
  // },
]
