export interface ConditionItem {
  id: string;
  num: string;
  category: 'complex' | 'sports';
  name: string;
  shortDesc: string;
  typicalPlan: string;
  headline: string;
  description: string;
  howWeHelp: string[];
  clinician: string;
  ctaLabel: string;
}

export interface PatientStory {
  id: string;
  name: string;
  age: number;
  clinic: string;
  diagnosis: string;
  metricTitle: string;
  metricSubtitle: string;
  metricSource: string;
  startLabel: string;
  startValue: string;
  endLabel: string;
  endValue: string;
  timelineLabels: string[];
  chartValues: number[];
  quote: string;
  photo: string;
  photoAlt: string;
}

export interface Clinician {
  id: string;
  name: string;
  credentials: string;
  location: string;
  quote: string;
  specialty: string;
  avatar: string;
  photo: string;
  photoAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const IMAGES = {
  logoDark: 'https://framerusercontent.com/images/48k95C5LK0t0plQrjfRbXobi2YM.svg',
  logoLight: 'https://framerusercontent.com/images/E2Wd4fuxpNhHcb9ak3cuJRIYHa0.svg',
  heroTreatment: 'https://framerusercontent.com/images/ZBWB1iDUvXuLIsOF150SADaVhMQ.jpg',
  sportsRunner: 'https://framerusercontent.com/images/1qmglr7TkbWvJEvZmRGDwIMyjDE.jpg',
  complexCare: 'https://framerusercontent.com/images/e7EvIupj5GmMVb6cpsE2UkkcAIQ.jpg',
  mayaClinic: 'https://framerusercontent.com/images/JEwrP3Pz68RdgFo2bF0D5KOev0.jpg',
  jordanClinic: 'https://framerusercontent.com/images/P8C24SOlGDL1nUbe9Pq7MIPw.jpg',
  parkCityClinic: 'https://framerusercontent.com/images/tKK9JcuDTBRfKHqt2sUmJniKWc.jpg',
  saltLakeClinic: 'https://framerusercontent.com/images/BQkuhn5nxw4Tv9jeqXFOM9wuf4.jpg',
  samCoordinator: 'https://framerusercontent.com/images/R0ucPhzeBWdHqnql0F2zoek0Q30.jpg',
  samAvatar: 'https://framerusercontent.com/images/TXZIu3SDVvZ1QJk0PWO3h1I16TU.jpg',
  avatar1: 'https://framerusercontent.com/images/h3MoZz2Zb6kLkIgqMgT7v6fZpM.jpg',
  avatar2: 'https://framerusercontent.com/images/5s69ajLpba7xIaxQLsibIJGi0.jpg',
  avatar3: 'https://framerusercontent.com/images/zJ6zVvjTKU0lhv0Zs9wYlRbGY.jpg',
  avatar4: 'https://framerusercontent.com/images/KStPwdAC5xDjQlxPw2M5drgj4.jpg',
  theoPhoto: 'https://framerusercontent.com/images/VQiimQ1kLYh11dpyG8fJowtoi24.jpg',
  anaPhoto: 'https://framerusercontent.com/images/3Hly8HUui7gdBpVYSfhlC4g5ScQ.jpg',
};

export const CONDITIONS: ConditionItem[] = [
  {
    id: 'hypermobility',
    num: '01',
    category: 'complex',
    name: 'Hypermobility',
    shortDesc: 'Joints that slip or sublux',
    typicalPlan: '3 to 6 months',
    headline: 'Joints that slip, sublux or never feel steady?',
    description:
      'Joints that move too far, slip out or never feel stable, often with fatigue and pain that other providers miss.',
    howWeHelp: [
      'Slow, controlled stability work',
      'Pacing built into every plan',
      'Bracing and taping when it helps',
    ],
    clinician: 'Dr. Elena Ruiz',
    ctaLabel: 'Read about hypermobility',
  },
  {
    id: 'pots',
    num: '02',
    category: 'complex',
    name: 'POTS',
    shortDesc: 'Dizzy when you stand',
    typicalPlan: '4 to 6 months',
    headline: 'Heart racing or dizzy the moment you stand up?',
    description:
      'Autonomic nervous system support using recumbent progression, heart-rate pacing, and gradual orthostatic tolerance.',
    howWeHelp: [
      'Horizontal and seated conditioning first',
      'Heart-rate and symptom-guided pacing',
      'Coordination with your cardiology team',
    ],
    clinician: 'Dr. Hannah Cho',
    ctaLabel: 'Read about POTS',
  },
  {
    id: 'exercise-intolerance',
    num: '03',
    category: 'complex',
    name: 'Exercise intolerance',
    shortDesc: 'Wiped out after activity',
    typicalPlan: '3 to 6 months',
    headline: 'Crashing for days after a “normal” workout?',
    description:
      'When standard rehab triggers post-exertional crashes, we rebuild baseline capacity below your flare threshold.',
    howWeHelp: [
      'Sub-threshold energy envelope mapping',
      'Flare-day protocols built in',
      'Breathwork and autonomic down-regulation',
    ],
    clinician: 'Dr. Hannah Cho',
    ctaLabel: 'Read about exercise intolerance',
  },
  {
    id: 'widespread-pain',
    num: '04',
    category: 'complex',
    name: 'Widespread pain',
    shortDesc: 'Pain without a clear cause',
    typicalPlan: '3 to 5 months',
    headline: 'Pain that moves around and never gets a clear answer?',
    description:
      'Gentle graded movement, nervous system calming, and targeted joint support for chronic, multi-region pain.',
    howWeHelp: [
      'Low-threat graded exposure',
      'Targeted manual therapy when helpful',
      'Practical daily pacing strategies',
    ],
    clinician: 'Dr. Elena Ruiz',
    ctaLabel: 'Read about widespread pain',
  },
  {
    id: 'ankle-sprains',
    num: '05',
    category: 'sports',
    name: 'Ankle sprains',
    shortDesc: 'The ankle that keeps rolling',
    typicalPlan: '6 to 10 weeks',
    headline: 'An ankle that keeps rolling on uneven ground?',
    description:
      'Restore proprioception, lateral stability, and reactive power so you can trust your ankle on trails and courts.',
    howWeHelp: [
      'Dynamic balance and landing mechanics',
      'Peroneal and calf strength progression',
      'Return-to-cut and trail readiness testing',
    ],
    clinician: 'Dr. Marcus Hale',
    ctaLabel: 'Read about ankle sprains',
  },
  {
    id: 'knee-rehab',
    num: '06',
    category: 'sports',
    name: 'Knee rehab',
    shortDesc: 'Back to sport after surgery',
    typicalPlan: '4 to 9 months',
    headline: 'Returning to sport after ACL or meniscus surgery?',
    description:
      'Objective strength symmetry testing and staged sport-specific progressions from early walking to full pivot.',
    howWeHelp: [
      'Dynamometer quad & hamstring symmetry checks',
      'Hop, deceleration and change-of-direction drills',
      'Clear milestone-based return-to-sport criteria',
    ],
    clinician: 'Dr. Marcus Hale',
    ctaLabel: 'Read about knee rehab',
  },
  {
    id: 'running-injuries',
    num: '07',
    category: 'sports',
    name: 'Running injuries',
    shortDesc: 'Pain that won’t settle',
    typicalPlan: '8 to 12 weeks',
    headline: 'Shin splints, Achilles or knee pain every time mileage climbs?',
    description:
      'We pair gait and load analysis with progressive tendon and strength work so you stay running while you heal.',
    howWeHelp: [
      'Video gait and cadence assessment',
      'Training load and mileage structuring',
      'Heavy slow resistance for tendon capacity',
    ],
    clinician: 'Dr. Jordan Kindsley',
    ctaLabel: 'Read about running injuries',
  },
  {
    id: 'shoulder-injuries',
    num: '08',
    category: 'sports',
    name: 'Shoulder injuries',
    shortDesc: 'Overhead pain',
    typicalPlan: '8 to 14 weeks',
    headline: 'Pinching, clicking or instability overhead?',
    description:
      'Scapular control, rotator cuff endurance, and end-range stability for climbers, swimmers, and hypermobile shoulders.',
    howWeHelp: [
      'End-range isometric and tempo control',
      'Scapular-thoracic mechanics coaching',
      'Gradual return to overhead loading',
    ],
    clinician: 'Dr. Elena Ruiz',
    ctaLabel: 'Read about shoulder injuries',
  },
];

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'maya',
    name: 'Maya',
    age: 31,
    clinic: 'Park City clinic',
    diagnosis: 'hEDS and POTS',
    metricTitle: 'Stand test',
    metricSubtitle: 'Time standing before symptoms start',
    metricSource: 'Measured in clinic',
    startLabel: 'Week 1',
    startValue: '10 min',
    endLabel: 'Month 6',
    endValue: '2 hours',
    timelineLabels: ['Week 1', 'Week 4', 'Week 8', 'Week 12', 'Month 6'],
    chartValues: [10, 22, 45, 75, 120],
    quote:
      '“I’d been told I was just anxious for eleven years. Six months in, I walked my daughter to school every day of the week.”',
    photo: IMAGES.mayaClinic,
    photoAlt:
      'Maya stands against a wall wearing a pulse oximeter while Dr. Hannah Cho checks the reading on a tablet',
  },
  {
    id: 'theo',
    name: 'Theo',
    age: 27,
    clinic: 'Salt Lake City clinic',
    diagnosis: 'ACL reconstruction',
    metricTitle: 'Quad symmetry',
    metricSubtitle: 'Operated leg vs. uninjured leg',
    metricSource: 'Measured in clinic',
    startLabel: 'Week 1',
    startValue: '58%',
    endLabel: 'Month 6',
    endValue: '96%',
    timelineLabels: ['Week 1', 'Week 4', 'Week 8', 'Week 12', 'Month 6'],
    chartValues: [58, 68, 79, 88, 96],
    quote:
      '“Having actual strength numbers at every stage took the guesswork out of getting back on skis without fear.”',
    photo: IMAGES.theoPhoto,
    photoAlt: 'Theo training in the clinic during knee rehabilitation',
  },
  {
    id: 'ana',
    name: 'Ana',
    age: 34,
    clinic: 'Virtual + Park City',
    diagnosis: 'HSD & Achilles tendinopathy',
    metricTitle: 'Pain-free run',
    metricSubtitle: 'Continuous trail distance',
    metricSource: 'Tracked weekly',
    startLabel: 'Week 1',
    startValue: '2 km',
    endLabel: 'Month 6',
    endValue: '25 km',
    timelineLabels: ['Week 1', 'Week 4', 'Week 8', 'Week 12', 'Month 6'],
    chartValues: [2, 6, 11, 18, 25],
    quote:
      '“Every other PT told me to stop running completely. Kindsley adjusted my load and got me to 25 km pain-free.”',
    photo: IMAGES.sportsRunner,
    photoAlt: 'Ana runs mid-stride along a dirt trail in the Wasatch foothills in early morning light',
  },
];

export const CLINICIANS: Clinician[] = [
  {
    id: 'jordan',
    name: 'Dr. Jordan Kindsley',
    credentials: 'PT, DPT, CSCS',
    location: 'Salt Lake City',
    quote: 'Most running injuries are a training problem in disguise. We fix both.',
    specialty: 'Runners and overuse',
    avatar: IMAGES.avatar1,
    photo: IMAGES.jordanClinic,
    photoAlt: 'Dr. Jordan Kindsley in the clinic',
  },
  {
    id: 'elena',
    name: 'Dr. Elena Ruiz',
    credentials: 'PT, DPT, OCS',
    location: 'Park City',
    quote: 'Hypermobile joints need control and trust at end range, not aggressive stretching.',
    specialty: 'Shoulders that sublux',
    avatar: IMAGES.avatar2,
    photo: IMAGES.complexCare,
    photoAlt: 'Dr. Elena Ruiz guiding a patient through shoulder stability work',
  },
  {
    id: 'hannah',
    name: 'Dr. Hannah Cho',
    credentials: 'PT, DPT',
    location: 'Park City & Virtual',
    quote: 'We pace every session around your nervous system today—flare or no flare.',
    specialty: 'Exercising with POTS',
    avatar: IMAGES.avatar3,
    photo: IMAGES.heroTreatment,
    photoAlt: 'Dr. Hannah Cho supports a patient’s elbow as she slowly raises her arm overhead',
  },
  {
    id: 'marcus',
    name: 'Dr. Marcus Hale',
    credentials: 'PT, DPT, SCS',
    location: 'Salt Lake City',
    quote: 'Objective testing tells us when your knee is truly ready—not just the calendar.',
    specialty: 'Return after ACL surgery',
    avatar: IMAGES.avatar4,
    photo: IMAGES.theoPhoto,
    photoAlt: 'Dr. Marcus Hale working on return-to-sport testing',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What if I flare after a session?',
    answer:
      'Tell us. We’d rather adjust than push. Your next session is shaped around how you’re feeling, and your plan includes exactly what to do at home on flare days.',
  },
  {
    question: 'Do I need an EDS or POTS diagnosis to book?',
    answer:
      'No. Many people come to us before they have a name for what’s happening. If we think you need a specialist, we’ll tell you who to see.',
  },
  {
    question: 'How long does a typical plan last?',
    answer:
      'Complex-care plans often run three to six months. Sports rehab depends on the injury and your season. Your written plan shows the timeline.',
  },
  {
    question: 'Can all my sessions be virtual?',
    answer:
      'Most of them, including your evaluation. Some hands-on work and testing is better in clinic, and we’ll tell you when.',
  },
  {
    question: 'I don’t live in Utah. Can you still help?',
    answer:
      'Yes. We offer virtual consultations to people anywhere in the world, scheduled around your time zone. If you need hands-on care, we can also help you find the right clinician near you.',
  },
  {
    question: 'Will you talk to my other doctors?',
    answer:
      'Yes, with your permission. We share updates with your other specialists so everyone works from the same plan.',
  },
  {
    question: 'What should I wear and bring?',
    answer:
      'Comfortable clothes you can move in, any imaging or reports you have, and whatever you usually need to stay comfortable.',
  },
];
