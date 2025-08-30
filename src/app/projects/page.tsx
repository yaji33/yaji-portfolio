import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Web3CommunityImage from "../../../public/images/web3-community-word-hub.png";
import EatEaseImage from "../../../public/images/eatease.png";
import BlistImage from "../../../public/images/blist.png";

export default function ProjectsPage() {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center px-6 py-12"
    >
      <h2 className="text-3xl font-semibold mb-8">Projects</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl">
        <Card className="rounded-2xl shadow-md border border-gray-700 bg-[#1B1B1B] overflow-hidden">
          <div className="relative h-64 w-full">
            <Image
              src={Web3CommunityImage}
              alt="Web3 Community Word Hub - Interactive word cloud visualization"
              fill
              className="object-cover px-6"
            />
          </div>
          <CardHeader>
            <CardTitle className="text-xl">Web3 Community Word Hub</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-300">
              An interactive word cloud platform that explores the collective
              voice of Web3 communities through sentiment analysis and
              data-driven insights. Features real-time community discussions
              visualization and trending topic analysis.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="secondary"
                className="bg-blue-900/30 text-blue-300 border-blue-700"
              >
                React.js
              </Badge>
              <Badge
                variant="secondary"
                className="bg-purple-900/30 text-purple-300 border-purple-700"
              >
                Typescript
              </Badge>
              <Badge
                variant="secondary"
                className="bg-green-900/30 text-green-300 border-green-700"
              >
                Tailwind
              </Badge>
              <Badge
                variant="secondary"
                className="bg-yellow-900/30 text-yellow-300 border-yellow-700"
              >
                Supabase
              </Badge>
              <Badge
                variant="secondary"
                className="bg-red-900/30 text-red-300 border-red-700"
              >
                Prisma
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md border border-gray-700 bg-[#1B1B1B] overflow-hidden">
          <div className="relative h-64 w-full">
            <Image
              src={EatEaseImage}
              alt="Web3 Community Word Hub - Interactive word cloud visualization"
              fill
              className="object-cover px-6"
            />
          </div>
          <CardHeader>
            <CardTitle className="text-xl">EatEase</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-300">
              An E-Commerce web application for the side of restaurants that
              connects directly with customers, and admins that oversee the
              whole application (e.g., accepting applications) . Features
              include analytics, real-time order tracking, menu management,
              transactions, and chat support.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="secondary"
                className="bg-blue-900/30 text-blue-300 border-blue-700"
              >
                React.js
              </Badge>
              <Badge
                variant="secondary"
                className="bg-purple-900/30 text-purple-300 border-purple-700"
              >
                Typescript
              </Badge>
              <Badge
                variant="secondary"
                className="bg-green-900/30 text-green-300 border-green-700"
              >
                Tailwind
              </Badge>
              <Badge
                variant="secondary"
                className="bg-yellow-900/30 text-yellow-300 border-yellow-700"
              >
                Node.js
              </Badge>
              <Badge
                variant="secondary"
                className="bg-red-900/30 text-red-300 border-red-700"
              >
                Mongo DB
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md border border-gray-700 bg-[#1B1B1B] overflow-hidden">
          <div className="relative h-64 w-full">
            <Image
              src={BlistImage}
              alt="Web3 Community Word Hub - Interactive word cloud visualization"
              fill
              className="object-cover px-6"
            />
          </div>
          <CardHeader>
            <CardTitle className="text-xl">Blist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-300">
              A smart X (known as Twitter) interaction tracker that helps users
              consistently engage with top profiles. It utilizes the Bless
              Network, compiling TypeScript code into WebAssembly (WASM) for
              secure and deterministic execution on-chain, ensuring reliability
              and scalability for social engagement tracking.
            </p>

            <div className="flex flex-wrap gap-2">
              <Badge
                variant="secondary"
                className="bg-blue-900/30 text-blue-300 border-blue-700"
              >
                React.js
              </Badge>
              <Badge
                variant="secondary"
                className="bg-purple-900/30 text-purple-300 border-purple-700"
              >
                Typescript
              </Badge>
              <Badge
                variant="secondary"
                className="bg-green-900/30 text-green-300 border-green-700"
              >
                Tailwind
              </Badge>
              <Badge
                variant="secondary"
                className="bg-yellow-900/30 text-yellow-300 border-yellow-700"
              >
                WebAssembly
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md border border-gray-600">
          <CardHeader>
            <CardTitle>Project Four</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-300">
              Short description about project four.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
