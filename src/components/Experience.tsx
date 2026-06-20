import Image from "next/image";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="mb-16 md:mb-24">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-4">
            02 / Experience
          </p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            Featured{" "}
            <span className="text-zinc-500 italic font-light">
              Recognition.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">

          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-black bg-white px-3 py-1">
                  Grand Winner
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-400 bg-white/[0.06] px-3 py-1">
                  Social Services
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tighter">
                MyNagAlaga
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                1st Naga City Mayoral Hackathon · Naga City · 2026
              </p>
            </div>

            <div className="space-y-4 text-zinc-400 text-lg font-light leading-relaxed">
              <p>
                MyNagAlaga started as our hackathon entry for the Social
                Services track — built around one idea:{" "}
                <span className="text-white italic">
                  verify once, use everywhere.
                </span>{" "}
                A citizen proves their status once and that verification follows
                them across every future welfare request.
              </p>
              <p>
                The system gives barangay staff their own case management layer
                while giving City Hall a city-wide view without removing
                decisions from the barangay level. Won{" "}
                <span className="text-white font-medium">
                  Grand Winner — Social Services
                </span>{" "}
                out of nearly 200 submissions.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mb-3">
                  My Role
                </p>
                <p className="text-white font-medium">
                  Lead & Full-Stack Developer
                </p>
                <p className="text-zinc-500 text-sm mt-1">
                  System architecture, full-stack implementation, database
                  design, and AI-assisted review integration.
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mb-3">
                  Stack
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                  <span>• Next.js</span>
                  <span>• TypeScript</span>
                  <span>• Tailwind CSS</span>
                  <span>• Node.js</span>
                  <span>• PostgreSQL</span>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mb-3">
                  What We Built
                </p>
                <ul className="space-y-2 text-sm text-zinc-400 font-light">
                  <li className="flex gap-3">
                    <span className="text-zinc-600 shrink-0">—</span>
                    Unified citizen registry with one-time status verification
                  </li>
                  <li className="flex gap-3">
                    <span className="text-zinc-600 shrink-0">—</span>
                    Barangay-level case & welfare management
                  </li>
                  <li className="flex gap-3">
                    <span className="text-zinc-600 shrink-0">—</span>
                    AI-assisted duplicate flagging & application scoring
                  </li>
                  <li className="flex gap-3">
                    <span className="text-zinc-600 shrink-0">—</span>
                    City-wide liveability index dashboard
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 h-full">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src="/images/relevant-exp-1.jpg"
                  alt="MyNagAlaga — 1st Naga City Mayoral Hackathon"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src="/images/relevant-exp-2.jpg"
                  alt="MyNagAlaga — hackathon presentation"
                  fill
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src="/images/relevant-exp-3.jpg"
                  alt="MyNagAlaga — award ceremony"
                  fill
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
