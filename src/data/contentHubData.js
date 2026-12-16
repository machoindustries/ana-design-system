/**
 * contentHubData.js
 *
 * Content for the Content Hub previews (hub, topic, resource detail), from
 * https://dev2.nursingworld.org/content-hub/ as read on 2026-12-16. Titles,
 * dates, read times, topic copy and the clinicals article are real. Cleaned
 * up from dev2: every read time is written "N min read"; the hub no longer
 * repeats a card in Recommended for you; the fourth topic is "Nursing
 * Resources" everywhere (dev2's heading says Career Resources). Items marked
 * sample fill the topic page's 21 results; they are placeholders.
 */

export const hubPaths = {
  hub: '/examples/content-hub',
  topic: '/examples/content-hub/becoming-a-nurse',
  article: '/examples/content-hub/what-to-expect-during-clinicals',
}

const r = (id, title, date, minutes, extra = {}) => ({ id, title, date, minutes, type: 'Article', image: { alt: 'Article photo' }, ...extra })

export const resources = {
  clinicals: r('clinicals', 'What to Expect During Nursing Clinicals', '2023-11-15', 3, { href: hubPaths.article, subtopic: 'clinicals' }),
  rnToNp: r('rn-to-np', 'How to Go From Registered Nurse (RN) to Nurse Practitioner (NP)', '2023-04-25', 4, { subtopic: 'nursing-101' }),
  maleNurses: r('male-nurses', 'Male Nurses: Why Men Should Consider a Career in Nursing', '2023-05-19', 4, { subtopic: 'nursing-101' }),
  nclex: r('nclex', 'Tips for Passing the NCLEX Exam', '2023-04-28', 6, { subtopic: 'nursing-school' }),
  timeManagement: r('time-management', 'Time Management Tips for Nurses', '2023-05-01', 6),
  disabilities: r('disabilities', 'Nurses with Disabilities: Transforming Health Care for All', '2023-07-11', 4),
  technology: r('technology', 'How Technology Is Changing the Nursing Industry', '2024-02-09', 3),
  leadership: r('leadership', 'Leadership in Nursing: Qualities & Why It Matters', '2023-05-19', 4),
  financial: r('financial', 'Financial Management Skills for Nurse Managers', '2023-09-12', 4),
  transformational: r('transformational', 'What Is Transformational Leadership In Nursing?', '2023-09-06', 4),
  interview: r('interview', 'Nurse Interview Tips: How to Prepare & Common Questions', '2023-05-19', 5),
  forensic: r('forensic', 'How to Become a Forensic Nurse', '2023-05-17', 3),
  utilization: r('utilization', 'What is a Utilization Management Nurse?', '2024-02-09', 4),
  theory: r('theory', 'What Is Nursing Theory?', '2023-07-05', 3, { subtopic: 'nursing-101' }),
  burnout: r('burnout', 'What is Nurse Burnout? How to Prevent It', '2024-04-25', 6),
  nursingSchool: r('nursing-school', 'What is Nursing School Like? Study Tips to Help You Succeed', '2023-04-28', 5, { subtopic: 'nursing-school' }),
  howLong: r('how-long', 'How Long Does It Take to Become a Nurse', '2023-05-17', 6, { subtopic: 'nursing-school' }),
}

export const hubIntro = {
  title: 'Welcome to the New Era of Nursing: A Comprehensive Hub for Every Nursing Journey',
  description: 'Embark on a Path of Growth and Excellence: Discover Resources on Education, Leadership, Diversity, and Career Advancement',
}

export const topics = [
  {
    id: 'becoming-a-nurse',
    title: 'Becoming a Nurse',
    description: 'Discover the essentials of becoming a nurse, from educational pathways to licensure, shaping your future in healthcare.',
    href: hubPaths.topic,
    items: [resources.clinicals, resources.rnToNp, resources.maleNurses],
  },
  {
    id: 'workplace',
    title: 'Workplace',
    description: 'Gain insights into creating supportive nursing workplaces, focusing on work-life balance, safety, and team dynamics.',
    href: '#workplace',
    items: [resources.timeManagement, resources.disabilities, resources.technology],
  },
  {
    id: 'nursing-leadership',
    title: 'Nursing Leadership',
    description: 'Learn about nursing leadership, from developing management skills to influencing healthcare policies and patient care.',
    href: '#nursing-leadership',
    items: [resources.leadership, resources.financial, resources.transformational],
  },
  {
    id: 'nursing-resources',
    title: 'Nursing Resources',
    description: 'Explore a wealth of resources for nursing careers, including job opportunities, continuing education, and career advice.',
    href: '#nursing-resources',
    items: [resources.interview, resources.forensic, resources.utilization],
  },
]

// dev2 repeats "How Technology Is Changing the Nursing Industry" here; the
// third card is a different resource.
export const recommended = [resources.theory, resources.burnout, resources.nclex]

export const newsletterPromo = {
  title: 'Stay Ahead in Nursing: Subscribe to Our Newsletter',
  body: 'Get the latest nursing insights and updates delivered directly to you, and join our community of nursing professionals.',
  action: 'Subscribe today',
}

export const hnhnPromo = {
  eyebrow: 'Healthy Nurse, Healthy Nation',
  title: 'Join Healthy Nurse, Healthy Nation: Transforming Nurse Well-being',
  body: 'Empower your nursing journey with Healthy Nurse, Healthy Nation. A movement dedicated to improving nurse health, one step at a time.',
  action: 'Join Healthy Nurse, Healthy Nation',
  href: '#healthy-nurse-healthy-nation',
}

// Topic page: Becoming a Nurse. dev2's 12 first-page results, in its order,
// then the rest of the topic to make its 21.
const sample = (n, title, subtopic, date) => r(`sample-${n}`, `Sample: ${title}`, date, 4, { subtopic, sample: true })

export const topicPage = {
  ...topics[0],
  featured: [resources.rnToNp, resources.maleNurses, resources.nclex],
  results: [
    r('bounce-back', 'Failing Doesn’t Make You a Failure: 3 Tips to Bounce Back', '2024-03-08', 4, { subtopic: 'nursing-school' }),
    r('empowering', 'Empowering Your Nursing Career: Paths, Programs, and Possibilities', '2024-02-17', 5, { subtopic: 'nursing-degrees' }),
    r('dnp', 'Understanding the Doctor of Nursing Practice (DNP) Degree', '2024-02-13', 4, { subtopic: 'nursing-degrees' }),
    r('why-nurse', 'Why Should I Be a Nurse? 6 Things to Consider When Choosing a Nursing Career', '2024-02-13', 4, { subtopic: 'nursing-101' }),
    r('adn-bsn', 'ADN vs BSN: Which is Right for You?', '2024-02-09', 4, { subtopic: 'nursing-degrees' }),
    r('what-np', 'What is a Nurse Practitioner?', '2024-02-09', 4, { subtopic: 'nursing-degrees' }),
    r('levels', 'The Levels of Nursing Practice', '2024-02-09', 5, { subtopic: 'nursing-degrees' }),
    resources.clinicals,
    r('trust', 'Nurturing Trust in the Nurse-Patient Relationship', '2023-09-13', 4, { subtopic: 'nursing-101' }),
    resources.theory,
    r('qualities', 'What Are the Qualities of a Good Nurse?', '2023-06-08', 4, { subtopic: 'nursing-101' }),
    r('second-career', 'Nursing As A Second Career', '2023-05-19', 5, { subtopic: 'nursing-101' }),
    resources.maleNurses,
    resources.howLong,
    resources.nclex,
    resources.nursingSchool,
    resources.rnToNp,
    sample(1, 'A day in the life of a nursing student', 'nursing-school', '2023-03-14'),
    sample(2, 'Nursing terms every student should know', 'nursing-101', '2023-02-02'),
    sample(3, 'Shadowing a nurse before you apply', 'nursing-101', '2022-11-10'),
    sample(4, 'Questions to ask a nursing mentor', 'nursing-101', '2022-09-21'),
  ],
  subtopics: [
    { id: 'nursing-101', label: 'Nursing 101' },
    { id: 'nursing-school', label: 'Nursing School' },
    { id: 'clinicals', label: 'Clinicals' },
    { id: 'nursing-degrees', label: 'Nursing Degrees' },
  ],
  related: [
    { label: 'Nursing Resources', href: '#nursing-resources' },
    { label: 'Nursing Leadership', href: '#nursing-leadership' },
    { label: 'Workplace', href: '#workplace' },
  ],
  // dev2's "You May Also Like!" lists ACNP-BC twice; each certification once here.
  products: [
    { id: 'acnp', band: 'ds-gradient-yellow-orange', tag: 'Nurse Practitioner', title: 'ACNP-BC™', description: 'Acute Care Nurse Practitioner Certification', price: '$375', member: '$275', apply: true, applyLabel: 'Renew online' },
    { id: 'acns', band: 'ds-gradient-yellow-orange', tag: 'Clinical Nurse Specialist', title: 'ACNS-BC®', description: 'Adult Health Clinical Nurse Specialist Certification', price: '$375', member: '$275', apply: true, applyLabel: 'Renew online' },
    { id: 'pmhnp', band: 'ds-gradient-yellow-orange', tag: 'Nurse Practitioner', title: 'PMHNP-BC™', description: 'Adult Psychiatric-Mental Health Nurse Practitioner Certification', price: '$375', member: '$275', apply: true, applyLabel: 'Renew online' },
  ],
}

// Resource detail: What to Expect During Nursing Clinicals. dev2's H3s are
// H2s here and its H4s H3s, so the outline has no skipped levels.
export const clinicalsArticle = {
  ...resources.clinicals,
  topic: topics[0],
  heroImage: { alt: 'Nursing students with a clinical instructor on a hospital floor' },
  inlineImage: { alt: 'Nurse in blue scrubs assisting a patient.' },
  toc: [
    { id: 'clinicals', label: 'What Are Clinicals?' },
    { id: 'clinicals-hours', label: 'How Many Clinical Hours Are Needed for Nursing School?' },
    { id: 'clinicals-rotation', label: 'What Are Clinical Nursing Rotations?' },
    { id: 'prepare-clinicals', label: 'How to Prepare for Clinicals' },
    { id: 'clinicals-experience', label: 'Nursing Clinical Experience' },
    { id: 'students-clinicals', label: 'What Do Nursing Students Do in Clinicals?' },
  ],
  related: [resources.nursingSchool, resources.theory, resources.howLong],
  // dev2 resource pages end the body with product cards and a promo. These two
  // are dev2's, from Nurturing Leadership: 4 Key Strategies for Reflective
  // Practice in Nursing; the promo copy is cleaned up (dev2 repeats a line).
  products: [
    { id: 'ne-bc', band: 'ds-gradient-yellow-orange', tag: 'Specialty Certifications', title: 'Nurse Executive Certification (NE-BC®)', price: '$395', member: '$295', apply: true },
    { id: 'nea-bc', band: 'ds-gradient-yellow-orange', tag: 'Specialty Certifications', title: 'Nurse Executive, Advanced Certification (NEA-BC®)', price: '$395', member: '$295', apply: true },
  ],
  learnMore: {
    title: 'Want to learn more?',
    body: 'Discover how ANA Consultation Services can help you maintain and improve nursing excellence by signing up for a FREE organizational assessment.',
    action: 'Sign up for an assessment',
    href: '#consultation-services',
    image: { alt: 'Colleagues reviewing documents at a laptop' },
  },
}
