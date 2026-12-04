
"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Linear Hashing Lite",
    subtitle: "Database Systems",
    description:
      "A simplified implementation of linear hashing that processes pre-scrubbed CSV input and generates an index file. Demonstrates dynamic hash tables, core hashing mechanics, and efficient collision handling for scalable data storage.",
    technologies: ["Java", "PostgreSQL"],
    github: "https://github.com/Vera4528/Linear-Hashing-Lite",
    number: "01",
  },
  {
    title: "Cribbage",
    subtitle: "Object-Oriented Programming",
    description:
      "A locally running implementation of the Cribbage card game in Java. Designed as a proof of concept for game logic and scoring, incorporating object-oriented programming, the MVC architecture, and the Flyweight design pattern.",
    technologies: ["Java", "OOP", "MVC", "Design Patterns"],
    github: "https://github.com/Vera4528/Cribbage",
    number: "02",
  },
  {
    title: "Multi-Region ETL Pipeline",
    subtitle: "Environmental Data Analysis",
    description:
      "A data engineering project integrating EPA industrial emissions data, AirNow air quality data, and environmental datasets. Designed a pipeline for extracting, cleaning, normalizing, and storing data in MySQL, with the goal of visualizing environmental health trends across Tucson ZIP codes.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "MySQL",
      "REST APIs",
      "Streamlit",
    ],
    github: "https://github.com/Vera4528/Multi-Region-ETL-Pipeline",
    number: "03",
  },
  {
    title: "Optimized Linear Model for Cache Replacement",
    subtitle: "Machine Learning & Computer Architecture",
    description:
      "Explored machine learning approaches to cache replacement by training Lasso regression models to predict cache line reuse. Evaluated linear and polynomial feature models across multiple benchmark workloads and compared their eviction decisions against the traditional LRU policy.",
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Machine Learning",
    ],
    github: "https://github.com/johnrott/Regression-Cache",
    number: "04",
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-zinc-50 px-8 py-24 dark:bg-black">

      {/* Page Heading */}
      <div className="mx-auto mb-16 w-full max-w-6xl">
        <h1 className="text-5xl font-semibold tracking-tight text-black md:text-6xl dark:text-zinc-50">
          Projects
        </h1>
      </div>

      
    {/* Project Banner */}

    <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50">
        <Image
        src="/github-portfolio/images/Coworker.svg"
        alt="Projects banner"
        fill
        priority
        className="object-cover"
        />
    </div>



      {/* Project Cards */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">

        {projects.map((project) => (
          <motion.a
            key={project.number}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"

            whileHover={{
              y: [0, -8, 0],
              scale: 1.02,
            }}

            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}

            className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-3xl border border-white/40 bg-white/60 p-8 shadow-lg shadow-zinc-200/40 backdrop-blur-xl transition-colors duration-300 hover:border-zinc-400/60 dark:border-white/10 dark:bg-zinc-900/50 dark:shadow-black/20 dark:hover:border-white/30"
          >



            {/* Project Information */}
            <div className="relative mt-10 flex flex-1 flex-col">

              <p className="mb-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {project.subtitle}
              </p>

              <h2 className="text-2xl font-semibold leading-tight tracking-tight text-black md:text-3xl dark:text-zinc-50">
                {project.title}
              </h2>

              <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>

            </div>

            {/* Technology Tags */}
            <div className="relative mt-8 flex flex-wrap gap-2">

              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-zinc-300/70 bg-white/40 px-3 py-1.5 text-xs font-medium text-zinc-600 backdrop-blur-md dark:border-zinc-700 dark:bg-black/20 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}

            </div>

            {/* Footer */}
            <div className="relative mt-8 border-t border-zinc-300/50 pt-5 dark:border-zinc-700/60">
              <span className="text-sm font-medium text-zinc-500 transition-colors group-hover:text-black dark:text-zinc-400 dark:group-hover:text-white">
                View on GitHub →
              </span>
            </div>

          </motion.a>
        ))}

      </div>
    </main>
  );
}
