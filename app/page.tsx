"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-zinc-50 dark:bg-black">

      {/* Hero Section */}
      <section className="flex min-h-screen w-full items-center justify-center bg-white px-8 pt-20 dark:bg-black">
        <div className="relative flex h-[75vh] w-full max-w-5xl flex-col justify-center">

          <Image
            src="/github-portfolio/images/title.svg"
            alt="Welcome animation"
            fill
            priority
            className="object-contain"
          />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="flex min-h-screen w-full items-center justify-center bg-white px-8 py-24 dark:bg-black">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">

          {/* Left Side - Introduction */}
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-semibold tracking-tight text-black md:text-5xl dark:text-zinc-50">
              Introduction
            </h2>

            <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Hi! I'm Veronica, a senior studying Computer Science and
              Data Science at the University of Arizona. I'm passionate
              about technology, problem-solving, and building software
              that turns abstract ideas into practical solutions.
            </p>

            <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              I'm currently interested in pursuing opportunities in
              Software Engineering and Data Engineering, where I can
              continue developing my technical skills and work on
              meaningful projects.
            </p>
          </div>

          {/* Right Side - Image with Scroll Animation */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex justify-center md:justify-end"
          >
            <Image
              src="/github-portfolio/images/picture.jpeg"
              width={500}
              height={500}
              alt="Picture of myself"
              className="h-auto w-full max-w-md rounded-2xl object-cover"
            />
          </motion.div>

        </div>
      </section>

      {/* Skills Section */}
      <section className="flex min-h-screen w-full items-center justify-center bg-white px-8 py-24 dark:bg-black">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
          <Image
            src="/github-portfolio/images/Technology.svg"
            width={500}
            height={500}
            alt="technology"
            className="h-auto w-full max-w-md rounded-2xl object-cover"
          />


          {/* Right Side - Skills */}
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-semibold tracking-tight text-black md:text-5xl dark:text-zinc-50">
              Technical Skills
            </h2>

            {/* Languages */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold text-black dark:text-zinc-50">
                Languages
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Python · Java · R · HTML · C# · TypeScript · JavaScript ·
                LaTeX · MIPS · MySQL · UML
              </p>
            </div>

            {/* Frameworks and Libraries */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold text-black dark:text-zinc-50">
                Frameworks & Libraries
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                REST APIs · .NET · Pandas · NumPy · Matplotlib ·
                MonoGame · JUnit · JavaFX · PyTorch
              </p>
            </div>

            {/* Tools */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold text-black dark:text-zinc-50">
                Tools & Technologies
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Git · Make · VS Code · Eclipse · Unix · Bash
              </p>
            </div>

            {/* Concepts */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold text-black dark:text-zinc-50">
                Core Concepts
              </h3>
              <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Object-Oriented Programming · Database Systems ·
                Data Structures & Algorithms · Software Design Patterns ·
                MVC · Agile Development
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Beyond the Screen Section */}
      <section className="flex min-h-screen w-full items-center justify-center bg-white px-8 py-24 dark:bg-black">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">

          {/* Left Side - Personal Interests */}
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-semibold tracking-tight text-black md:text-5xl dark:text-zinc-50">
              Beyond the Screen
            </h2>

            <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Outside of computer science, I'm also a contracted writer
              who enjoys exploring creativity through words and photography.
              In my spare time, I love taking my dog out for walks and
              capturing photographs of things that inspire me along the way.
            </p>
          </div>

          {/* Right Side - Photography with Scroll Animation */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once:false, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex justify-center md:justify-end"
          >
            <Image
              src="/github-portfolio/images/flower.JPG"
              width={500}
              height={500}
              alt="A photograph I took while exploring outdoors"
              className="h-auto w-full max-w-md rounded-2xl object-cover"
            />
          </motion.div>

        </div>
      </section>


      {/* Credits Section */}
      <section className="w-full bg-white px-8 py-12 dark:bg-black">
        <div className="mx-auto w-full max-w-6xl border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <h2 className="mb-4 text-lg font-semibold text-black dark:text-zinc-50">
            Credits & Attributions
          </h2>

          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
            Some animations featured on this website were sourced from{" "}
            <a
              href="https://lottiefiles.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-black dark:hover:text-white"
            >
              LottieFiles
            </a>.
          </p>
        </div>
      </section>

    </div>
  );
}