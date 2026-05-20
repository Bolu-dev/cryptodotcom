import newcrypcoin from "@/public/newcrypcoin.png";
import bit from "@/public/bit.jpg";

import Image from "next/image";
import Link from "next/link";

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={newcrypcoin}
          alt="crypto background"
          fill
          className="object-cover opacity-20"
          quality={75}
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0a0a0f] via-[#0a0a0fcc] to-transparent" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto pt-40 px-8 flex flex-col lg:flex-row items-center justify-between w-full">
        {/* Left */}
        <div className="max-w-xl">
          <span className="inline-block bg-purple-primary/20 border border-purple-primary text-purple-light px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest mb-6">
            🚀Safer Web3 is here
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Invest Smart,
            <br />
            <span className="text-purple-light">Grow Fast</span>
            <br />
            Only on Web3.
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Your crypto, DeFi, and NFTs all in one place [ secure, simple, and
            decentralized ]. Join millions of investors building wealth on the
            blockchain.
          </p>
          <div className="flex gap-4">
            <Link
              href="/coins"
              className="border border-purple-primary text-purple-light hover:bg-purple-primary/20 px-5 py-5 rounded-full font-bold text-lg transition-all"
            >
              View Trending Coins
            </Link>
            <Link
              href="/login"
              className="bg-purple-primary hover:bg-purple-light text-white px-5 py-5 rounded-full font-bold text-lg transition-all glow"
            >
              Get Started →
            </Link>
          </div>
        </div>
        {/* ← closes Left */}
        {/* Right */}
        <div className="hidden lg:flex justify-center items-center relative">
          <div className="absolute w-[450px] h-[450px] rounded-full bg-purple-primary/20 blur-3xl" />
          <div className="relative z-10 w-[500px] h-[500px] rounded-full overflow-hidden">
            <Image
              src={bit}
              alt="crypto coins"
              fill
              quality={75}
              className="object-cover animate-pulse"
            />
          </div>
        </div>
        {/* ← closes Right */}
      </div>
      {/* ← closes Content */}
      {/* Stats bar — OUTSIDE content div */}
      <div className="relative z-10 border-t border-purple-dark/50 bg-[#0d0d18] mt-20">
        <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-purple-dark/50">
          {[
            { value: "$2.4T", label: "Total Crypto Market Cap" },
            { value: "10,000+", label: "Cryptocurrencies" },
            { value: "500M+", label: "Global Investors and Active Users" },
            { value: "99.9%", label: "Uptime Guaranteed" },
          ].map((stat) => (
            <div key={stat.label} className="text-center px-4 md:px-8 py-4">
              <div className="text-2xl md:text-3xl font-extrabold text-purple-light">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* ← closes Stats */}
    </section>
  );
}
export default Hero;
