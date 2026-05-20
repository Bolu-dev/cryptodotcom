"use client";
import Link from "next/link";
import { useState } from "react";

function Navigation() {
  const [isOpen, setIsOPen] = useState(false);

  function handleToggle() {
    setIsOPen(!isOpen);
  }

  return (
    <nav>
      {/* for desktop */}
      <ul className="hidden md:flex items-center gap-8">
        <li>
          <Link
            href="/coins"
            className="text-gray-50 hover:text-purple-primary transition-colors"
          >
            Coins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="text-gray-50 hover:text-purple-primary transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard"
            className="text-gray-50 hover:text-purple-primary transition-colors"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            href="/login"
            className="bg-purple-primary hover:bg-purple-light px-5 py-3 rounded-full text-white font-semibold transition-colors"
          >
            Get Started
          </Link>
        </li>
      </ul>

      {/* mobile */}
      <button className="md:hidden text-white text-3xl " onClick={handleToggle}>
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <ul className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-purple-primary/20 flex flex-col gap-0 z-50">
          <li>
            <Link
              href="/coins"
              onClick={handleToggle}
              className="block px-8 py-4 text-gray-300 hover:text-purple-light hover:bg-purple-primary/10 transition-colors"
            >
              Coins
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={handleToggle}
              className="block px-8 py-4 text-gray-300 hover:text-purple-light hover:bg-purple-primary/10 transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard"
              onClick={handleToggle}
              className="block px-8 py-4 text-gray-300 hover:text-purple-light hover:bg-purple-primary/10 transition-colors"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/login"
              onClick={handleToggle}
              className="block px-8 py-4 text-purple-light font-semibold hover:bg-purple-primary/10 transition-colors"
            >
              Get Started
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navigation;
