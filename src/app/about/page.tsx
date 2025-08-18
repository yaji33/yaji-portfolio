import Timeline from "@/components/Timeline";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section
      id="about"
      className="flex items-start justify-center gap-24 py-20 px-8"
    >
      <div className="flex-shrink-0 sticky top-20">
        <Image
          src="/images/me.png"
          alt="About Me"
          width={355}
          height={412}
          className="rounded-lg shadow-lg"
        />
      </div>
      <div className="max-w-3xl w-full">
        <h2 className="text-2xl font-bold mb-8">About Me</h2>
        <Timeline
          items={[
            {
              title: "Introduction",
              content: (
                <p>
                  I started with C, where I built a strong foundation in
                  programming. Then I moved to Java, where I was introduced to
                  OOP and other core principles. Now, I focus in full-stack web
                  development which I'm currently good at - passionate about
                  creating modern applications that connect design,
                  functionality, and performance. I'm always eager to continue
                  learning and refining my skills.
                </p>
              ),
            },
            {
              title: "Technologies",
              content: (
                <div className="flex flex-wrap gap-4">
                  <i className="devicon-html5-plain text-4xl"></i>
                  <i className="devicon-css3-plain text-4xl"></i>
                  <i className="devicon-javascript-plain text-4xl"></i>
                  <i className="devicon-typescript-plain text-4xl"></i>
                  <i className="devicon-php-plain text-4xl"></i>
                  <i className="devicon-python-plain text-4xl"></i>
                  <i className="devicon-csharp-plain text-4xl"></i>
                  <i className="devicon-react-original text-4xl"></i>
                  <i className="devicon-nextjs-original-wordmark text-4xl"></i>
                  <i className="devicon-laravel-original text-4xl"></i>
                  <i className="devicon-bootstrap-plain text-4xl"></i>
                  <i className="devicon-tailwindcss-original text-4xl"></i>
                  <i className="devicon-nodejs-plain-wordmark text-4xl"></i>
                  <i className="devicon-mongodb-plain text-4xl"></i>
                  <i className="devicon-mysql-original text-4xl"></i>
                  <i className="devicon-supabase-plain text-4xl"></i>
                  <i className="devicon-git-plain text-4xl"></i>
                  <i className="devicon-figma-plain text-4xl"></i>
                </div>
              ),
            },
            {
              title: "Education",
              content: "BSIT Undergraduate (4th Year), Bicol University",
            },
            {
              title: "Certifications",
              content: "Test",
            },
            {
              title: "Interests",
              content: (
                <div className="grid grid-cols-3 gap-6 w-full">
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Cloud Infrastructures</li>
                    <li>DevOps</li>
                    <li>Big Data Analysis</li>
                  </ul>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>AI/ML</li>
                    <li>AI Engineering</li>
                    <li>AI Automation</li>
                  </ul>
                  <ul className="space-y-1 ">
                    <li>Blockchain Development</li>
                  </ul>
                </div>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}
