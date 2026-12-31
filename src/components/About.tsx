export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 flex justify-center items-center bg-black text-white"
    >
      <div className="max-w-3xl text-center">
        <h2 className="text-3xl font-bold mb-8">About Me</h2>
        <p className="text-zinc-400 text-lg leading-relaxed">
          Computer Science senior at the University of Minnesota – Twin Cities,
          graduating in May 2027, focused on backend engineering and AI.
        </p>
        <p className="text-zinc-400 text-lg leading-relaxed mt-6">
          Right now I do research in the APEX Lab, building Python pipelines that use
          LLMs to create training data for a circuit-domain AI model, and work as a
          teaching assistant in the university&apos;s Microlab. I also lead development of Bamboo, a campus community app on the App Store,
          and built its entire backend. On the
          side, I build projects like a real-time transit simulator developed with a team
          of AI agents.
        </p>
        <p className="text-zinc-400 text-lg leading-relaxed mt-6">
          Across my research, Bamboo, and personal projects, the common thread is
          building systems people actually use, from a backend that holds up under real
          traffic to tools that put AI to work. I&apos;m excited for what comes next and
          eager to keep growing as an engineer.
        </p>
      </div>
    </section>
  );
}
