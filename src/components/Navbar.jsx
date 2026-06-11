import { Search } from "lucide-react";
import { useState, useEffect } from "react";

function Navbar({ searchTerm, setSearchTerm }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("searchHistory")) || [];

    setHistory(savedHistory);
  }, []);

  const saveSearchHistory = (value) => {
    if (!value.trim()) return;

    const oldHistory =
      JSON.parse(localStorage.getItem("searchHistory")) || [];

    const updatedHistory = [
      value,
      ...oldHistory.filter((item) => item !== value),
    ].slice(0, 10);

    localStorage.setItem(
      "searchHistory",
      JSON.stringify(updatedHistory)
    );

    setHistory(updatedHistory);
  };

  return (
    <div className="flex justify-between items-center mb-6 px-2">

      <h1 className="text-2xl font-bold text-white">
        Video Streaming Platform
      </h1>

     <div className="flex items-center gap-4 mr-32">

        {/* Search */}
        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                saveSearchHistory(searchTerm);
              }
            }}
            className="bg-gray-800 pl-10 pr-4 py-2 rounded-lg text-white outline-none w-64"
          />

          {history.length > 0 && (
            <div className="absolute top-12 left-0 w-full bg-[#111827] rounded-lg p-3 border border-gray-700 z-50">

              {history.map((item, index) => (
                <div
                  key={index}
                  className="text-sm text-white py-1 cursor-pointer hover:text-cyan-400"
                  onClick={() => setSearchTerm(item)}
                >
                  🔍 {item}
                </div>
              ))}

            </div>
          )}

        </div>

        {/* Sign In */}
        <button className="border border-cyan-500 text-cyan-400 px-4 py-2 rounded-lg">
          Sign In
        </button>

        {/* Premium */}
        <button className="bg-cyan-500 px-5 py-2 rounded-xl font-semibold">
          Premium
        </button>

      </div>

    </div>
  );
}

export default Navbar;