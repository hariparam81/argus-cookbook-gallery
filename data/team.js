// Argus team: positions from role definitions v1.1 (approved at G0, 2026-12-12).
// Public copy shows position name and role. Executors (which agent fills a position)
// are swappable and not shown on the public page.

// Avatars: images in public/team/<name>.webp (320 px, from the Argus avatar pack), and list them in `avatars` below.
// A position without one shows its initial.
export const avatars = {
  janus: 'team/janus.webp',
  mercury: 'team/mercury.webp',
  minerva: 'team/minerva.webp',
  vulcan: 'team/vulcan.webp',
  veritas: 'team/veritas.webp',
  saga: 'team/saga.webp',
  atlas: 'team/atlas.webp',
  mentor: 'team/mentor.webp',
};

export const principal = {
  name: 'Human (principal)',
  role: 'Owner (human)',
  id: 'POS-R0-01',
  does: 'The overall authority. Sets direction, budget and priorities, and has the final say on what leaves the company.',
  checkedBy: 'The record is the check',
  human: true,
};

export const team = [
  {
    name: 'Janus',
    role: 'Supervisor',
    id: 'POS-R1-01',
    does: 'Plans and assigns the work, reconciles reviews that disagree and keeps the decision record.',
    checkedBy: 'Checked by Minerva, Veritas and the Human',
  },
  {
    name: 'Mercury',
    role: 'Researcher',
    id: 'POS-R2-01',
    does: 'Researches from primary sources, curates the facts everyone else writes from and stewards the golden sets.',
    checkedBy: 'Checked by Veritas',
  },
  {
    name: 'Minerva',
    role: 'Product Owner and Architect',
    id: 'POS-R3-01',
    does: 'Owns the product: requirements, acceptance criteria, pass marks, the backlog and the architecture.',
    checkedBy: 'Checked by Veritas and Janus',
  },
  {
    name: 'Vulcan',
    role: 'Builder',
    id: 'POS-R4-01',
    does: 'Builds from approved specs only, one branch and pull request per work package. A gap in a spec is raised, never guessed.',
    checkedBy: 'Checked by Veritas on every pull request',
  },
  {
    name: 'Veritas',
    role: 'QA lead and reviewer',
    id: 'POS-R5-01',
    does: 'Derives tests from the spec, reviews every change, runs the evals and owns pass or fail.',
    checkedBy: 'Checked by Minerva or Janus',
  },
  {
    name: 'Saga',
    role: 'Technical writer',
    id: 'POS-R6-01',
    does: 'Writes everything a customer reads, from cookbook READMEs to gallery cards, and never rounds or softens a figure.',
    checkedBy: 'Checked by Veritas against run evidence',
  },
  {
    name: 'Atlas',
    role: 'Release and operations',
    id: 'POS-R7-01',
    does: 'Runs the infrastructure, switches endpoints, re-measures published figures on the launch endpoint where possible and ships releases.',
    checkedBy: 'Checked by Saga and Janus',
  },
  {
    name: 'Mentor',
    role: 'Agent manager',
    id: 'POS-R8-01',
    does: "Tracks each employee's performance over time, traces every failure to a cause and fixes the cause.",
    checkedBy: 'Checked by the Human',
  },
];

export const principles = [
  ['Roles, not prompts', 'Every employee holds a written role with responsibilities, permissions and things it must never do.'],
  ['Author is never checker', 'Whoever writes a piece of work never checks it. Another agent does, from a different vendor where one is available.'],
  ['Measured, not claimed', 'Every figure we publish comes from a recorded run.'],
  ['A human has the final say', 'The Human (principal) is the overall authority: direction, spend and anything that leaves the company.'],
];

export const chain = ['Janus', 'Mercury', 'Minerva', 'Vulcan', 'Veritas', 'Saga', 'Atlas'];

for (const p of [principal, ...team]) p.avatar = avatars[p.name.toLowerCase()] || null;

// What we're building: genres and domains, kept abstract (Human 2026-12-19).
export const genres = [
  ['Text and documents', 'Classify, extract, summarise and enrich large volumes of text, forms and records.'],
  ['Vision', 'Read scanned documents, images and visual content, and turn them into structured data.'],
  ['Audio and speech', 'Transcribe and understand calls, meetings and voice, and act on what was said.'],
  ['Code and engineering', 'Review, test and document software alongside engineering teams.'],
  ['Agents and workflows', 'Multi-step automation that plans, calls tools and hands decisions to people.'],
  ['Evaluation and quality', 'Golden sets, calibrated judges and cost tracking, so quality is measured, not guessed.'],
];

export const domains = ['Customer support', 'Finance operations', 'Sales and CRM', 'E-commerce', 'Software engineering', 'Trust and safety'];
