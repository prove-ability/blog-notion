import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="body-font border-t border-gray-200 dark:border-gray-800">
      <div className="container px-5 py-6 mx-auto flex items-center sm:flex-row flex-col justify-between">
        <Link href="/" legacyBehavior>
          <a className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900 dark:text-gray-100">
            <span className="text-xl">Prove&apos;s blog</span>
          </a>
        </Link>
        <p className="text-sm text-gray-500 dark:text-gray-400 sm:mt-0 mt-4">
          © {new Date().getFullYear()} Prove&apos;s blog. All rights reserved.
        </p>
        <a
          href="https://www.linkedin.com/in/prove-ability00/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors sm:mt-0 mt-4"
          aria-label="LinkedIn"
        >
          <svg
            fill="currentColor"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0"
            className="w-6 h-6"
            viewBox="0 0 24 24"
          >
            <path
              stroke="none"
              d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
            ></path>
            <circle cx="4" cy="4" r="2" stroke="none"></circle>
          </svg>
        </a>
      </div>
    </footer>
  );
}
