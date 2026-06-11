import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function History() {
  const [historyVideos, setHistoryVideos] = useState([]);

  useEffect(() => {
    const savedHistory =
      JSON.parse(
        localStorage.getItem("watchHistory")
      ) || [];

    setHistoryVideos(savedHistory);
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] text-white p-6">

      <h1 className="text-4xl font-bold mb-2">
        Watch History
      </h1>

      <p className="text-gray-400 mb-8">
        Recently watched videos
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {historyVideos.length > 0 ? (
          historyVideos.map((video) => (
            <Link
              key={video.id}
              to={`/watch/${video.id}`}
            >
              <div className="bg-[#111827] rounded-2xl overflow-hidden hover:scale-105 transition">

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

                </div>

              </div>
            </Link>
          ))
        ) : (
          <p>No watch history found.</p>
        )}

      </div>

    </div>
  );
}

export default History;