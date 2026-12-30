'use client'

import { useState } from 'react';
import { Briefcase, Rocket, FlaskConical, Wrench } from 'lucide-react';

type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  date: string;
  badge: string;
  color: string;
  icon: React.ReactNode;
  description: string;
  website?: string;
  caseStudy?: string;
  technologies: string[];
  achievements: string[];
};

const experiences: ExperienceItem[] = [
  {
    id: 'bamboo',
    company: 'Bamboo: Campus Community',
    role: 'Co-Founder & Lead Engineer',
    date: 'Jan 2026 – Present',
    badge: 'Ongoing',
    color: '#ea580c',
    icon: <Rocket size={24} />,
    description:
      'A campus community app on the App Store for international students in the U.S., with sign-up verified by school email. I co-founded it, lead its development, and built its entire backend.',
    website: 'https://apps.apple.com/us/app/bamboo-campus-community/id6799337020',
    caseStudy: 'https://github.com/JungeuiLee/bamboo_architecture',
    technologies: ['Firebase', 'Firestore', 'Cloud Functions', 'Firebase Auth', 'Security Rules', 'JavaScript'],
    achievements: [
      'Built the entire backend and grew the app to 600+ registered students at six universities',
      'Load-tested the backend with 1,200 events hitting one post at once: zero failed writes, with a measured limit of about 48 events/sec',
      'Built one-time-code email sign-up that never reveals which emails are registered, blocking a common way attackers find accounts',
    ],
  },
  {
    id: 'ding-lab',
    company: "UMN APEX Lab",
    role: 'Undergraduate Research Assistant',
    date: 'May 2026 – Present',
    badge: 'Ongoing',
    color: '#0d9488',
    icon: <FlaskConical size={24} />,
    description:
      'Undergraduate researcher in the Algorithm-Platform Exploration for Efficient AI (APEX) Lab at the University of Minnesota, building training data for a circuit-domain AI model.',
    technologies: ['Python', 'LLM APIs', 'Prompt Engineering', 'Evaluation'],
    achievements: [
      'Built a Python pipeline that sends circuit diagrams from engineering textbooks to an LLM and saves its descriptions as training data',
      'Defined the review criteria and evaluated 1,700+ AI-generated descriptions, finding that 77% contained technical errors',
      "Grouped the model's recurring mistakes (misread tables, mixed-up logic gates) and rewrote prompts to fix them, reducing corrections",
    ],
  },
  {
    id: 'micro-lab-ta',
    company: 'University of Minnesota Microlab',
    role: 'Undergraduate Teaching Assistant',
    date: 'Sep 2026 – Present',
    badge: 'Ongoing',
    color: '#475569',
    icon: <Wrench size={24} />,
    description:
      'Front-desk IT support at the Microlab in Smith Hall, University of Minnesota, for students and researchers.',
    technologies: ['IT Support', 'Windows', 'Linux', 'Troubleshooting'],
    achievements: [
      'Provide front-desk IT support, fixing login, account, software, and printing problems',
      'Troubleshoot and maintain 20 Windows and Linux lab computers so they are ready for classes and research',
      'Install specialized lab software and help students and researchers set it up',
    ],
  },
  {
    id: 'boom-communications',
    company: 'Boom Communications',
    role: 'Software Engineer Intern',
    date: 'Mar 2025 – Aug 2025',
    badge: '6 months',
    color: '#2563eb',
    icon: <Briefcase size={24} />,
    description:
      "Built and maintained an architecture design studio's web platform in React, at a company based in Daegu, South Korea.",
    technologies: ['React', 'JavaScript', 'Responsive Design', 'UI/UX'],
    achievements: [
      'Built new features and maintained existing pages for the platform in React',
      'Designed reusable components to keep layout consistent across pages',
      'Resolved responsiveness issues across desktop and mobile based on designer feedback',
    ],
  },
  {
    id: 'marine-corps',
    company: 'Republic of Korea Marine Corps',
    role: 'Tactical Communications Specialist',
    date: 'Aug 2023 – Feb 2025',
    badge: '18 months',
    color: '#2563eb',
    icon: <Briefcase size={24} />,
    description:
      'Tactical communications specialist in the Intelligence & Communications Battalion of the ROK 1st Marine Division, during mandatory military service.',
    technologies: ['TICN', 'MSAP Base Station', 'HF/VHF Radio', 'IP Addressing', 'Antenna Installation'],
    achievements: [
      'Integrated U.S. and Korean Marine Corps radio systems in a combined exercise (KMEP), enabling direct contact between forces',
      'Operated TICN (Tactical Information Communication Network) links and a mobile communications base station (MSAP), keeping HF/VHF radio networks running 24/7',
      'Served as an English–Korean interpreter between U.S. and Korean Marine Corps teams during Ulchi Freedom Shield',
    ],
  },
];

function ExperienceCard({ exp }: { exp: ExperienceItem }) {
  const [selected, setSelected] = useState(false);

  return (
    <>
      <div
        onClick={() => setSelected(true)}
        className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 cursor-pointer hover:border-zinc-600 transition"
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-lg text-white">{exp.company}</h3>
          <span className="text-xs whitespace-nowrap px-3 py-1 rounded-full bg-zinc-800 text-zinc-300">
            {exp.badge}
          </span>
        </div>
        <p className="text-sm text-zinc-400">{exp.role}</p>
        <p className="text-xs text-zinc-500 mt-1">{exp.date}</p>
        <p className="text-sm text-zinc-400 mt-3">{exp.description}</p>
      </div>

      {selected && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 px-4"
          onClick={() => setSelected(false)}
        >
          <div
            className="bg-zinc-900 p-8 rounded-xl shadow-lg max-w-lg w-full text-left relative max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(false)}
              className="absolute top-3 right-3 text-zinc-400 hover:text-white"
            >
              ✕
            </button>

            <div className="mb-4">
              <h3 className="text-xl font-bold">{exp.company}</h3>
              <p className="text-zinc-300">{exp.role}</p>
              <p className="text-sm text-zinc-500">{exp.date}</p>
            </div>

            <p className="text-zinc-300 mb-4">{exp.description}</p>

            {(exp.website || exp.caseStudy) && (
              <div className="flex flex-col gap-2 mb-6">
                {exp.website && (
                  <a
                    href={exp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline w-fit"
                  >
                    Download on the App Store →
                  </a>
                )}
                {exp.caseStudy && (
                  <a
                    href={exp.caseStudy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline w-fit"
                  >
                    Architecture Case Study →
                  </a>
                )}
              </div>
            )}

            <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-2">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-zinc-700 text-sm text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-2">
              Key Achievements
            </h4>
            <ul className="list-disc list-inside space-y-1 text-zinc-300">
              {exp.achievements.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-black text-white">
      <h2 className="text-3xl font-bold mb-16 text-center">Experience</h2>

      <div className="relative max-w-5xl mx-auto">
        {/* central line */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-zinc-700" />

        <div className="flex flex-col gap-12 md:gap-20">
          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={exp.id} className="relative grid grid-cols-1 md:grid-cols-2 md:gap-16">
                {/* dot */}
                <div className="hidden md:block absolute left-1/2 top-8 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-zinc-600 z-10" />

                {isLeft ? (
                  <>
                    <ExperienceCard exp={exp} />
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <ExperienceCard exp={exp} />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
