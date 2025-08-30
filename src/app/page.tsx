import Image from "next/image";
import AboutPage from "./about/page";
import ProjectsPage from "./projects/page";

export default function Home() {
  return (
    <>
      <section
        id="home"
        className="px-6 sm:px-12 lg:px-20 xl:px-40 py-12 sm:py-24 min-h-screen justify-center flex items-center"
      >
        <div className="max-w-6xl mx-auto w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="block">
              Hi, I'm <span className="text-white">Jay Bombales</span>,
            </span>
            <span className="block">
              A <span className="text-[#0095FF]">Full-Stack</span> Developer,
            </span>
            <span className="block">Based in the Philippines.</span>
          </h1>
          <div className="flex flex-wrap gap-6 pt-10 lg:pt-16 items-center">
            <div className="flex gap-6 items-center">
              <a
                href="https://www.facebook.com/jay.bombales.1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/icons/facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                />
              </a>

              <a
                href="https://github.com/yaji33"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/icons/github.svg"
                  alt="Github"
                  width={24}
                  height={24}
                />
              </a>

              <a
                href="https://www.instagram.com/_yajimaybe/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/icons/instagram.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                />
              </a>

              <a
                href="https://www.linkedin.com/in/jay-bombales-157ab030b/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/icons/linkedin.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                />
              </a>
            </div>

            <button className="bg-[#0095FF] text-white px-6 py-3 rounded hover:bg-blue-600 transition-colors">
              Download Resume
            </button>
          </div>
        </div>
      </section>

      <AboutPage />
      <ProjectsPage />

      <section
        id="contact"
        className="px-6 sm:px-12 lg:px-20 xl:px-40 py-12 sm:py-24"
      >
        <div className="max-w-6xl mx-auto w-full text-center">
          <h2 className="text-3xl font-semibold">Contact</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's connect and discuss how we
            can work together to create something amazing.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:jay.bombales@example.com"
              className="bg-[#0095FF] text-white px-6 py-3 rounded hover:bg-blue-600 transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
