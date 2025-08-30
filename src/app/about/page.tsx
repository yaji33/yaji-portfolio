import Timeline from "@/components/Timeline";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section
      id="about"
      className="flex items-start justify-center gap-24 py-28 px-8 "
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
              title: "Summary",
              content: (
                <p>
                  I'm a Full-stack developer with a focus on web Development.
                  I'm eager to build complex backend layers while
                  delivering seamless interfaces for users. Consistent with
                  technologies such as React.js, TypeScript, Node.js, MySQL, and
                  Supabase, with hands-on experience designing APIs,
                  Microservices Architecture, and managing databases. 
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
              content: (
                <div>
                  <p>Bachelor's Degree In Information Technology</p>
                  <p className="text-sm opacity-70">
                    Bicol University - 4th Year
                  </p>
                </div>
              ),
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
