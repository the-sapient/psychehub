import { Product, CommunityStat, Testimonial } from '../types';

import mmcExactFlyer from '../assets/images/mmc_exact_flyer_1782831979883.jpg';
import mysteriousPsychologyFlyer from '../assets/images/mysterious_psychology_flyer_1782835277345.jpg';

export const COMMUNITY_STATS: CommunityStat[] = [
  {
    value: "100+",
    label: "Active Members",
    subtext: "Mastering marketing psychology & copywriting"
  },
  {
    value: "₦50M+",
    label: "Member Earnings Generated",
    subtext: "Verified earnings across copywriting & affiliate structures"
  },
  {
    value: "98%",
    label: "Success Satisfaction Rate",
    subtext: "Backed by direct daily personal mentorship"
  },
  {
    value: "100%",
    label: "No-Guesswork Feedback",
    subtext: "On actual client copy drafts from Sagacious Tehilla"
  }
];

export const GLOBAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Elena Vance",
    role: "Newsletter Creator & Strategist",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    quote: "Joining the Mystery Mastery Community (MMC) was the single highest-ROI decision of my career. The MMC doubled my client closing rates, and I launched my first $10k cohort using the Profit Playbook within 45 days.",
    resultMetric: "+$12,400/mo Revenue",
    productUsed: "Mystery Mastery Community (MMC) & Profit Playbook"
  },
  {
    id: "t3",
    name: "MmeSoma",
    role: "Mysterious Psychology Student",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    quote: "I read through Hack Her Soul Hijack His Brain. It revealed dark secrets that actually scared me. I realized someone had used these exact patterns on me before. This community gives you absolute clarity.",
    resultMetric: "Subconscious behavior reading",
    productUsed: "Mysterious Psychology"
  }
];

export const PRODUCTS_DATA: Record<string, Product> = {
  'mysterious-psychology': {
    id: 'mysterious-psychology',
    slug: 'mysterious-psychology',
    name: 'Mysterious Psychology',
    tagline: 'A Psychology Learning Community For People Who Want to Understand Human Behaviour at a Level Most People Will Never Reach.',
    heroHeadline: 'The Secret Psychology of Human Behaviour, Influence & Decision Making',
    heroSubheadline: 'Join Africa\'s elite psychology-oriented learning community to master persuasion, build genuine relationships, and read people with absolute clarity.',
    shortDescription: 'Access the foundational Hack Her Soul Hijack His Brain core book, 7 unpublished psychology books, Telegram mentorship hub, and video/audio demonstrations.',
    price: 47000,
    originalPrice: 107700,
    currencySymbol: '₦',
    currencySuffix: 'NGN',
    rating: 4.97,
    reviewCount: 520,
    badge: '18+ Mature Community',
    heroImage: mysteriousPsychologyFlyer,
    socialProofSnippet: 'Over 520+ active students are already mastering human behaviour inside.',
    keyBenefits: [
      {
        title: "The Foundational Book",
        description: "Hack Her Soul, Hijack His Brain - the definitive watch-me-do-it book on conversational psychology.",
        iconName: "BookOpen"
      },
      {
        title: "7 Unpublished Books",
        description: "Exclusive secret titles like Play With Emotions, Judas Psychology, and Nonsense Can Sell.",
        iconName: "Crown"
      },
      {
        title: "Real Practical Demonstrations",
        description: "Watch actual recordings and see screenshots of psychological techniques applied in real life.",
        iconName: "Cpu"
      },
      {
        title: "Telegram Mentorship Hub",
        description: "Lifetime access to direct questions, answers, and over 30+ unpublished letters.",
        iconName: "Users"
      },
      {
        title: "Relationship Mastery",
        description: "Learn to build trust quickly, recognize early patterns of dishonesty, and protect yourself.",
        iconName: "ShieldCheck"
      }
    ],
    problemAgitate: {
      headline: "Why Most People Struggle with Other Humans",
      subheadline: "Most courses teach surface-level persuasion tactics, scripts, and hollow templates that fail in real conversations:",
      painPoints: [
        "You say the right things and make logical sense, but they still walk away or reject you.",
        "You get betrayed by people you trusted because you didn't know the silent warning signs to look for.",
        "You keep running into invisible walls in sales, marketing, and copywriting, with zero response from clients.",
        "You study body language and influence from a distance, but the moment you apply it, it feels unnatural and forced.",
        "You carry the burden of trying to persuade without understanding the core foundation of human decision-making."
      ]
    },
    solutionSection: {
      headline: "The Mysterious Psychology Paradigm: Understand Human Behaviour at the Root",
      subheadline: "Stop memorizing scripts. Master the underlying foundation of human psychology so you always know what a person needs to hear:",
      transformationPoints: [
        "You do not need to memorize scripts, because you understand what the person needs to hear.",
        "You do not need to manipulate, because you understand what actually moves people.",
        "You do not get blindsided by people who mean you harm, because you can read patterns before they reveal themselves.",
        "You do not wonder why your marketing is not converting, because you understand the psychological triggers."
      ]
    },
    featuresIncluded: [
      {
        title: "Foundational Book: Hack Her Soul, Hijack His Brain",
        subtitle: "The complete watch-me-do-it psychology bible.",
        bullets: [
          "Core frameworks for reading human decisions in sales, relationships, and daily life.",
          "Demonstrated application with real conversations, not dry theory.",
          "Normally sold at ₦50,000 NGN — included free inside your membership."
        ]
      },
      {
        title: "7 Unpublished Secret Psychology Books",
        subtitle: "Exclusive library not sold anywhere else.",
        bullets: [
          "Play With Emotions & Big Idea Extension: emotional influence and attention control.",
          "48 Laws of Verbal War & How to Know Who Is Fake: pattern recognition for detecting dishonesty.",
          "Judas Psychology & How to Conquer the Male Ego: understanding betrayal and ego-driven behaviour."
        ]
      },
      {
        title: "Telegram Mentorship & The Psychology Hub",
        subtitle: "Direct lifetime mentorship from Sagacious Tehilla.",
        bullets: [
          "Lifetime access to ask questions on human behaviour and receive direct answers.",
          "Over 30 unpublished inner-community letters on advanced psychology applications.",
          "Weekly breakdowns and updates of real-life interactions."
        ]
      },
      {
        title: "Practical Video & Audio Demonstrations",
        subtitle: "Real conversations. Real people. Real outcomes.",
        bullets: [
          "The full recording of how Sagacious identified a fraudster using only text message patterns.",
          "A breakdown of how to build trust before the other person realizes it is happening.",
          "Real screenshots showing sales happening without urgency, pressure, or hype."
        ]
      }
    ],
    testimonials: [
      {
        id: "mp1",
        name: "Abdul",
        role: "Sales Professional",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        quote: "I found Hack Her Soul Hijack His Brain incredibly eye opening. One of the real practical examples taught made me realize how powerful I am as a sales person, and it shows me how to use it without it being obvious.",
        resultMetric: "Sales Influence Mastery"
      },
      {
        id: "mp2",
        name: "MmeSoma",
        role: "Active Community Member",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
        quote: "I have read through Hack her soul Hijack his brain and honestly am scared of the info contained there... I also realised someone actually used these exact patterns on me before, without my awareness. That kind of clarity is what this community produces.",
        resultMetric: "Anti-Manipulation Guard"
      },
      {
        id: "mp3",
        name: "Eniola Daniel",
        role: "Copywriter & Strategist",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
        quote: "Of all your books that I have read, this one is dangerously different. The Open Loop strategy you used makes you want more of the book. The book is hypnotic.",
        resultMetric: "Hypnotic Writing Skill"
      }
    ],
    faqs: [
      {
        question: "1. How do I access the ebook and all bonuses after joining?",
        answer: "You will receive everything directly on your smartphone as soon as you send your payment confirmation."
      },
      {
        question: "2. Is installment payment available?",
        answer: "Yes.\n\nYou can begin with a minimum of 10,000 NGN. The balance is due within one month. You will be given two payment windows to complete it. Even on installment, you will receive immediate access to a selection of the bonuses and resources to get started."
      },
      {
        question: "3. Will I get access to everything on installment?",
        answer: "Not immediately. Full access is granted on full payment. But you will receive enough to begin learning and applying right away."
      },
      {
        question: "4. Is there an age restriction to join this community?",
        answer: "Yes. The Mysterious Psychology Community is open to adults who are 18 years and above. This is not a marketing device. It is a genuine requirement.\n\nThe material inside covers psychological influence at a practical depth. It requires emotional maturity and responsible intent to apply correctly. We have had situations where younger students attempted to access the material. When identified, their access was revoked without refund."
      }
    ],
    ctaButtonText: "Tap Here to Join Mysterious Psychology Now - ₦47,000",
    link: "https://wa.link/q5led9"
  }
};

export const GLOBAL_FAQS = [
  {
    question: "What exactly is Mystery Mastery Community (MMC)?",
    answer: "Mystery Mastery Community (MMC) is Africa's premier learning and earning ecosystem for copywriting, marketing psychology, and behavioral mastery. Founded and led by expert copywriter Sagacious Tehilla, we combine in-depth training (including the foundational 'Hack Her Soul, Hijack His Brain' book and 7 unpublished psychology books) with daily personal mentorship, tested marketing assets, and a high-yield affiliate reselling structure to help members master client acquisition, read human behavior, and build sustainable independent income."
  },
  {
    question: "How does the SPA view switching work?",
    answer: "Our platform operates as a seamless single-page application (SPA). When you click between Home and dedicated product views, the application dynamically swaps high-converting sales environments instantly with smooth fade transitions."
  },
  {
    question: "Can I upgrade to the All-Access MMC Bundle later?",
    answer: "Yes! If you purchase an individual system today, you can easily upgrade to unlock all 3 flagship systems plus private MMC mastermind access at a pro-rated discount."
  },
  {
    question: "What if I have questions or get stuck implementing?",
    answer: "Every purchase includes direct access to our private community and Telegram mentorship hub. Plus, Sagacious Tehilla provides direct daily feedback on copy drafts, active client projects, and traffic strategies so you are never left to figure things out alone."
  }
];
