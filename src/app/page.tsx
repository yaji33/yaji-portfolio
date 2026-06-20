"use client";

import Image from "next/image";
import AboutPage from "./about/page";
import Experience from "@/components/Experience";
import ProjectsPage from "./projects/page";

export default function Home() {
  const handleEmailRedirect = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hello Jay,\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}`
    );
    window.location.href = `mailto:jay.bombales@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative bg-[#0a0a0a] text-white selection:bg-white selection:text-black min-h-screen">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="max-w-7xl mx-auto h-full border-x border-white/[0.1]"></div>
      </div>

      <main className="relative z-10">
        <section
          id="home"
          className="min-h-screen flex flex-col justify-center border-b border-white/[0.1] mt-8"
        >
          <div className="max-w-7xl mx-auto w-full px-8 md:px-16">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.8] mb-12">
              <span className="block text-zinc-700 hover:text-zinc-500 transition-colors duration-500 cursor-default">
                Jay Bombales.
              </span>
              <span className="block text-white">
                Full-Stack <span className="italic font-light">Developer.</span>
              </span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <div className="md:col-span-6 lg:col-span-5">
                <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed">
                  Based in the Philippines, specializing in building
                  <span className="text-white">
                    {" "}
                    robust backend architectures{" "}
                  </span>
                  and seamless digital experiences using the modern web stack.
                </p>
              </div>

              <div className="md:col-span-6 lg:col-span-7 flex md:justify-end gap-6">
                <a
                  href="#projects"
                  className="group relative px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest overflow-hidden transition-all active:scale-95"
                >
                  <span className="relative z-10">View Projects</span>
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all active:scale-95"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="divide-y divide-white/[0.05]">
          <AboutPage />
          <Experience />
          <ProjectsPage />
          <footer
            id="contact"
            className="relative z-20 pt-32 overflow-hidden bg-[#050505] border-t border-white/[0.1] shadow-[0_-50px_100px_rgba(0,0,0,1)]"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-8 md:px-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
                <div className="lg:col-span-7 space-y-12">
                  <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.85]">
                    Ready to build <br />
                    <span className="text-zinc-500">your</span>{" "}
                    <span className="text-white italic font-light text-[0.9em]">
                      next project?
                    </span>
                  </h2>

                  <form
                    onSubmit={handleEmailRedirect}
                    className="max-w-md space-y-8"
                  >
                    <div className="border-b border-white/10 pb-2 focus-within:border-white transition-colors">
                      <p className="font-mono text-[10px] uppercase text-zinc-500 mb-2">
                        Your Name
                      </p>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="Jay Dev"
                        className="bg-transparent w-full outline-none text-xl font-light placeholder:text-zinc-800"
                      />
                    </div>
                    <div className="border-b border-white/10 pb-2 focus-within:border-white transition-colors">
                      <p className="font-mono text-[10px] uppercase text-zinc-500 mb-2">
                        Email Address
                      </p>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="hello@example.com"
                        className="bg-transparent w-full outline-none text-xl font-light placeholder:text-zinc-800"
                      />
                    </div>
                    <div className="border-b border-white/10 pb-2 focus-within:border-white transition-colors">
                      <p className="font-mono text-[10px] uppercase text-zinc-500 mb-2">
                        The Message
                      </p>
                      <textarea
                        required
                        name="message"
                        placeholder="I have a project in mind..."
                        rows={1}
                        className="bg-transparent w-full outline-none text-xl font-light placeholder:text-zinc-800 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="pt-4 flex items-center gap-4 group"
                    >
                      <span className="text-sm font-bold uppercase tracking-widest border-b border-white pb-1 group-hover:text-zinc-400 group-hover:border-zinc-400 transition-all">
                        Send Message
                      </span>
                      <span className="group-hover:translate-x-2 transition-transform">
                        →
                      </span>
                    </button>
                  </form>
                </div>
                <div className="lg:col-span-5 flex flex-col justify-between items-start lg:items-end lg:text-right gap-12">
                  <div className="space-y-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      Direct Email
                    </p>
                    <a
                      href="mailto:jay.bombales@gmail.com"
                      className="block text-2xl md:text-3xl font-medium hover:text-zinc-400 transition-colors underline decoration-zinc-800 underline-offset-8"
                    >
                      jaybombales85@gmail.com
                    </a>
                  </div>

                  <div className="space-y-6">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      Socials
                    </p>
                    <div className="flex gap-8 justify-start lg:justify-end">
                      <a
                        href="https://github.com/yaji33"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-60 hover:opacity-100 transition-all hover:scale-110"
                      >
                        <Image
                          src="/icons/github.svg"
                          alt="Github"
                          width={22}
                          height={22}
                          className="brightness-0 invert"
                        />
                      </a>
                      <a
                        href="https://www.facebook.com/jay.bombales.1/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-60 hover:opacity-100 transition-all hover:scale-110"
                      >
                        <Image
                          src="/icons/facebook.svg"
                          alt="Github"
                          width={22}
                          height={22}
                          className="brightness-0 invert"
                        />
                      </a>
                      <a
                        href="https://linkedin.com/in/jay-bombales-157ab030b/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-60 hover:opacity-100 transition-all hover:scale-110"
                      >
                        <Image
                          src="/icons/linkedin.svg"
                          alt="LinkedIn"
                          width={22}
                          height={22}
                          className="brightness-0 invert"
                        />
                      </a>
                      <a
                        href="https://www.instagram.com/_yajimaybe/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-60 hover:opacity-100 transition-all hover:scale-110"
                      >
                        <Image
                          src="/icons/instagram.svg"
                          alt="Instagram"
                          width={22}
                          height={22}
                          className="brightness-0 invert"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-20 select-none pointer-events-none">
              <h2 className="text-[14vw] leading-[0.7] font-black tracking-tighter text-white text-center uppercase whitespace-nowrap">
                Jay Bombales
              </h2>
            </div>
            <div className="py-8 border-t border-white/[0.05] flex justify-center text-[10px] uppercase tracking-[0.2em] text-zinc-600 relative z-10">
              <p>© 2026 Jay Bombales</p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
