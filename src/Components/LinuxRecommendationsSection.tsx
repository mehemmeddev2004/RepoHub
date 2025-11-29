"use client"

import React from "react"

interface LinuxRecommendationsSectionProps {
  recommendedPackages: string[]
  selectedRecommendedPackages: string[]
  setSelectedRecommendedPackages: React.Dispatch<React.SetStateAction<string[]>>
  aptCommand: string
  dnfCommand: string
  setAptCommand: React.Dispatch<React.SetStateAction<string>>
  setDnfCommand: React.Dispatch<React.SetStateAction<string>>
}

const LinuxRecommendationsSection: React.FC<LinuxRecommendationsSectionProps> = ({
  recommendedPackages,
  selectedRecommendedPackages,
  setSelectedRecommendedPackages,
  aptCommand,
  dnfCommand,
  setAptCommand,
  setDnfCommand,
}) => {
  if (recommendedPackages.length === 0) return null

  return (
    <div className="mt-10 space-y-4" data-aos="fade-up" data-aos-delay="450">
      <div className="space-y-2 text-center">
        <h3 className="text-2xl font-semibold text-white">Your Linux recommendations</h3>
        <p className="text-slate-300 text-sm">
          Based on your role and Linux platform, here are essential packages and ready-to-run commands.
        </p>
      </div>

      <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-100 mb-1">Recommended packages</h4>
          <p className="text-xs text-slate-400 mb-2">
            Select the packages you want to include in your installation script.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 max-h-64 overflow-y-auto">
            {recommendedPackages.map((pkg) => {
              const checked = selectedRecommendedPackages.includes(pkg)
              return (
                <label
                  key={pkg}
                  className={`relative flex items-start gap-2 rounded-lg border px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${{
                    true: "border-blue-500 bg-blue-500/10 shadow-sm shadow-blue-500/40",
                    false: "border-slate-800 bg-slate-950/80 hover:border-blue-500/60 hover:bg-slate-950",
                  }[String(checked) as "true" | "false"]}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      setSelectedRecommendedPackages((prev) =>
                        prev.includes(pkg) ? prev.filter((p) => p !== pkg) : [...prev, pkg],
                      )
                    }}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-slate-600 bg-slate-950 text-blue-500 focus:ring-blue-500/40"
                  />
                  <span className="text-slate-100">{pkg}</span>
                </label>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>
            {selectedRecommendedPackages.length} of {recommendedPackages.length} packages selected.
          </span>
          <button
            type="button"
            disabled={selectedRecommendedPackages.length === 0}
            onClick={() => {
              const uniquePkgs = Array.from(new Set(selectedRecommendedPackages))
              if (uniquePkgs.length === 0) {
                setAptCommand("")
                setDnfCommand("")
                return
              }
              const pkgList = uniquePkgs.join(" ")
              setAptCommand(`sudo apt update && sudo apt install -y ${pkgList}`)
              setDnfCommand(`sudo dnf update -y && sudo dnf install -y ${pkgList}`)
            }}
            className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors ${
              selectedRecommendedPackages.length === 0
                ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            Generate script from selected
          </button>
        </div>

        {aptCommand && (
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-slate-100">Ubuntu/Debian (apt)</h4>
            <pre className="text-[11px] sm:text-xs rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 overflow-x-auto">
{aptCommand}
            </pre>
          </div>
        )}

        {dnfCommand && (
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-slate-100">Fedora (dnf)</h4>
            <pre className="text-[11px] sm:text-xs rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-slate-100 overflow-x-auto">
{dnfCommand}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default LinuxRecommendationsSection
