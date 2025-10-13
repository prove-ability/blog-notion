import React from "react";
import Link from "next/link";
import DarkModeToggleButton from "../dark-mode-toggle-button";

export default function Header() {
  return (
    <header className="text-gray-600 dark:text-gray-300 body-font border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <Link href="/" legacyBehavior>
          <a className="flex title-font font-medium items-center text-gray-900 dark:text-gray-100 mb-4 md:mb-0 hover:opacity-80 transition-opacity">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Prove&apos;s blog
            </span>
          </a>
        </Link>
        <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center gap-6">
          <Link href="/" legacyBehavior>
            <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
              홈
            </a>
          </Link>
          <Link href="/contents" legacyBehavior>
            <a className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
              컨텐츠
            </a>
          </Link>
        </nav>
        <div className="ml-6">
          <DarkModeToggleButton />
        </div>
      </div>
    </header>
  );
}
