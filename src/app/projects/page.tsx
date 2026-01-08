"use client";

import Image from "next/image";
import ElecXusImage from "../../../public/images/elecxus.png";
import ElecXusLogo from "../../../public/images/elecxus-logo.png";
import PrivanceImage from "../../../public/images/privance.png";
import PrivanceLogo from "../../../public/images/privance-logo.png";
import AzendImage from "../../../public/images/azend.png";
import AzendLogo from "../../../public/images/azend-logo.png";
import EatEaseImage from "../../../public/images/eatease.png";
import EatEaseLogo from "../../../public/images/eatease-logo.png";
import Web3HubImage from "../../../public/images/web3-community-word-hub.png";
import Web3HubLogo from "../../../public/images/word-hub-logo.png";

export default function ProjectsPage() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="mb-20">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-4">
            02 / Works
          </p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            Featured{" "}
            <span className="text-zinc-500 italic font-light">Projects.</span>
          </h2>
        </div>

        <div className="space-y-32 md:space-y-48">
          {/* PROJECT 01: ELECXUS */}
          <div className="group grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative">
              <div className="relative w-full overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src={ElecXusImage}
                  alt="ElecXus Dashboard"
                  className="w-full h-auto object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                  placeholder="blur"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden lg:block z-10">
                <div className="bg-white p-4 w-24 h-24 flex items-center justify-center shadow-2xl">
                  <Image
                    src={ElecXusLogo}
                    alt="ElecXus Logo"
                    width={60}
                    height={60}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">
                ElecXus
              </h3>
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  A Consumer-Centric Service Management System For Albay
                  Electric Cooperative, Inc.
                </p>
                <p className="text-zinc-400 leading-relaxed text-lg font-light">
                  A centralized platform designed to modernize electric
                  cooperative workflows. It features automated lineman
                  dispatching via SMS, GIS-based complaint visualization, and a
                  data-driven energy usage estimator.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                <span>• React.js</span>
                <span>• TypeScript</span>
                <span>• Tailwind CSS</span>
                <span>• OpenStreetMap</span>
                <span>• TanStack Query</span>
                <span>• Node.js</span>
                <span>• Redis</span>
                <span>• MySQL</span>
                <span>• AWS (S3, EC2, RDS)</span>
              </div>
              <div className="pt-6">
                <a
                  href="https://elecxus.vercel.app/"
                  target="_blank"
                  className="inline-flex items-center gap-4 group/link"
                >
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover/link:text-zinc-400 group-hover/link:border-zinc-400 transition-all">
                    Visit App
                  </span>
                  <span className="text-xl group-hover/link:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT 02: PRIVANCE*/}
          <div className="group grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8 lg:order-1 order-2">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">
                Privance
              </h3>
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Privacy-First DeFi Lending Marketplace
                </p>
                <p className="text-zinc-400 leading-relaxed text-lg font-light">
                  A decentralized lending marketplace built on Zama&apos;s Fully
                  Homomorphic Encryption Virtual Machine (FHEVM), enabling
                  credit scoring and loan matching on encrypted data without
                  ever exposing sensitive financial information.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                <span>• Next.js</span>
                <span>• Zama FHEVM</span>
                <span>• Solidity</span>
                <span>• Tailwind CSS</span>
              </div>
              <div className="pt-6">
                <a
                  href="https://privance.vercel.app/"
                  target="_blank"
                  className="inline-flex items-center gap-4 group/link"
                >
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover/link:text-zinc-400 group-hover/link:border-zinc-400 transition-all">
                    Visit App
                  </span>
                  <span className="text-xl group-hover/link:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="relative lg:order-2 order-1">
              <div className="relative w-full overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src={PrivanceImage}
                  alt="Privance App"
                  className="w-full h-auto object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                  placeholder="blur"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden lg:block z-10">
                <div className="bg-white p-4 w-24 h-24 flex items-center justify-center shadow-2xl">
                  <Image
                    src={PrivanceLogo}
                    alt="Privance Logo"
                    width={60}
                    height={60}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PROJECT 03: AZEND */}
          <div className="group grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative">
              <div className="relative w-full overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src={AzendImage}
                  alt="Azend Platform"
                  className="w-full h-auto object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                  placeholder="blur"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden lg:block z-10">
                <div className="bg-white p-4 w-24 h-24 flex items-center justify-center shadow-2xl">
                  <Image
                    src={AzendLogo}
                    alt="Azend Logo"
                    width={60}
                    height={60}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">
                Azend
              </h3>
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Privacy-First Ticketing & Event Management
                </p>
                <p className="text-zinc-400 leading-relaxed text-lg font-light">
                  A privacy-centric event management platform built on the Zama
                  Protocol. It leverages Fully Homomorphic Encryption to enable
                  secure ticketing and identity verification, allowing users to
                  verify presence without revealing identity.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                <span>• Next.js</span>
                <span>• Zama Protocol</span>
                <span>• Solidity</span>
                <span>• Tailwind CSS</span>
              </div>
              <div className="pt-6">
                <a
                  href="https://azend.vercel.app/"
                  target="_blank"
                  className="inline-flex items-center gap-4 group/link"
                >
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover/link:text-zinc-400 group-hover/link:border-zinc-400 transition-all">
                    Visit App
                  </span>
                  <span className="text-xl group-hover/link:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT 04: EATEASE */}
          <div className="group grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8 lg:order-1 order-2">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">
                EatEase
              </h3>
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Decentralized Eatery Web Platform
                </p>
                <p className="text-zinc-400 leading-relaxed text-lg font-light">
                  A comprehensive web ecosystem for restaurants and local
                  eateries. Featuring advanced business and administrative
                  dashboards, it empowers local food businesses with menu
                  management, order tracking, and operational analytics.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                <span>• React.js</span>
                <span>• Tailwind CSS</span>
                <span>• Node.js</span>
                <span>• MongoDB</span>
              </div>
              <div className="pt-6">
                <a
                  href="https://eateaseweb-nine.vercel.app/"
                  target="_blank"
                  className="inline-flex items-center gap-4 group/link"
                >
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover/link:text-zinc-400 group-hover/link:border-zinc-400 transition-all">
                    Visit App
                  </span>
                  <span className="text-xl group-hover/link:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="relative lg:order-2 order-1">
              <div className="relative w-full overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src={EatEaseImage}
                  alt="EatEase Platform"
                  className="w-full h-auto object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                  placeholder="blur"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden lg:block z-10">
                <div className="bg-white p-4 w-24 h-24 flex items-center justify-center shadow-2xl">
                  <Image
                    src={EatEaseLogo}
                    alt="EatEase Logo"
                    width={60}
                    height={60}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PROJECT 05: WEB3 COMMUNITY HUB */}
          <div className="group grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative">
              <div className="relative w-full overflow-hidden bg-zinc-900 border border-white/[0.05]">
                <Image
                  src={Web3HubImage}
                  alt="Web3 Community Word Hub"
                  className="w-full h-auto object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                  placeholder="blur"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden lg:block z-10">
                <div className="bg-white p-4 w-24 h-24 flex items-center justify-center shadow-2xl">
                  <Image
                    src={Web3HubLogo}
                    alt="Web3 Hub Logo"
                    width={60}
                    height={60}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">
                Web3 Community Hub
              </h3>
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Interactive Community Sentiment Platform
                </p>
                <p className="text-zinc-400 leading-relaxed text-lg font-light">
                  Explore the collective voice of Web3 communities through
                  interactive word clouds, sentiment analysis, and data-driven
                  insights. A platform designed to visualize community
                  discussions and track emerging trends in real-time.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                <span>• React.js</span>
                <span>• TypeScript</span>
                <span>• Tailwind CSS</span>
                <span>• Supabase</span>
              </div>
              <div className="pt-6">
                <a
                  href="https://web3-community-hub.vercel.app/"
                  target="_blank"
                  className="inline-flex items-center gap-4 group/link"
                >
                  <span className="text-sm font-medium border-b border-white pb-1 group-hover/link:text-zinc-400 group-hover/link:border-zinc-400 transition-all">
                    Visit App
                  </span>
                  <span className="text-xl group-hover/link:translate-x-2 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
