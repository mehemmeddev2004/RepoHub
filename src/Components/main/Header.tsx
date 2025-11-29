"use client"

import { useState } from "react"
import { Moon, Sun, Globe } from "lucide-react"

type Language = "en" | "ru" | "az" | "ki"

const translations = {
  en: {
    title: "RepoHub",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  ru: {
    title: "РепоХаб",
    github: "Гитхаб",
    linkedin: "Линкедин",
  },
  az: {
    title: "RepoHub",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  ki: {
    title: "RepoHub",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
}

const Header = () => {
  const [isDark, setIsDark] = useState(false)
  const [language, setLanguage] = useState<Language>("en")

  const links = [
    {
      name: translations[language].github,
      url: "https://github.com/mehemmeddev2004",
    },
    {
      name: translations[language].linkedin,
      url: "https://www.linkedin.com/in/mehemmed-dev/",
    },
  ]

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <header className={isDark ? "dark" : ""  }  >
      <div className="fixed top-0 left-0 right-0 z-50 mb-[120px] text-white">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10 backdrop-blur-xl border-b border-white/20 dark:border-white/10"
          style={{
            background:
              "linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(168, 85, 247, 0.1) 50%, rgba(236, 72, 153, 0.1) 100%)",
            backdropFilter: "blur(20px)",
          }}
        />

        <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              RH
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              {translations[language].title}
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-8">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/10 backdrop-blur border border-white/20 dark:border-white/10 transition-all duration-300 text-white">
                <Globe size={16} />
                <span>{language.toUpperCase()}</span>
              </button>

              <div className="absolute right-0 mt-2 w-32 bg-background/95 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden text-white">
                {(["en", "ru", "az", "ki"] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`w-full px-4 py-2 text-left text-sm transition-colors duration-200 ${
                      language === lang
                        ? "bg-gradient-to-r from-blue-400/20 to-purple-500/20 font-medium"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {lang === "en" && "🇬🇧 English"}
                    {lang === "ru" && "🇷🇺 Русский"}
                    {lang === "az" && "🇦🇿 Azərbaycanca"}
                    {lang === "ki" && "🇹🇷 Kurdî"}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-white/10 dark:bg-white/5 hover:bg-white/20 dark:hover:bg-white/10 backdrop-blur border border-white/20 dark:border-white/10 transition-all duration-300 text-white"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
