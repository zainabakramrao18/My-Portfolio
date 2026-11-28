// Achievements, activities and learning milestones.
// type: 'activity' | 'experience' | 'learning' | 'certification' | 'competition'
// Add certifications here as you earn them (title, issuer, date, url).

export const achievements = [
  {
    type: 'activity',
    title: 'Speaker — AI Baithak session',
    org: 'Zakariyan Google Developer Club, CASPAM Chapter',
    text: 'Spoke on app development, API integration and security through Google AI Studio.',
  },
  {
    type: 'experience',
    title: 'Industrial Internship Report',
    org: 'Fazal Cloth Weaving Mill',
    text: 'Co-authored the internship report as part of a five-person team.',
  },
  {
    type: 'activity',
    title: 'Chapter website developer',
    org: 'ZGDC CASPAM Chapter, BZU',
    text: 'Building the chapter’s website in React, TypeScript and Tailwind.',
  },
  {
    type: 'learning',
    title: 'Automation & AI tooling',
    org: 'Self-directed',
    text: 'Learned Google AI Studio, Google Colab, RAG-based apps, n8n and Zapier automation, and Zapier chatbots.',
  },
]

// Shown as an editable placeholder card until real entries are added above.
export const certificationsPlaceholder = {
  title: 'Certifications & competitions',
  text: 'Coming soon — add entries in src/data/achievements.js.',
}
