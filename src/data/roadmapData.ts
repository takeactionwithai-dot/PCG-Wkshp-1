export interface ProgrammeMetric {
  value: string;
  label: string;
}

export interface CurriculumModule {
  id: string;
  number: number;
  dayLabel: string;
  title: string;
  focus: string;
  outcome: string;
  toolUsed: 'Pinterest' | 'ChatGPT Plus' | 'Google AI Studio';
}

export interface CoreTool {
  id: 'pinterest' | 'chatgpt' | 'ai-studio';
  number: string;
  name: string;
  accessLabel: string;
  role: string;
  description: string;
  prerequisiteNote?: string;
  outputs: string[];
}

export interface StructureDetail {
  label: string;
  value: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROGRAMME_METRICS: ProgrammeMetric[] = [
  { value: '7 Days', label: '1-on-1 Live Guided Training' },
  { value: '1 Hr / Day', label: '+30 Min Optional Extension' },
  { value: '3 Weeks', label: 'Post-Programme WhatsApp Support' },
  { value: 'GH₵500', label: 'Training Fee · + GH₵270 ChatGPT Plus' },
];

export const TARGET_AUDIENCE: string[] = [
  'Aspiring entrepreneurs.',
  'Business owners.',
  'Creative individuals.',
  'Aspiring digital product creators.',
  'Anyone with an idea for an application or digital product.',
];

export const CORE_TOOLS: CoreTool[] = [
  {
    id: 'pinterest',
    number: '01',
    name: 'Pinterest',
    accessLabel: 'Free Account',
    role: 'Visual research, inspiration and design references.',
    description:
      'Build curated moodboards, study layout architecture, colour systems, and visual patterns before writing a single prompt.',
    outputs: [
      'Curated visual direction board',
      'Typography & layout references',
      'Cohesive brand aesthetic benchmarks',
    ],
  },
  {
    id: 'chatgpt',
    number: '02',
    name: 'ChatGPT Plus',
    accessLabel: 'Paid Prerequisite · GH₵270',
    role: 'Product strategy, branding, design direction, user experience and development instructions.',
    description:
      'The paid ChatGPT Plus plan is required on your own account so we can run advanced reasoning, brand strategy, user journeys, and detailed build prompts without limits.',
    prerequisiteNote:
      'Required prerequisite: GH₵270 paid directly on your own OpenAI account before training begins.',
    outputs: [
      'Product strategy & brand voice',
      'Feature list & user journey flows',
      'Structured AI build instructions',
    ],
  },
  {
    id: 'ai-studio',
    number: '03',
    name: 'Google AI Studio',
    accessLabel: 'Free Tier / Google Account',
    role: 'Application development, testing and refinement.',
    description:
      'Translate your visual taste and product specification into a working interactive application, then test and polish every screen.',
    outputs: [
      'Functional interactive web application',
      'Custom brand styling & responsive UI',
      'Live testing & iterative refinement',
    ],
  },
];

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'define-idea',
    number: 1,
    dayLabel: 'Day 01',
    title: 'How to research and define a digital product idea.',
    focus:
      'Clarify the real problem your product solves, define your target user, and scope a focused first version you can actually ship.',
    outcome: 'A clear product concept brief with defined audience and value proposition.',
    toolUsed: 'ChatGPT Plus',
  },
  {
    id: 'pinterest-research',
    number: 2,
    dayLabel: 'Day 02',
    title: 'How to use Pinterest for visual research and inspiration.',
    focus:
      'Learn how art directors collect references intentionally—filtering out noise and identifying typography, palette, and layout cues.',
    outcome: 'A disciplined visual direction board ready to guide AI generation.',
    toolUsed: 'Pinterest',
  },
  {
    id: 'chatgpt-strategy',
    number: 3,
    dayLabel: 'Day 03',
    title: 'How to use ChatGPT Plus for product strategy, branding and creative direction.',
    focus:
      'Direct ChatGPT Plus like a senior brand strategist to articulate naming, messaging, tone of voice, and creative positioning.',
    outcome: 'Complete brand strategy and creative direction blueprint.',
    toolUsed: 'ChatGPT Plus',
  },
  {
    id: 'visual-identity',
    number: 4,
    dayLabel: 'Day 04',
    title: 'How to develop visual identities and design systems.',
    focus:
      'Turn your moodboards into structured colour tokens, typography pairings, spacing rules, and consistent UI components.',
    outcome: 'Cohesive visual identity and reusable design system rules.',
    toolUsed: 'Pinterest',
  },
  {
    id: 'features-journeys',
    number: 5,
    dayLabel: 'Day 05',
    title: 'How to plan product features and user journeys.',
    focus:
      'Map every screen, button, and user interaction step-by-step so your application feels intuitive from the very first click.',
    outcome: 'End-to-end user flow map and prioritised feature specification.',
    toolUsed: 'ChatGPT Plus',
  },
  {
    id: 'screens-assets',
    number: 6,
    dayLabel: 'Day 06',
    title: 'How to create application screens and visual assets.',
    focus:
      'Combine design direction with structured prompts to generate clean interfaces, cohesive imagery, and polished visual assets.',
    outcome: 'Ready-to-build screen concepts and custom product visual assets.',
    toolUsed: 'Google AI Studio',
  },
  {
    id: 'ai-studio-build',
    number: 7,
    dayLabel: 'Day 07',
    title: 'How to use Google AI Studio to develop applications.',
    focus:
      'Direct Google AI Studio with precision prompts to build real, working interactive screens, navigation, and core product logic.',
    outcome: 'Live working digital product prototype built in Google AI Studio.',
    toolUsed: 'Google AI Studio',
  },
  {
    id: 'test-refine',
    number: 8,
    dayLabel: 'Refinement',
    title: 'How to test, review and refine your product.',
    focus:
      'Audit layout alignment, contrast, mobile responsiveness, and user flows—then direct targeted iterations until the product shines.',
    outcome: 'Tested, refined product ready to showcase, share, or launch.',
    toolUsed: 'Google AI Studio',
  },
];

export const PROGRAMME_STRUCTURE: StructureDetail[] = [
  { label: 'Duration', value: '7 days' },
  { label: 'Delivery', value: 'One-on-one live guided training' },
  { label: 'Session duration', value: '1 hour per day' },
  {
    label: 'Optional extension',
    value: 'Up to 30 additional minutes by mutual agreement',
  },
  {
    label: 'Additional support',
    value: '3 weeks of WhatsApp support after the programme',
  },
  {
    label: 'Training prerequisite',
    value: 'ChatGPT Plus (GH₵270 paid on your own account)',
  },
];

export const PAYMENT_DETAILS = {
  amount: 'GH₵500',
  paymentTerm: 'One-time training fee',
  checkoutUrl: 'https://paystack.shop/pay/aiproductdirectorroadmap',
  contactNumber: '0540170453',
  instructorName: 'Alex Elis Sowah Odoi',
  prerequisiteCost: 'GH₵270',
  prerequisiteLabel: 'ChatGPT Plus (paid on your own account)',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'coding',
    question: 'Do I need coding experience?',
    answer:
      'No coding experience is required. You will learn how to think like a Product Director—communicating clear product requirements, user flows, and creative direction so AI handles the technical implementation.',
  },
  {
    id: 'design',
    question: 'Do I need design experience?',
    answer:
      'Not at all. The roadmap teaches you a structured workflow for curating visual references on Pinterest and translating taste into clear design systems and interface decisions.',
  },
  {
    id: 'prerequisites',
    question: 'What are the prerequisites to take the training?',
    answer:
      'To participate in the training, you must have an active ChatGPT Plus subscription (the paid version, which costs GH₵270). You subscribe and pay for ChatGPT Plus directly on your own OpenAI account before we start—it is separate from the GH₵500 training fee.',
  },
  {
    id: 'tools',
    question: 'What tools will I use?',
    answer:
      'We focus on three core tools: Pinterest for visual research and inspiration, ChatGPT Plus (GH₵270 paid prerequisite on your own account) for strategy, branding, and user journeys, and Google AI Studio for building, testing, and refining your application.',
  },
  {
    id: 'sessions',
    question: 'How are the live sessions organised?',
    answer:
      'All sessions are conducted one-on-one live for 1 hour each day over 7 days, tailored directly to your own product idea. By mutual agreement, sessions can extend by up to 30 additional minutes when needed.',
  },
  {
    id: 'after-seven-days',
    question: 'What happens after the seven-day programme?',
    answer:
      'You leave with a working, tested digital product prototype plus a repeatable playbook you can apply to future ideas—backed by three full weeks of direct WhatsApp support.',
  },
  {
    id: 'products',
    question: 'What kind of digital products can I build?',
    answer:
      'You can build web applications, interactive business tools, client portals, creative portfolios, service booking platforms, SaaS MVPs, or branded digital experiences.',
  },
  {
    id: 'support',
    question: 'Will I receive support after the programme?',
    answer:
      'Yes. Every participant receives three additional weeks of direct WhatsApp support after the 7-day training for feedback, troubleshooting, and product refinement.',
  },
];
