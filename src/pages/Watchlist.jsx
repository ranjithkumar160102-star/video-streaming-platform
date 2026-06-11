import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Watchlist() {
const [watchLaterVideos, setWatchLaterVideos] = useState([]);
const [showWatchLater, setShowWatchLater] = useState(false);

useEffect(() => {
const savedVideos =
JSON.parse(
localStorage.getItem("watchLater")
) || [];


setWatchLaterVideos(savedVideos);


}, []);

const removeFromWatchlist = (id) => {
const updatedVideos =
watchLaterVideos.filter(
(video) => video.id !== id
);


setWatchLaterVideos(updatedVideos);

localStorage.setItem(
  "watchLater",
  JSON.stringify(updatedVideos)
);

};

return ( <div className="min-h-screen bg-[#030712] text-white p-5 md:p-10">

  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

  <div>
    <h1 className="text-3xl md:text-5xl font-bold">
      WATCHLIST
    </h1>

<p className="text-gray-400 text-lg mt-3">
  Your saved videos and playlists
</p>

  </div>

<button
onClick={() => {
localStorage.removeItem("watchLater");
setWatchLaterVideos([]);
}}
className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold"

>

Clear All


  </button>

</div>

  <div
    onClick={() =>
      setShowWatchLater(!showWatchLater)
    }
    className="bg-[#111827] p-5 rounded-2xl border border-gray-800 hover:border-cyan-500 hover:scale-105 transition-all duration-300 cursor-pointer mb-6 w-full md:w-[320px]"
  >
    <h2 className="text-2xl font-bold">
      📁 Watch Later
    </h2>

    <p className="text-gray-400 mt-2">
      Videos saved for later viewing
    </p>

    <p className="text-cyan-400 mt-4 font-semibold">
      {watchLaterVideos.length} Videos
    </p>
  </div>

  {showWatchLater && (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      {watchLaterVideos.length > 0 ? (
        watchLaterVideos.map((video) => (
          <Link
            key={video.id}
            to={`/watch/${video.id}`}
          >
            <div className="bg-[#111827] rounded-2xl overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300">

              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">

                <h3 className="font-bold">
                  {video.title}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  {video.views} Views
                </p>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    removeFromWatchlist(video.id);
                  }}
                  className="mt-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  🗑 Remove
                </button>

              </div>

            </div>
          </Link>
        ))
      ) : (
        <div className="text-gray-400 text-lg">
          No videos saved yet.
        </div>
      )}

    </div>
  )}

</div>


);
}

export default Watchlist;
