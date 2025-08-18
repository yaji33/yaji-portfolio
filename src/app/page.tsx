import Image from "next/image";
import AboutPage from "./about/page";

export default function Home() {
  return (
    <main className="font-sans min-h-screen text-white">
      <section
        id="home"
        className="h-screen flex flex-col mx-40 justify-center text-left gap-8"
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
          <span className="block">
            Hi, I’m <span className="text-white">Jay Bombales</span>,
          </span>
          <span className="block">
            A <span className="text-[#0095FF]">Full Stack</span> Developer,
          </span>
          <span className="block">Based in the Philippines.</span>
        </h1>

        <div className="flex gap-6 pt-20 items-center">
          <a
            href="https://www.facebook.com/jay.bombales.1"
            target="_blank"
            rel="noopener noreferrer"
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
          >
            <Image
              src="/icons/linkedin.svg"
              alt="LinkedIn"
              width={24}
              height={24}
            />
          </a>
          <button className="bg-[#0095FF] text-white px-4 py-3 rounded hover:bg-blue-600 transition ml-10">
            Download CV
          </button>
        </div>
      </section>
      <AboutPage />
      <section
        id="projects"
        className="h-screen flex items-center justify-center"
      >
        <h2 className="text-3xl font-semibold">Projects</h2>
      </section>

      <section
        id="contact"
        className="h-screen flex items-center justify-center"
      >
        <h2 className="text-3xl font-semibold">Contact</h2>
      </section>
    </main>
  );
}
