import { Link } from "react-router-dom";

function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video.id}`}>
      <div className="bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">

        <div className="relative">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-44 md:h-52 object-cover"
          />

          <span className="absolute top-2 left-2 bg-cyan-500 text-white text-xs px-2 py-1 rounded-lg">
            {video.category}
          </span>
        </div>

        <div className="p-3 md:p-4">
          <h3 className="font-bold text-base md:text-lg line-clamp-2">
            {video.title}
          </h3>

          <p className="text-gray-400 text-sm mt-2 line-clamp-2">
            {video.description}
          </p>

          <p className="text-gray-400 text-sm mt-3">
            👁 {video.views} Views
          </p>
        </div>

      </div>
    </Link>
  );
}

export default VideoCard;