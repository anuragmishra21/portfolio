"use client";

export default function Navbar() {

  return (

    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-slate-950/80 text-white z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center p-6">

        <h1 className="text-3xl font-bold text-blue-400">
          AM
        </h1>

        <div className="space-x-8 text-lg">

          <a href="#about" className="hover:text-blue-400">
            About
          </a>

          <a href="#projects" className="hover:text-blue-400">
            Projects
          </a>

          <a href="#research" className="hover:text-blue-400">
            Research
          </a>

          <a href="#contact" className="hover:text-blue-400">
            Contact
          </a>

        </div>

      </div>

    </nav>

  );

}