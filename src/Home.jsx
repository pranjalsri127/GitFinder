import { useState } from "react"

export const Home = () => {
    return(
        <div className="min-h-screen w-full text-white px-5 sm:px-8 lg:px-16">
         <nav className="max-w-[1350px] mx-auto flex items-center justify-between pt-7 pb-3">

        <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
          Git <span className="text-[#69E5A8]">Finder</span>
        </div>

        <button
          type="button"
          className="flex items-center gap-2.5 px-4 py-2 rounded-full
          border border-white/25 bg-white/10 hover:bg-white/20 transition"
        >
          {/* Add bookmark icon here */}

          <span className="text-sm font-semibold">Saved</span>

          <span className="bg-[#69E5A8] text-[#063D2B] text-xs
          font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {savedCount}
          </span>
        </button>

      </nav>
        </div>
    )
}