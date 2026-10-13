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
  technologies: string[];
  achievements: string[];
};

const experiences: ExperienceItem[] = [
  {
    id: 'marine-corps',
    company: 'Republic of Korea Marine Corps',
    role: 'Tactical Communications Specialist',
    date: 'Aug 2023 – Feb 2025',
    badge: '18 months',
    color: '#2563eb',
    icon: <Briefcase size={24} />,
    description:
      'Tactical communications specialist in the signal battalion directly attached to a Marine division, which ran communications for the entire division.',
    technologies: ['TICN', 'MSAP Circuits', 'IP Addressing & Subnets', 'Firewall Rules', 'Hardware Diagnostics'],
    achievements: [
      'Operated TICN (Tactical Information Communication Network) links across multiple military units, sustaining over 99% network uptime',
      'Provisioned MSAP subscriber circuits for connected units, assigning IP addresses and subnets and configuring firewall rules to restrict inbound access',
      'Diagnosed and resolved hardware and system-level issues under time-sensitive field conditions',
      'Coordinated cross-functional operations with U.S. Marine Corps teams, ensuring full interoperability',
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
    id: 'bamboo',
    company: 'Bamboo: Campus Community',
    role: 'Co-Founder & Lead Engineer',
    date: 'Jan 2026 – Present',
    badge: 'Ongoing',
    color: '#ea580c',
    icon: <Rocket size={24} />,
    description:
      'An anonymous, identity-verified campus community app for Korean international students in the U.S. — leading all engineering from the ground up.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Cloud Functions', 'OTP Auth'],
    achievements: [
      "Architected the application's data model, authentication flow, and OTP-based email verification system",
      'Designed Firestore security rules and composite indexes to support a scalable, production-grade service',
      'Load-tested counters with 1,000 concurrent events (48 events/s plateau) and built a scheduled reconciliation job with email alerts to repair counter drift',
      'Directed the technical roadmap across cloud infrastructure, notification systems, and Flutter/Dart client integration',
      'Grew the platform through active outreach, expanding from the first campus to additional schools',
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
      'Undergraduate researcher in the Algorithm-Platform Exploration for Efficient AI (APEX) Lab at the University of Minnesota, contributing to a circuit-domain foundation model project across ML systems and EDA.',
    technologies: ['Python', 'LLM APIs', 'Evaluation', 'PyTorch'],
    achievements: [
      'Wrote a Python pipeline that uses an LLM to draft descriptions of CAD, VLSI, and computer architecture figures and tables from engineering textbooks',
      'Defined the review criteria and verified about 1,300 generated outputs, correcting errors before they reached the dataset',
      'Tracked recurring failure modes, such as unrecognized figures, tables copied incorrectly, and confused AND/OR/XOR gates, to guide prompt changes',
      'Collaborated with a PhD student mentor through weekly research progress reviews',
    ],
  },
  {
    id: 'micro-lab-ta',
    company: 'Micro Lab TA',
    role: 'Undergraduate Teaching Assistant, University of Minnesota',
    date: 'Sep 2026 – Present',
    badge: 'Ongoing',
    color: '#475569',
    icon: <Wrench size={24} />,
    description:
      'Front-desk technical support at the Microlab in Smith Hall, University of Minnesota, helping students and researchers with computers, software, printing, and accounts.',
    technologies: ['IT Support', 'Troubleshooting', 'Lab Software'],
    achievements: [
      'Troubleshoot computer, software, printing, and account access issues for students and researchers',
      'Support specialized lab software, resolving installation, setup, and configuration problems',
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

            {exp.website && (
              <a
                href={exp.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline block mb-6"
              >
                Go to Website →
              </a>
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
