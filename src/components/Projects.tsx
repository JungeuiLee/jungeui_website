'use client'

import { useState } from "react";
import Image from "next/image";

type Project = {
  title: string;
  tech: string;
  summary: string;
  description: string;
  image?: string;
  github?: string;
  appstore?: string;
  article?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Real-Time Transit Simulator",
    tech: "TypeScript, Node.js, WebSocket, AI Agents (Claude Code)",
    summary:
      "A real-time transit simulator built with a multi-agent AI workflow, where a reviewer agent caught all 10 planted bugs.",
    description:
      "A real-time bus and train simulator in TypeScript: a Node.js server runs a separate simulation for each user and streams it over WebSocket to a live map in the browser. I built it with a multi-agent AI workflow \u2014 one agent wrote code, a separate reviewer agent checked each file against the specification, and automatic type, lint, and test checks ran after every edit. To prove the checks worked, I planted 10 bugs: the reviewer agent caught all 10 with no false alarms, while type and lint checks caught none. The app is covered by 283 unit tests and 87 end-to-end tests that run on every code change.",
    image: "/transitSimulator.png",
    github: "https://github.com/JungeuiLee/visual-transit-simulator",
  },
  {
    title: "I-94 Traffic Prediction",
    tech: "Python, PyTorch, scikit-learn, pandas",
    summary:
      "Predicts hourly I-94 traffic with kNN and a PyTorch neural network, cutting error by 86% versus a baseline.",
    description:
      "Predicts hourly westbound traffic on I-94 in Minneapolis\u2013St. Paul from time and weather data. I cleaned 48,000 raw records (sensor errors, 7,600+ duplicate hours) into a 40,000-row dataset and compared linear regression, k-nearest neighbors, and a PyTorch neural network. kNN cut average error by 86% versus a mean baseline. A key finding: weather data added noise \u2014 using only time features cut kNN's average error from 512 to 243 cars per hour. To prevent data leakage, models were trained on 2012\u20132016, tuned on 2017, and tested only on 2018.",
    image: "/i94Traffic.png",
    github: "https://github.com/JungeuiLee/i94-traffic-prediction",
  },
  {
    title: "Computer Networks Projects",
    tech: "Python, TCP Sockets, Mininet, POX/OpenFlow, GCP",
    summary:
      "A multiplayer TCP server on Google Cloud, a reliable data transfer protocol (Go-Back-N), and a self-learning SDN switch.",
    description:
      "Three networking projects, each at a different layer of the stack. A multithreaded TCP trivia server and client that exchange newline-delimited JSON messages, deployed on a Google Cloud VM behind firewall rules. A Go-Back-N sender and receiver with a 7-packet sliding window over 3-bit sequence numbers, cumulative ACKs, checksums, and a single retransmission timer, tested over a lossy, corrupting channel. And a POX OpenFlow controller that turns switches into self-learning Ethernet switches \u2014 installing forward and reverse flow rules for known hosts and flooding unknown destinations \u2014 measured on Mininet topologies with ping and iPerf.",
    image: "/networksMininet.png",
    github: "https://github.com/JungeuiLee/computer-networks-projects",
  },
  {
    title: "Course Scheduler (CSP)",
    tech: "Python, matplotlib",
    summary:
      "Builds conflict-free course schedules and compares three search strategies; the best removed all backtracking (409 \u2192 0).",
    description:
      "Models university course scheduling as a Constraint Satisfaction Problem and compares three search strategies — plain backtracking, MRV + Degree heuristics, and MAC (AC-3) constraint propagation — across datasets of 6, 15, and 20 courses plus a deliberately unsolvable instance. MRV + Degree eliminated backtracking entirely (409 → 0) on the largest solvable case, while MAC proved unsatisfiability in a single backtrack versus 316 for plain backtracking.",
    image: "/courseSchedulerCSP.png",
    github: "https://github.com/JungeuiLee/course-scheduler-csp",
    article:
      "https://drive.google.com/file/d/16eIA5p-xOLwg4jLSJHJIepuIMavdFd1t/view?usp=sharing",
  },
  {
    title: "GPU Image Editor",
    tech: "C++, OpenGL, GLSL",
    summary:
      "A GPU-accelerated image editor in C++ with a custom OpenGL rendering pipeline and shader-based filters.",
    description:
      "A GPU-accelerated 2D image editor with a custom OpenGL rendering pipeline — draw and erase on images with configurable RGB colors, shader-based filters, and texture handling tuned for real-time rendering. Built around reusable classes (Application, Window, Image, Texture, ShaderProgram, Glyph, Quad) with explicit copy constructors, assignment operators, and destructors for manual memory management.",
    image: "/GPUImageEditor.png",
    github: "https://github.com/JungeuiLee/GPU_Image_Editor",
  },
  {
    title: "GPU Video Editor (Team Project)",
    tech: "C++, OpenGL, GLFW, FFmpeg, FreeType, GTest",
    summary:
      "A multi-track desktop video editor that exports MP4; I built the blur filter.",
    description:
      "Team project. A desktop video editor built on a timeline model: multiple tracks hold image, video, text, and caption assets behind one unified interface, and the renderer composites them frame by frame with alpha blending. Export runs through FFmpeg (H.264/MP4, plus PNG/JPEG/BMP stills) behind a facade that hides the codec and color-space conversion. The filter system is a Strategy hierarchy \u2014 Gaussian blur, directional Sobel edge detection, threshold, greyscale, and mean blur \u2014 with CPU reference implementations verified by a GTest suite and equivalent GLSL shader paths for the interactive editor. My part was the blur filter.",
    image: "/videoEditorUI.png",
    github: "https://github.com/JungeuiLee/GPU_Video_Editor",
  },
  // Hidden from the grid (Bamboo is covered under Experience; the portfolio is this site).
  // Uncomment to show them again (add a `summary` field first).
  /*
  {
    title: "Bamboo: Campus Community",
    tech: "Firebase (Firestore, Auth, Cloud Functions), JavaScript",
    description:
      "A live iOS app on the App Store \u2014 a campus community for international students in the U.S., where sign-up requires a school email. I lead its development and built its entire backend: the Firestore data model with each school's content kept separate by security rules, a one-time-code email sign-up built so that registered and unregistered addresses behave identically (preventing account enumeration), notifications created only on the server through Cloud Functions, and a scheduled job that recalculates counts to fix drift under heavy traffic. 600+ registered students at six universities so far.",
    appstore: "https://apps.apple.com/us/app/bamboo-campus-community/id6799337020",
    github: "https://github.com/JungeuiLee/bamboo_architecture",
  },
  {
    title: "Jungeui Portfolio",
    tech: "Next.js, TypeScript, React, Tailwind CSS",
    description:
      "This site. Built with Next.js and TypeScript, focusing on type-safe reusable components, responsive layout, and a structure that stays easy to extend as new work gets added.",
    image: "/jungeuiPortfolio.png",
    github: "https://github.com/JungeuiLee/jungeui_website",
    demo: "https://jungeui-website.vercel.app/",
  },
  */
  // Temporarily hidden — early self-taught practice projects.
  // Uncomment to show them again.
  /*
  {
    title: "Online Store Clone",
    tech: "HTML, CSS, JavaScript",
    description:
      "A multi-page online fashion store clone built while self-teaching front-end fundamentals — product sections, category pages, and responsive layout using only HTML, CSS, and JavaScript.",
    image: "/RandomWalk.png",
    github: "https://github.com/JungeuiLee/randonWalk-clone",
  },
  {
    title: "First Portfolio",
    tech: "HTML, CSS, JavaScript",
    description:
      "My first self-taught web project. Covered page structure, layout design, and basic interaction, and set up the move into modern front-end frameworks.",
    image: "/personalWebsite.png",
    github: "https://github.com/JungeuiLee/personalWebsite",
  },
  */
];

function ProjectLinks({ proj }: { proj: Project }) {
  const links = [
    proj.appstore && { href: proj.appstore, label: "App Store: Download the App →" },
    proj.github && { href: proj.github, label: "GitHub: Go to Repository →" },
    proj.article && { href: proj.article, label: "Article: Go to Google Drive →" },
    proj.demo && { href: proj.demo, label: "Live: Visit Site →" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <div className="mt-6 flex flex-col gap-3">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline w-fit"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ proj }: { proj: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article
        onClick={() => setOpen(true)}
        className="flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-zinc-600 transition"
      >
        <div className="relative w-full h-48 bg-zinc-950 border-b border-zinc-800">
          {proj.image && (
            <Image
              src={proj.image}
              alt={proj.title}
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-contain"
            />
          )}
        </div>
        <div className="flex flex-col flex-1 p-6">
          <h3 className="text-lg font-semibold">{proj.title}</h3>
          <p className="text-sm text-zinc-500 mt-1">{proj.tech}</p>
          <p className="text-zinc-400 mt-4 leading-relaxed flex-1">{proj.summary}</p>
          <span className="text-sm text-blue-400 mt-5">View details →</span>
        </div>
      </article>

      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-zinc-900 p-8 rounded-xl shadow-lg max-w-2xl w-full text-left relative max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-zinc-400 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold pr-6">{proj.title}</h3>
            <p className="text-sm text-zinc-500 mt-1">{proj.tech}</p>
            {proj.image && (
              <div className="relative w-full h-64 my-6 rounded-lg overflow-hidden bg-zinc-950 border border-zinc-800">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain"
                />
              </div>
            )}
            <p className="text-zinc-300 leading-relaxed">{proj.description}</p>
            <ProjectLinks proj={proj} />
          </div>
        </div>
      )}
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-black text-white">
      <h2 className="text-3xl font-bold mb-16 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((proj) => (
          <ProjectCard key={proj.title} proj={proj} />
        ))}
      </div>
    </section>
  );
}
