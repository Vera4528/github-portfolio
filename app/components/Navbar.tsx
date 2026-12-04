
"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // Close contact window when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setContactOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav className={`${styles.navbar} fixed w-full z-20 top-0 start-0`}>
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

        {/* Logo */}
        <a href="/github-portfolio/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img
            src="/github-portfolio/images/file.svg"
            className={styles.logo}
            alt="Website Logo"
          />

          <span className={styles.brand}>
            Veronica's Portfolio
          </span>
        </a>

        {/* Right Side Buttons */}
        <div className="inline-flex md:order-2 space-x-3">

          {/* Contact Button */}
          <button
            type="button"
            className={styles.getStarted}
            onClick={() => setContactOpen(!contactOpen)}
            aria-expanded={contactOpen}
            aria-haspopup="dialog"
          >
            Contact Me
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={`${styles.menuButton} inline-flex items-center p-2 w-9 h-9 justify-center md:hidden`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-controls="navbar-cta"
            aria-expanded={menuOpen}
          >
            <span className="sr-only">Open main menu</span>

            <svg
              className="w-6 h-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div
          id="navbar-cta"
          className={`${menuOpen ? "flex" : "hidden"} w-full md:flex md:w-auto md:order-1 items-center justify-between`}
        >
          <ul
            className={`${styles.navList} flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0`}
          >
            <li>
              <a
                href="/github-portfolio/"
                className={`${styles.navLink} ${styles.active}`}
                aria-current="page"
              >
                About
              </a>
            </li>

            <li>
              <a href="/github-portfolio/experiences" className={styles.navLink}>
                Experiences
              </a>
            </li>

            <li>
              <a href="/github-portfolio/projects" className={styles.navLink}>
                Projects
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Contact Floating Window */}
      <AnimatePresence>
        {contactOpen && (
          <>
            {/* Click Outside Overlay */}
            <motion.div
              className="fixed inset-0 z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContactOpen(false)}
              aria-hidden="true"
            />

            {/* Floating Contact Card */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-title"
              className="absolute right-4 top-full z-40 mt-3 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-white/40 bg-white/80 p-6 shadow-2xl shadow-black/10 backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-900/85"
              initial={{
                opacity: 0,
                y: -12,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -12,
                scale: 0.95,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
            >
              {/* Card Heading */}
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
                    Get in touch
                  </p>

                  <h2
                    id="contact-title"
                    className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white"
                  >
                    Let's connect!
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    I'd love to hear from you.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="rounded-full p-2 text-zinc-400 transition hover:bg-zinc-200/60 hover:text-black dark:hover:bg-zinc-700 dark:hover:text-white"
                  aria-label="Close contact window"
                >
                  ✕
                </button>
              </div>

              {/* Contact Options */}
              <div className="flex flex-col gap-3">

                {/* Email */}
                <a
                  href="mailto:duffrinchen@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setContactOpen(false)}
                  className="group flex items-center gap-4 rounded-xl border border-zinc-200/70 bg-white/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white dark:border-zinc-700/70 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </div>

                  <div className="flex-1">
                    <p className="font-medium text-zinc-900 dark:text-white">
                      Email Me
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Send me a message
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/veronica-ellingboe-894327280/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setContactOpen(false)}
                  className="group flex items-center gap-4 rounded-xl border border-zinc-200/70 bg-white/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white dark:border-zinc-700/70 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.7V9.5h2.6V18ZM7 8.3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18.3 18h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V18h-2.6V9.5h2.5v1.2h.1a2.8 2.8 0 0 1 2.5-1.4c2.7 0 3.2 1.8 3.2 4.1V18Z" />
                    </svg>
                  </div>

                  <div className="flex-1">
                    <p className="font-medium text-zinc-900 dark:text-white">
                      LinkedIn
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Let's connect professionally
                    </p>
                  </div>
                </a>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
