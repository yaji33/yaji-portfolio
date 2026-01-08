import Image from "next/image";

const SKILLS = [
  "devicon-html5-plain",
  "devicon-css3-plain",
  "devicon-javascript-plain",
  "devicon-typescript-plain",
  "devicon-php-plain",
  "devicon-python-plain",
  "devicon-csharp-plain",
  "devicon-solidity-plain",
  "devicon-react-original",
  "devicon-nextjs-original",
  "devicon-laravel-original",
  "devicon-tailwindcss-original",
  "devicon-nodejs-plain",
  "devicon-express-original",
  "devicon-nestjs-original",
  "devicon-mysql-original",
  "devicon-postgresql-plain",
  "devicon-supabase-plain",
  "devicon-redis-plain",
  "devicon-git-plain",
  "devicon-figma-plain",
  "devicon-vercel-original",
  "devicon-docker-plain",
  "devicon-amazonwebservices-plain-wordmark",
];

export default function AboutPage() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="mb-16 md:mb-24">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-4">
            01 / Biography
          </p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            About <span className="text-zinc-500 italic font-light">Me.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-6">
              <div className="relative w-full aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src="/images/me.jpg"
                  alt="Jay Bombales"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-20 md:space-y-32">
            <div className="max-w-2xl">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-8">
                Summary
              </h3>
              <p className="text-xl md:text-3xl font-light leading-snug tracking-tight text-zinc-300">
                I'm a{" "}
                <span className="text-white font-medium">
                  Full-stack developer
                </span>{" "}
                eager to build complex backend layers while delivering seamless
                interfaces. Consistent with technologies like React, TypeScript,
                and Node.js, with hands-on experience in
                <span className="italic"> Microservices Architecture</span> and
                database management.
              </p>
            </div>
            <div className="border-y border-white/[0.05] py-12 md:py-16 overflow-hidden pause-on-hover">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-12">
                Technical Stack
              </h3>
              <div className="animate-marquee">
                {[...SKILLS, ...SKILLS].map((skill, idx) => (
                  <div
                    key={idx}
                    className="mx-8 md:mx-12 text-5xl md:text-6xl text-zinc-700 hover:text-white transition-colors cursor-default"
                  >
                    <i className={skill}></i>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-8">
                  Education
                </h3>
                <div className="space-y-3">
                  <p className="text-xl font-medium tracking-tight">
                    Bicol University
                  </p>
                  <p className="text-zinc-500 text-sm">
                    Bachelor's in Information Technology
                  </p>
                  <p className="font-mono text-[10px] text-zinc-600 bg-white/5 inline-block px-2 py-1">
                    4TH YEAR • 2022 — PRESENT
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-8">
                  Interests
                </h3>
                <div className="grid grid-cols-2 gap-6 text-sm text-zinc-400">
                  <ul className="space-y-3">
                    <li>Cloud Infra</li>
                    <li>DevOps</li>
                  </ul>
                  <ul className="space-y-3">
                    <li>AI/ML</li>
                    <li>Blockchain</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
