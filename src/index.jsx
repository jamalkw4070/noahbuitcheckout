import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6eee3] text-[#2b2118] font-['Open_Sans']">
      <header className="bg-gradient-to-r from-[#6b4f36] to-[#1f8a5a] text-white text-center py-10">
        <h1 className="text-4xl font-['Playfair_Display']">Noah Built: Proof in Practice</h1>
        <p className="text-lg font-['Poppins'] mt-2">
          Learn the craft — steady, real, and guided every step.
        </p>
      </header>

      <main className="flex flex-col items-center justify-center py-20">
        <div className="bg-white shadow-md rounded-lg p-8 text-center max-w-md">
          <h2 className="text-2xl font-['Raleway'] mb-4 text-[#6b4f36]">Noah Built Course</h2>
          <p className="mb-6 text-[#2b2118]">
            Get lifetime access for only <strong>$69</strong> — down to earth, no pressure, just real guidance.
          </p>
          <Link to="/checkout">
            <button className="px-6 py-3 rounded-md border-2 border-[#1f8a5a] text-[#1f8a5a] font-semibold hover:bg-[#1f8a5a] hover:text-white transition-all">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </main>

      <footer className="text-center text-sm text-[#6b4f36] py-6">
        © {new Date().getFullYear()} Noah Built / Space In My Place
      </footer>
    </div>
  );
}
