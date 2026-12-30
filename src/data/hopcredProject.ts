import campusArchwayImg from '../assets/images/hopcred_campus_archway_1798627155041.jpg';
import advisorReviewImg from '../assets/images/hopcred_advisor_review_1798627155844.jpg';

export interface HopCredWorkflowStep {
  number: string;
  label: string;
  title: string;
  description: string;
  detail: string;
}

export interface HopCredModule {
  title: string;
  category: string;
  status: string;
  description: string;
  evidence: string[];
}

export interface HopCredFaq {
  question: string;
  answer: string;
}

export const HOPCRED_PROJECT = {
  slug: 'hopcred',
  name: 'HopCred',
  tagline: 'Make Every Credit Count',
  eyebrow: 'HopCred · Credit Transfer Intelligence',
  industry: 'Education Technology',
  category: 'College Transfer Credit Intelligence',
  projectType: 'College Transfer Credit Intelligence Platform',
  liveUrl: 'http://fa8hhrf5wdeb1ndnrthpvuic.14.195.114.174.sslip.io/',
  registerUrl: 'https://p11ajr4eb69wovy2gy6i5pjf.14.195.114.sslip.io/register',
  customPlanUrl: 'https://p11ajr4eb69wovy2gy6i5pjf.14.195.114.sslip.io/register?intent=custom',
  loginUrl: 'https://p11ajr4eb69wovy2gy6i5pjf.14.195.114.sslip.io/login',
  heroImage: campusArchwayImg,
  advisorImage: advisorReviewImg,
  shortDesc:
    "Connect the learning you've already earned with the opportunities waiting at your next university. Structured transcript context and potential course matching built for human-led advisor review.",
  introduction:
    'HopCred is a College Transfer Credit Intelligence platform designed to connect prior university coursework with destination degree programs while keeping every final equivalency decision firmly in the hands of institutional reviewers.',
  overview:
    'HopCred supports admissions, registrar operations, and advising with a workflow that feels thoughtful for students and practical for the people behind each decision. Every course stays attached to its source institution, transcript record, credit value, and grade so reviewers can evaluate evidence clearly rather than deciphering disconnected uploads.',
  problemStatement:
    'Transferring earned coursework between institutions often requires students and campus review teams to manually interpret raw transcripts, track down course context, and compare prior classes against destination program requirements without a clear shared view of the supporting evidence.',
  objectives: [
    'Gather incoming transcripts and course details together into one structured, legible academic record.',
    'Compare completed coursework against destination degree program requirements to surface potential fits.',
    'Attach full source context and evidence to every suggested course alignment.',
    'Support admissions, registrar operations, and academic advisors with human-led review workflows.',
    'Give prospective transfer students a guided, confidential starting point for exploring their credits.',
  ],
  businessRequirements: [
    'Preserve source institution attribution, course code, title, credit value, and grade for every parsed course.',
    'Clearly frame every automated match as a potential equivalency pending institutional review—never as an official credit award.',
    'Provide institution-issued email access controls for college teams requesting access to the evaluation portal.',
    'Offer campus-scoped onboarding, program configuration, and flexible implementation plans rather than one-size-fits-all licensing.',
  ],
  principleHeadline: 'Clarity for the team. Confidence for the student.',
  principlePillars: [
    {
      index: '01',
      title: 'Keep the full course context',
      description: 'Every course remains attached to its originating institution, grade, and credit value.',
    },
    {
      index: '02',
      title: 'Make every review easier to follow',
      description: 'Course information is structured and legible before it reaches an advisor desk.',
    },
    {
      index: '03',
      title: 'Leave final decisions with people',
      description: 'Admissions, registrar, and advising staff retain authority over official credit awards.',
    },
  ],
  illustrativeMetrics: [
    { value: '1,200+', label: 'Example courses in catalog', note: 'Illustrative · institution-configured' },
    { value: 'Human-led', label: 'Review status', note: 'Final decision stays with advisor' },
    { value: '2026–27', label: 'Academic year reference', note: 'Shown in live platform preview' },
  ],
  targetAudience: [
    {
      role: 'Transfer Students',
      summary: 'Explore how previously earned coursework may fit a desired destination program before taking the next step.',
    },
    {
      role: 'Admissions Teams',
      summary: 'Provide a thoughtful, guided credit evaluation starting experience for prospective transfer applicants.',
    },
    {
      role: 'Registrar Operations',
      summary: 'Review structured incoming coursework records attached to their original institution, credits, and grades.',
    },
    {
      role: 'Academic Advisors',
      summary: 'Evaluate potential course alignments with supporting evidence in view while making every final credit decision.',
    },
  ],
  workflowSteps: [
    {
      number: '01',
      label: '01 / Bring it together',
      title: 'Gather the academic record.',
      description: 'Transcripts and course details come together in one clear view.',
      detail: 'Sample record shows 10.0 total credits parsed with institution attribution.',
    },
    {
      number: '02',
      label: '02 / Find the context',
      title: 'Compare with a program.',
      description: 'Previous learning is mapped to relevant course requirements.',
      detail: 'Illustrative alignment: CS 210 → CS 120 (Potential fit).',
    },
    {
      number: '03',
      label: '03 / Move forward',
      title: 'Review with an advisor.',
      description: 'People make the final decision with the evidence in view.',
      detail: 'Advisor review · Evidence attached · Human-led authority.',
    },
  ] as HopCredWorkflowStep[],
  illustrativePathway: {
    sourceInstitution: 'Previous Institution',
    sourceCode: 'Course on Record',
    sourceTitle: 'Data Structures',
    sourceMeta: 'Computer Science · 4 credits',
    sourceBadge: 'Transcript course',
    credits: '4 CR',
    destInstitution: 'Your Next Program',
    destCode: 'Potential Course Match',
    destTitle: 'Data Structures & Algorithms',
    destMeta: 'Computer Science',
    destBadge: 'Ready for advisor review',
  },
  illustrativeComparison: {
    label: 'Student Credit Evaluation · Suggestion Ready',
    sourceCode: 'CS 210',
    destCode: 'CS 120',
    credits: '3 credits',
    alignmentLabel: 'Strong alignment 92%',
    note: 'Potential equivalency · Advisor review recommended. Final decision stays with your advisor.',
  },
  illustrativeTranscript: {
    institution: 'Springfield State',
    documentType: 'Official Transcript',
    recordId: 'Record 08-24-SS',
    studentName: 'Jordan Avery',
    termRange: 'Undergraduate · 2022–2024',
    totalCredits: '10.0 total credits',
    courses: [
      { code: 'CS 210', title: 'Introduction to Programming', credits: '3.0', grade: 'A−' },
      { code: 'MATH 180', title: 'Discrete Structures', credits: '4.0', grade: 'B+' },
      { code: 'ENG 110', title: 'College Writing', credits: '3.0', grade: 'A' },
    ],
    status: 'Ready for institutional review',
  },
  verifiedModules: [
    {
      title: 'College Access Registration & Authentication',
      category: 'Access Control',
      status: 'Confirmed on live portal',
      description:
        'Dedicated account registration, sign-in, and password recovery flows for institutional staff using institution-issued email addresses.',
      evidence: [
        'Registration form: Full name, Work email, Password, Confirm password',
        'Sign-in portal with email/password authentication and show/hide toggle',
        'Forgot-password recovery route (/forgot-password)',
      ],
    },
    {
      title: 'Guided Student Credit Evaluation Intake',
      category: 'Student Workflow',
      status: 'Confirmed in live preview',
      description:
        'Confidential intake experience guiding students through submitting basic contact details and selecting a desired destination program.',
      evidence: [
        'Fields shown: Full name, Phone number, Email address',
        'Desired program context (example: B.S. Computer Science)',
        'Clear disclaimer that final decisions remain with the advisor',
      ],
    },
    {
      title: 'Structured Academic Record & Transcript Parsing',
      category: 'Academic Information',
      status: 'Confirmed on reference site',
      description:
        'Converts incoming transcript records into structured, legible coursework entries while keeping every class linked to its source institution.',
      evidence: [
        'Captures institution name, record ID, student metadata, and total credits',
        'Extracts course code, title, credit value, and letter grade per course',
        'Status indicator marks parsed records as ready for institutional review',
      ],
    },
    {
      title: 'Course Comparison & Potential Equivalency Mapping',
      category: 'Credit Matching',
      status: 'Confirmed on reference site',
      description:
        'Pairs prior coursework against destination program requirements and surfaces potential equivalency suggestions with alignment context.',
      evidence: [
        'Pathway view linking previous course to destination program requirement',
        'Illustrative alignment indicator (e.g., CS 210 → CS 120 · Strong alignment 92%)',
        'Explicit "Potential fit / Advisor review recommended" framing',
      ],
    },
    {
      title: 'Human-Led Advisor Review Workflow',
      category: 'Review Process',
      status: 'Confirmed on reference site',
      description:
        'Organizes coursework context and supporting evidence so admissions, registrar, and advising reviewers make the final determination.',
      evidence: [
        'Source course context attached directly to each suggested match',
        'Designed around admissions, registrar operations, and advising teams',
        'No automated official credit award without institutional sign-off',
      ],
    },
    {
      title: 'Custom Institutional Plans & Direct Inquiry',
      category: 'Campus Onboarding',
      status: 'Confirmed on reference site',
      description:
        'Scoping workflow allowing colleges and universities to request custom implementation plans, workflow fit consultations, and direct support.',
      evidence: [
        'Custom plan request flow (/register?intent=custom)',
        'Program and workflow fit, flexible implementation support, campus-tailored pricing',
        'Direct inquiry form: Full name, Email address, Your inquiry message',
      ],
    },
  ] as HopCredModule[],
  scopeNote:
    'Authenticated internal screens (such as registrar dashboards, bulk catalog management, or live evaluation reports) sit behind the HopCred portal login and were not accessible without credentials. Only publicly verified modules and workflows observed directly on the live reference website and portal sign-in/registration pages are documented above.',
  technologySolutions: [
    {
      title: 'Next.js Web Showcase',
      detail: 'Public marketing and workflow showcase served via Next.js with hash-based section navigation (Home, About, Transfer Credits, Plans, FAQ, Contact).',
    },
    {
      title: 'Dedicated Evaluation Portal',
      detail: 'Separate authenticated web application hosting institutional registration, sign-in, password reset, and custom-plan request flows.',
    },
    {
      title: 'Structured Record Presentation',
      detail: 'Parsed transcript layout maintaining source institution, record identifiers, credit totals, grades, and course-level alignment notes.',
    },
    {
      title: 'Human-in-the-Loop Governance',
      detail: 'Explicit advisor-review architecture ensuring institutional policy authority stays separate from potential match suggestions.',
    },
  ],
  businessBenefits: [
    'Reduces ambiguity by presenting transcripts as structured, legible course records instead of unstructured uploads.',
    'Keeps source context and course evidence attached so campus reviewers can follow every comparison easily.',
    'Supports institutional integrity by leaving final transfer-credit awards strictly with admissions, registrar, and advising staff.',
    'Tailors implementation scope around each campus’s unique programs, workflows, and support requirements.',
  ],
  projectOutcomes: [
    'A clear three-step end-to-end pathway from academic record intake to human-led advisor review.',
    'Improved clarity for campus teams coordinating across admissions, registrar operations, and academic advising.',
    'A calm, confidential guided evaluation starting point that helps prospective transfer students explore how prior study may fit.',
    'Transparent distinction between illustrative course-alignment suggestions and official institutional credit decisions.',
  ],
  faqs: [
    {
      question: 'Does HopCred make official transfer-credit decisions?',
      answer:
        'No. HopCred surfaces potential course alignments and supporting evidence. Each institution retains authority over its final credit decisions.',
    },
    {
      question: 'Who is HopCred designed for?',
      answer:
        'HopCred supports students exploring transfer pathways and the admissions, registrar, and advising teams who review them.',
    },
    {
      question: 'What information can be reviewed?',
      answer:
        'Teams can review prior coursework, credit values, course details, destination requirements, and the evidence behind a suggested match.',
    },
    {
      question: 'How can my institution get started?',
      answer:
        'Every implementation is shaped around your programs and workflow. Contact our team to discuss a pilot or campus-wide approach.',
    },
  ] as HopCredFaq[],
  referenceContact: {
    office: 'Head Office — USA',
    hours: '9:00 AM - 5:00 PM (EST / EDT)',
    email: 'contact@deemsys.ai',
    phone: '+1-614-440-7875',
    address: 'Deemsys Inc, 800 Cross Pointe Road, Suite A, Gahanna, OH 43230, USA.',
  },
};
