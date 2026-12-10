import { useState } from "react"

export const Home = () => {
    
     const [search, setSearch] = useState("");
  const [type, setType] = useState("All Types");
  const [language, setLanguage] = useState("All Languages");
  const [label, setLabel] = useState("All Labels");
  const [sort, setSort] = useState("Stars");

  const [savedCount] = useState(0);

  const suggestions = [
    "react good first issue",
    "python cli",
    "rust beginner",
    "open source docs",
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    console.log({ search, type, language, label, sort });
  };

  const filters = [
    {
      value: type,
      setter: setType,
      options: ["All Types", "Repositories", "Issues", "Developers"],
    },
    {
      value: language,
      setter: setLanguage,
      options: [
        "All Languages", "JavaScript", "TypeScript",
        "Python", "Java", "C++", "Go", "Rust",
      ],
    },
    {
      value: label,
      setter: setLabel,
      options: [
        "All Labels", "good first issue", "help wanted",
        "bug", "documentation", "beginner",
      ],
    },
    {
      value: sort,
      setter: setSort,
      options: ["Stars", "Recently Updated", "Most Forks", "Best Match"],
    },
  ];
    
    
    
    
    
    
    
    
    
    
    
    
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

      <main className="max-w-[1350px] mx-auto mt-3 pb-7">

        <section className="min-h-[490px] rounded-[22px]
        border border-white/30 bg-white/[0.13]
        backdrop-blur-xl flex flex-col items-center
        justify-center px-5 sm:px-8 py-10">

          {/* HEADING */}
          <div className="text-center">

            <h1 className="text-3xl sm:text-4xl md:text-[46px]
            lg:text-[50px] font-extrabold tracking-tight leading-tight">

              Discover.{" "}
              <span className="text-[#69E5A8]">
                Contribute.
              </span>{" "}
              Grow.

            </h1>

            <p className="mt-3 text-base sm:text-lg md:text-xl
            text-white/70 leading-relaxed">

              Find developers, explore repositories, and discover
              <br className="hidden sm:block" />
              beginner-friendly issues on GitHub.

            </p>

          </div>


          {/* SEARCH BAR */}
          <form
            onSubmit={handleSearch}
            className="w-full max-w-[800px] mt-7"
          >

            <div className="flex items-center gap-3
            rounded-full border border-white/35
            bg-white/[0.12] p-1.5 pl-4
            focus-within:border-[#69E5A8] transition-all">

              {/* Add search icon here */}

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for users, repositories or good first issues..."
                className="flex-1 min-w-0 bg-transparent
                outline-none text-sm sm:text-base
                text-white placeholder:text-white/70 py-2.5"
              />

              <span className="hidden sm:flex items-center
              justify-center border border-white/25
              rounded-md w-6 h-5 text-xs text-white/70">
                /
              </span>

              <button
                type="submit"
                className="bg-[#69E5A8] text-[#063D2B]
                font-bold text-sm sm:text-base
                px-6 sm:px-7 py-2.5 rounded-full
                hover:bg-[#50D995] transition shrink-0"
              >
                Search
              </button>

            </div>

          </form>


          {/* FILTERS */}
          <div className="w-full max-w-[800px]
          flex flex-wrap justify-center gap-2.5 mt-6">

            {filters.map((filter, index) => (

              <div
                key={index}
                className={`relative h-[43px] rounded-full
                border border-white/30 bg-white/[0.12]
                hover:bg-white/20 transition
                ${index === 3
                  ? "flex-[1.4] min-w-[175px]"
                  : "flex-1 min-w-[135px]"
                }`}
              >

                <select
                  value={filter.value}
                  onChange={(e) => filter.setter(e.target.value)}
                  className="w-full h-full appearance-none
                  bg-transparent text-white font-semibold
                  text-xs sm:text-sm outline-none cursor-pointer
                  px-4 pr-9"
                >

                  {filter.options.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#183E3D] text-white"
                    >
                      {index === 3 ? `Sort by: ${option}` : option}
                    </option>
                  ))}

                </select>

                <span className="absolute right-3.5 top-1/2
                -translate-y-1/2 pointer-events-none
                text-white/80 text-xs">
                  ⌄
                </span>

              </div>

            ))}

          </div>


          {/* SUGGESTED SEARCHES */}
          <div className="flex flex-wrap items-center
          justify-center gap-2 mt-6">

            <span className="text-white/65 text-sm mr-1">
              Try:
            </span>

            {suggestions.map((suggestion, index) => (

              <button
                key={index}
                type="button"
                onClick={() => setSearch(suggestion)}
                className="px-3 py-1 rounded-full
                border border-dashed border-white/30
                text-white/90 text-xs sm:text-sm
                hover:border-[#69E5A8]
                hover:bg-white/10 transition"
              >
                {suggestion}
              </button>

            ))}

          </div>

        </section>

      </main>

      <div className="max-w-[1350px] mx-auto mt-2 flex flex-wrap items-center gap-3">

  {/* EXPLORE HEADING */}
  <h2 className="text-2xl font-bold text-white mr-3">
    Explore
  </h2>

  {/* ALL */}
  <button
    className="px-6 py-3 rounded-full bg-[#69E5A8]
    text-[#063D2B] font-bold text-base
    hover:bg-[#50D995] transition"
  >
    All
  </button>

  {/* REPOSITORIES */}
  <button
    className="px-6 py-3 rounded-full
    border border-white/25 bg-white/[0.05]
    text-white font-medium text-base
    hover:bg-white/15 transition"
  >
    Repositories
  </button>

  {/* ISSUES */}
  <button
    className="px-6 py-3 rounded-full
    border border-white/25 bg-white/[0.05]
    text-white font-medium text-base
    hover:bg-white/15 transition"
  >
    Issues
  </button>

  {/* DEVELOPERS */}
  <button
    className="px-6 py-3 rounded-full
    border border-white/25 bg-white/[0.05]
    text-white font-medium text-base
    hover:bg-white/15 transition"
  >
    Developers
  </button>

  {/* SAVED */}
  <button
    className="px-6 py-3 rounded-full
    border border-white/25 bg-white/[0.05]
    text-white font-medium text-base
    hover:bg-white/15 transition"
  >
    Saved
  </button>

</div>

        </div>
    )
}