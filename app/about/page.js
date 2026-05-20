import Image from "next/image";
import logoo from "@/public/logoo.png";
import logo from "@/public/logo.png";
import Link from "next/link";

function page() {
  return (
    <section className="relative min-h-screen bg-[#0a0a0f] flex flex-col justify-between overflow-hidden">
      {/* 1. Background Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src={logoo}
          alt="background"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-radial-at-t from-purple-900/20 via-[#0a0a0f] to-[#0a0a0f] " />
      </div>

      {/* 2. Main Hero Content (Middle of screen) */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full pt-32 pb-40 flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          {/* LEFT: Visual */}
          <div className="relative flex justify-center items-center">
            <div className="absolute w-[80%] h-[80%] bg-purple-600/20 blur-[120px] rounded-full" />
            <div className="relative z-10 w-full max-w-[500px] aspect-square">
              <Image
                src={logo}
                alt="visual"
                fill
                className="rounded-full object-contain drop-shadow-[0_0_50px_rgba(168,85,247,0.3)]"
                priority
              />
            </div>
          </div>

          {/* RIGHT: Text */}
          <div className="flex flex-col items-start text-left">
            <div className="mb-6 inline-flex items-center px-4 py-1.5 rounded-full border border-white/50 bg-white/5 backdrop-blur-md">
              <span className="text-purple-50 text-sm font-medium tracking-wide">
                About Us
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Manage your <span className="text-purple-500">portfolio</span>{" "}
              <br />
              with confidence
            </h1>

            <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
              We empower millions of investors with advanced tools, real-time
              data, and secure transactions.
            </p>

            <Link
              href="/login"
              className="text-purple-50 text-sm  rounded-full border border-purple/50 bg-white/5 backdrop-blur-md hover:bg-purple-500 hover:text-white px-8 py-4  font-bold transition-all duration-300 shadow-lg shadow-white/5"
            >
              Start Investing
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Stats Bar (Pinned to Bottom) */}
      <div className="relative z-20 w-full border-t border-white/5 bg-[#0d0d18]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-white/5">
          {[
            { value: "$2.4T", label: "Total Crypto Market Cap" },
            { value: "10,000+", label: "Cryptocurrencies" },
            { value: "500K+", label: "Global Investors and Active Users" },
            { value: "99.9%", label: "Uptime Guaranteed" },
          ].map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <div className="text-2xl md:text-3xl font-extrabold text-purple-light">
                {stat.value}
              </div>
              <div className="text-gray-500 text-xs uppercase tracking-widest mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default page;
