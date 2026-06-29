"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-blue-400 text-xl">
            Hello, I'm
          </p>

          <h1 className="text-6xl md:text-7xl font-bold mt-4">
            Anurag Mishra
          </h1>

          <h2 className="text-3xl mt-6 text-gray-300">
            Computer Science Professor
          </h2>

          <p className="mt-6 text-lg text-gray-400 leading-8">
            Passionate about Artificial Intelligence,
            Machine Learning, Software Engineering,
            Data Structures, and Agentic AI.

            I enjoy building intelligent systems,
            conducting workshops,
            and mentoring future engineers.
          </p>

          <div className="mt-10 flex gap-5">

            <button
              className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-lg"
            >
              View Projects
            </button>

            <button
              className="border border-white px-7 py-3 rounded-lg hover:bg-white hover:text-black transition"
            >
              Download Resume
            </button>

          </div>

        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <Image
            src="/profile.jpg"
            alt="Anurag Mishra"
            width={400}
            height={400}
            className="rounded-full border-8 border-blue-500 shadow-2xl"
          />

        </motion.div>

      </div>
    </section>
  );
}