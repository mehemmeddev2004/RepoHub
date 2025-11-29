"use client"

import { useEffect, useState } from "react"
import AOS from "aos"
import RotatingText from "@/Components/RotatingText"
import CurvedLoop from "@/Components/ui/motion/CurvedLoop"
import LinuxRecommendationsSection from "@/Components/LinuxRecommendationsSection"
import categoryData from "@/data/data.json"

const CATEGORY_PACKAGE_MAP: Record<string, string[]> = categoryData.categories as Record<string, string[]>

const WINDOWS_PRESET_PACKAGES = [
  { name: "Anki", version: "latest" },
  { name: "7zip", version: "latest" },
  { name: "Power Toys", version: "latest" },
  { name: "Everything", version: "latest" },
  { name: "WinRAR", version: "latest" },
  { name: "KeePass", version: "latest" },
  { name: "TeamViewer", version: "latest" },
  { name: "VNC Viewer", version: "latest" },
  { name: "TeraCopy", version: "latest" },
  { name: "ImgBurn", version: "latest" },
  { name: "WinDirStat", version: "latest" },
  { name: "WizTree", version: "latest" },
  { name: "Glary Utilities", version: "latest" },
  { name: "InfraRecorder", version: "latest" },
  { name: "Open-Shell-Menu", version: "latest" },
  { name: "CCleaner", version: "latest" },
  { name: "Rufus", version: "latest" },
  { name: "BleachBit", version: "latest" },
  { name: "NVDA", version: "latest" },
  { name: "Malwarebytes", version: "latest" },
  { name: "SUPER Anti Spyware", version: "latest" },
  { name: "qBittorrent", version: "latest" },
  { name: "Notion", version: "latest" },
  { name: "Obsidian", version: "latest" },
  { name: "Slack", version: "latest" },
  { name: "Google Chrome", version: "latest" },
  { name: "Mozilla Firefox", version: "latest" },
  { name: "Microsoft Edge", version: "latest" },
  { name: "Brave", version: "latest" },
  { name: "Opera", version: "latest" },
  { name: "Zoom", version: "latest" },
  { name: "Microsoft Teams", version: "latest" },
  { name: "Pidgin", version: "latest" },
  { name: "Thunderbird", version: "latest" },
  { name: "Foxit Reader", version: "latest" },
  { name: "LibreOffice", version: "latest" },
  { name: "SumatraPDF", version: "latest" },
  { name: "CutePDF Writer", version: "latest" },
  { name: "OpenOffice", version: "latest" },
  { name: "Dropbox", version: "latest" },
  { name: "OneDrive", version: "latest" },
  { name: "Google Earth Pro", version: "latest" },
  { name: "Evernote", version: "latest" },
  { name: "Steam", version: "latest" },
  { name: "Discord", version: "latest" },
  { name: "Epic Games Launcher", version: "latest" },
  { name: "GOG Galaxy", version: "latest" },
  { name: "Playnite", version: "latest" },
  { name: "VLC", version: "latest" },
  { name: "Audacity", version: "latest" },
  { name: "OBS Studio", version: "latest" },
  { name: "iTunes", version: "latest" },
  { name: "AIMP", version: "latest" },
  { name: "foobar2000", version: "latest" },
  { name: "Winamp", version: "latest" },
  { name: "GOM Player", version: "latest" },
  { name: "Spotify", version: "latest" },
  { name: "MediaMonkey", version: "latest" },
  { name: "HandBrake", version: "latest" },
  { name: "Git", version: "latest" },
  { name: "Visual Studio Code", version: "latest" },
  { name: "Docker Desktop", version: "latest" },
  { name: "Postman", version: "latest" },
  { name: "Windows Terminal", version: "latest" },
  { name: "PowerShell", version: "latest" },
  { name: "Notepad++", version: "latest" },
  { name: "WinSCP", version: "latest" },
  { name: "PuTTY", version: "latest" },
  { name: "WinMerge", version: "latest" },
  { name: "Eclipse", version: "latest" },
  { name: "Cursor", version: "latest" },
  { name: "Visual Studio Community", version: "latest" },
]

export default function Home() {
  const [isWizardOpen, setIsWizardOpen] = useState(false)
  const [wizardStep, setWizardStep] = useState<1 | 2>(1)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedOS, setSelectedOS] = useState<string>("")
  const [platformOS, setPlatformOS] = useState<string>("Fedora")
  const [platformManager, setPlatformManager] = useState<string>("dnf")
  const [isScriptOpen, setIsScriptOpen] = useState(false)
  const [recommendedPackages, setRecommendedPackages] = useState<string[]>([])
  const [selectedRecommendedPackages, setSelectedRecommendedPackages] = useState<string[]>([])
  const [aptCommand, setAptCommand] = useState<string>("")
  const [dnfCommand, setDnfCommand] = useState<string>("")

  const toggleWizard = () => {
    setIsWizardOpen(!isWizardOpen)
    setWizardStep(1)
    setSelectedCategories([])
    setSelectedOS("")
  }

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true, 
      easing: "ease-out-cubic",
    })
  }, [])

  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative w-full pt-32 pb-24 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="space-y-6" data-aos="fade-up">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white text-balance leading-tight">
              RepoHub
            </h1>
            <div className="text-2xl sm:text-3xl md:text-4xl font-semibold min-h-[80px] flex items-center justify-center">
              <RotatingText
                texts={[
                  "Cross-Platform Package Manager",
                  "Simplified Dependency Management",
                  "Universal Package Repository",
                  "Smart Version Control",
                ]}
                mainClassName="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                staggerFrom="last"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-120%", opacity: 0 }}
                staggerDuration={0.02}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={3000}
                splitBy="words"
              />
            </div>
          </div>

          <p
            className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Manage your packages effortlessly across all platforms. One tool, infinite possibilities.
          </p>
        </div>
      </div>

      <div className="w-full py-20 px-4" data-aos="fade-up" data-aos-delay="200">
        <div className="max-w-4xl mx-auto h-[10vh] flex items-center justify-center">
          <CurvedLoop
            marqueeText="Simplify software installation across Linux, Windows, and macOS with official repositories"
            speed={3}
            curveAmount={0}
            direction="right"
            interactive={true}
            className="w-full"
          />
        </div>
      </div>

      <div className="w-full py-24 px-4 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="max-w-2xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-8" data-aos="zoom-in" data-aos-delay="300">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-8 h-8 text-blue-400"
              >
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                <path d="M5 3v4" />
                <path d="M19 17v4" />
                <path d="M3 5h4" />
                <path d="M17 19h4" />
              </svg>
            </div>
          </div>
 
          {/* Content */}
          <div className="space-y-6 text-center mb-8" data-aos="fade-up" data-aos-delay="300">
            <h2 className="text-4xl sm:text-5xl font-bold text-white text-balance">Get Personalized Recommendations</h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Tell us about your role and platform to get a curated list of essential packages.
            </p>
          </div>

          {/* Button */}
          <div className="flex justify-center" data-aos="fade-up" data-aos-delay="400">
            <button
              onClick={toggleWizard}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:shadow-xl"
            >
              Start Recommendation Wizard
            </button>
          </div>

          <LinuxRecommendationsSection
            recommendedPackages={recommendedPackages}
            selectedRecommendedPackages={selectedRecommendedPackages}
            setSelectedRecommendedPackages={setSelectedRecommendedPackages}
            aptCommand={aptCommand}
            dnfCommand={dnfCommand}
            setAptCommand={setAptCommand}
            setDnfCommand={setDnfCommand}
          />
        </div>
      </div>

      <div className="w-full py-16 px-4 border-t border-slate-900/60 bg-slate-950/40">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-3 text-center" data-aos="fade-up" data-aos-delay="150">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Select Your Platform</h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
              Choose your operating system and package manager to browse available packages.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)]">
            <div className="space-y-6" data-aos="fade-right" data-aos-delay="200">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">Operating system</h3>
                <div className="flex flex-wrap gap-2">
                  {["Fedora", "Ubuntu", "Debian", "Arch", "Windows", "macOS"].map((os) => {
                    const active = platformOS === os
                    return (
                      <button
                        key={os}
                        type="button"
                        onClick={() => setPlatformOS(os)}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-sm border transition-all ${
                          active
                            ? "border-blue-500 bg-blue-500/10 text-blue-100 shadow-sm shadow-blue-500/40"
                            : "border-slate-700 bg-slate-900/60 text-slate-200 hover:border-blue-500/60 hover:bg-slate-900"
                        }`}
                      >
                        {os}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white">Package manager</h3>
                <div className="flex flex-wrap gap-2">
                  {["dnf", "apt", "pacman", "brew", "winget"].map((manager) => {
                    const active = platformManager === manager
                    return (
                      <button
                        key={manager}
                        type="button"
                        onClick={() => setPlatformManager(manager)}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-sm border transition-all ${
                          active
                            ? "border-purple-500 bg-purple-500/10 text-purple-100 shadow-sm shadow-purple-500/40"
                            : "border-slate-700 bg-slate-900/60 text-slate-200 hover:border-purple-500/60 hover:bg-slate-900"
                        }`}
                      >
                        {manager}
                      </button>
                    )
                  })}
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Currently previewing packages for <span className="text-slate-200 font-medium">{platformOS}</span> using
                {" "}
                <span className="text-slate-200 font-medium">{platformManager}</span>.
              </p>
            </div>

            <div className="space-y-4" data-aos="fade-left" data-aos-delay="250">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <h3 className="text-lg font-semibold text-white">
                  Available Packages (50 of 75719 packages for Fedora)
                </h3>
                <span className="text-xs text-slate-500">Showing a sample subset</span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 max-h-80 overflow-y-auto">
                <ul className="divide-y divide-slate-800 text-sm">
                  {["git", "neovim", "docker", "nodejs", "python3", "gcc", "firefox", "vlc", "htop", "tmux"].map(
                    (pkg) => (
                      <li key={pkg} className="flex items-center justify-between px-4 py-2.5">
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-blue-500 focus:ring-blue-500/40"
                          />
                          <span className="text-slate-100 font-medium">{pkg}</span>
                        </label>
                        <span className="text-[11px] text-slate-500 uppercase tracking-wide">base</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Selected packages will be added to your installation script.</span>
                <button
                  type="button"
                  onClick={() => setIsScriptOpen(true)}
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs shadow-md shadow-blue-500/40 transition-colors"
                >
                  Generate script
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isWizardOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50 p-4">
          <div className="w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-950 rounded-xl p-8 relative border border-slate-800 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={toggleWizard}
              className="absolute right-6 top-6 text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-lg"
              aria-label="Close wizard"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>

            {/* Wizard Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Welcome to RepoHub!</h2>
                <p className="text-slate-300 text-base leading-relaxed">
                  Let's personalize your package recommendations based on your role and preferred platform.
                </p>
              </div>

              {/* Wizard Steps */}
              <div className="space-y-6 pt-6 border-t border-slate-800">
                {wizardStep === 1 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-white">
                        What do you want to use your computer for?
                      </h3>
                      <p className="text-slate-400 text-sm">
                        Select one or more categories that best match your needs.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        "Developer",
                        "Multimedia",
                        "Office",
                        "Gaming",
                        "Education",
                        "General Use",
                      ].map((category) => {
                        const isSelected = selectedCategories.includes(category)
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => {
                              setSelectedCategories((prev) =>
                                prev.includes(category)
                                  ? prev.filter((c) => c !== category)
                                  : [...prev, category],
                              )
                            }}
                            className={`flex items-center justify-between w-full px-4 py-3 rounded-lg border transition-all text-left text-sm sm:text-base ${
                              isSelected
                                ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/30"
                                : "border-slate-700 bg-slate-900/40 hover:border-blue-500/70 hover:bg-slate-900/70"
                            }`}
                          >
                            <span className="font-medium text-white">{category}</span>
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-semibold ${
                                isSelected
                                  ? "border-blue-400 bg-blue-500/30 text-blue-100"
                                  : "border-slate-600 text-slate-500"
                              }`}
                            >
                              {isSelected ? "✓" : ""}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <span className="text-xs text-slate-500">
                        You can change these selections later.
                      </span>
                      <button
                        type="button"
                        disabled={selectedCategories.length === 0}
                        onClick={() => setWizardStep(2)}
                        className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                          selectedCategories.length === 0
                            ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/40"
                        }`}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {wizardStep === 2 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-white">Select your operating system</h3>
                      <p className="text-slate-400 text-sm">
                        Choose the primary operating system you want to optimize for.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {["Windows", "Linux", "macOS"].map((os) => {
                        const isSelected = selectedOS === os
                        return (
                          <button
                            key={os}
                            type="button"
                            onClick={() => setSelectedOS(os)}
                            className={`flex flex-col items-center justify-center w-full px-4 py-3 rounded-lg border transition-all text-center text-sm sm:text-base ${
                              isSelected
                                ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/30"
                                : "border-slate-700 bg-slate-900/40 hover:border-blue-500/70 hover:bg-slate-900/70"
                            }`}
                          >
                            <span className="font-medium text-white">{os}</span>
                          </button>
                        )
                      })}
                    </div>

                    {selectedOS === "Windows" && (
                      <div className="space-y-3 pt-2">
                        <div className="space-y-1">
                          <h4 className="text-sm font-semibold text-slate-100">Windows preset packages</h4>
                          <p className="text-xs text-slate-500">
                            Education, system tools, productivity, gaming, multimedia and development essentials.
                          </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
                          <div className="rounded-lg border border-slate-800 bg-slate-950/60 max-h-52 overflow-y-auto">
                            <ul className="divide-y divide-slate-800 text-xs sm:text-sm">
                              {WINDOWS_PRESET_PACKAGES.map((pkg) => (
                                <li key={pkg.name} className="flex items-center justify-between px-3 py-2">
                                  <span className="text-slate-100">{pkg.name}</span>
                                  <span className="text-[11px] text-slate-500">{pkg.version}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 max-h-52 overflow-y-auto">
                            <p className="text-[11px] text-slate-400 mb-1">JSON preset (read-only):</p>
                            <pre className="text-[10px] leading-snug text-slate-200 whitespace-pre-wrap break-words">
{JSON.stringify(WINDOWS_PRESET_PACKAGES, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setWizardStep(1)}
                        className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-700 text-slate-200 hover:bg-slate-800/80 transition-all"
                      >
                        Back
                      </button>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 hidden sm:inline">
                          Selected OS: {selectedOS || "None"}
                        </span>
                        <button
                          type="button"
                          disabled={!selectedOS}
                          onClick={() => {
                            if (selectedOS === "Linux") {
                              const onlyOfficeSelected =
                                selectedCategories.length === 1 && selectedCategories[0] === "Office"

                              const allPkgs = selectedCategories.flatMap((cat) => CATEGORY_PACKAGE_MAP[cat] ?? [])
                              const uniquePkgs = Array.from(new Set(allPkgs))
                              setRecommendedPackages(uniquePkgs)
                              setSelectedRecommendedPackages(uniquePkgs)
                              if (onlyOfficeSelected) {
                                setAptCommand("")
                                setDnfCommand("")
                              } else {
                                setAptCommand("")
                                setDnfCommand("")
                              }
                            }

                            toggleWizard()
                          }}
                          className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                            !selectedOS
                              ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                              : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/40"
                          }`}
                        >
                          Finish
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {isScriptOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-60 p-4">
          <div className="w-full max-w-3xl bg-gradient-to-br from-slate-950 to-slate-900 rounded-xl p-6 sm:p-8 relative border border-slate-800 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsScriptOpen(false)}
              className="absolute right-6 top-6 text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-lg"
              aria-label="Close installation script"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>

            <div className="space-y-5 max-h-[80vh] overflow-y-auto pr-1">
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Installation Script</h2>
                <p className="text-slate-300 text-sm sm:text-base">Idempotent script for Fedora</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-3 text-xs sm:text-sm">
                <div className="space-y-2 sm:col-span-1">
                  <h3 className="text-slate-100 font-semibold">Official Repositories</h3>
                  <p className="text-slate-400">All packages from trusted sources.</p>

                  <h3 className="text-slate-100 font-semibold pt-3">Idempotent</h3>
                  <p className="text-slate-400">Safe to run multiple times.</p>

                  <h3 className="text-slate-100 font-semibold pt-3">1 Package</h3>
                  <p className="text-slate-400">Ready for installation.</p>

                  <div className="pt-3">
                    <h4 className="text-slate-100 font-semibold">Included Packages:</h4>
                    <p className="text-slate-300">Add64 (latest)</p>
                  </div>
                </div>

                <div className="sm:col-span-2 space-y-3">
                  <h3 className="text-slate-100 font-semibold text-sm">Script Content:</h3>
                  <pre className="w-full rounded-lg bg-slate-950 border border-slate-800 p-3 sm:p-4 text-[10px] sm:text-xs text-slate-100 overflow-x-auto whitespace-pre-wrap">
{`#!/bin/bash

# RepoHub Installation Script for Fedora
# Generated on 2025-11-29T13:29:26.072Z
# This script is idempotent and safe to run multiple times

set -e

echo "Starting package installation for Fedora..."

# Update package lists
echo "Updating package lists..."
sudo dnf update -y

# Install packages
echo "Installing packages: Add64"
sudo dnf install -y Add64

# Verify installation
echo "Verifying installation..."
for package in Add64; do
    if rpm -q $package >/dev/null 2>&1; then
        echo "✓ $package installed successfully"
    else
        echo "✗ $package installation failed"
    fi
done

echo "Installation completed!"`}
                  </pre>

                  <div className="space-y-2">
                    <h3 className="text-slate-100 font-semibold text-sm">How to use:</h3>
                    <ol className="list-decimal list-inside space-y-1 text-slate-300 text-xs sm:text-sm">
                      <li>Download the script file to your target machine.</li>
                      <li>
                        Make it executable (for Linux/macOS):
                        <code className="ml-1 rounded bg-slate-900 px-1.5 py-0.5 text-[11px]">chmod +x install-packages-fedora.sh</code>
                      </li>
                      <li>Run the script with appropriate permissions.</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
