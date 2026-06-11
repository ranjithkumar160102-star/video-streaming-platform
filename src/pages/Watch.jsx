import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Watch() {
  const { id } = useParams();

  const [video, setVideo] = useState(null);
  const [videos, setVideos] = useState([]);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch(
      "https://api-mockforge.onrender.com/api/databases/6a11cc44d70b9238a18bc925/resources/video"
    )
      .then((res) => res.json())
      .then((data) => {
        setVideos(data);

        const selectedVideo = data.find(
          (item) => String(item.id) === String(id)
        );

        setVideo(selectedVideo);

        if (selectedVideo) {
          const history =
            JSON.parse(localStorage.getItem("watchHistory")) || [];

          const exists = history.find(
            (item) => item.id === selectedVideo.id
          );

          if (!exists) {
            history.unshift(selectedVideo);

            localStorage.setItem(
              "watchHistory",
              JSON.stringify(history.slice(0, 20))
            );
          }
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  const addComment = () => {
    if (!comment.trim()) return;

    setComments([
      {
        id: Date.now(),
        text: comment,
      },
      ...comments,
    ]);

    setComment("");
  };

  const saveToWatchLater = () => {
    const watchLater =
      JSON.parse(localStorage.getItem("watchLater")) || [];

    const exists = watchLater.find(
      (item) => item.id === video.id
    );

    if (exists) {
      alert("Video already saved");
      return;
    }

    watchLater.push(video);

    localStorage.setItem(
      "watchLater",
      JSON.stringify(watchLater)
    );

    alert("Video added to Watch Later");
  };

  if (!video) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const relatedVideos = videos.filter(
    (item) => String(item.id) !== String(id)
  );

  return (
    <div className="min-h-screen bg-[#030712] text-white p-3 md:p-5">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Main Video Section */}
        <div className="col-span-12 lg:col-span-7">

          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4">
            {video.title}
          </h1>

          <iframe
            src={video.videoUrl}
            title={video.title}
            allowFullScreen
            className="w-full h-[250px] md:h-[350px] lg:h-[450px] rounded-2xl"
          />

          <div className="mt-6">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

              <div className="flex items-center gap-3">

                <img
                  src={`https://ui-avatars.com/api/?name=${video.category}&background=06b6d4&color=fff`}
                  alt="channel"
                  className="w-12 h-12 rounded-full"
                />

                <div>
                  <h3 className="font-semibold text-lg">
                    {video.category} Channel
                  </h3>

                  <p className="text-gray-400 text-sm">
                    125K Subscribers
                  </p>
                </div>

              </div>

              <div className="flex gap-3">

                <button className="bg-[#111827] px-4 py-2 rounded-full">
                  👍 Like
                </button>

                <button
                  onClick={saveToWatchLater}
                  className="bg-[#111827] px-4 py-2 rounded-full"
                >
                  💾 Save
                </button>

              </div>

            </div>

            {/* Video Details */}
            <div className="bg-[#111827] rounded-2xl p-5 mt-6">

              <h2 className="text-2xl font-bold mb-4">
                📄 Video Details
              </h2>

              <p className="font-semibold text-cyan-400">
                👁 {video.views} Views
              </p>

              <p className="mt-4">
                <span className="font-semibold">
                  Category:
                </span>{" "}
                {video.category}
              </p>

              <p className="mt-4 text-gray-300 leading-7">
                {video.description}
              </p>

              <h3 className="mt-6 font-semibold text-lg">
                🏷 Tags
              </h3>

              <div className="flex flex-wrap gap-2 mt-3">

                {video.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-cyan-500 px-3 py-1 rounded-full text-sm text-white"
                  >
                    #{tag}
                  </span>
                ))}

              </div>

            </div>

            {/* Comments */}
            <div className="bg-[#111827] rounded-2xl p-5 mt-6">

              <h2 className="text-2xl font-bold mb-4">
                💬 Comments
              </h2>

              <div className="flex gap-3 mb-5">

                <input
                  type="text"
                  placeholder="Write a comment..."
                  value={comment}
                  onChange={(e) =>
                    setComment(e.target.value)
                  }
                  className="flex-1 bg-gray-800 p-3 rounded-lg outline-none"
                />

                <button
                  onClick={addComment}
                  className="bg-cyan-500 px-5 py-2 rounded-lg font-semibold"
                >
                  Post
                </button>

              </div>

              <div className="space-y-3">

                {comments.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#1f2937] p-3 rounded-lg"
                  >
                    {item.text}
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

        {/* Up Next */}
        <div className="col-span-12 lg:col-span-5">

          <h2 className="text-2xl font-bold mb-5">
            Up Next
          </h2>

          <div className="space-y-3">

            {relatedVideos.map((item) => (
              <Link
                key={item.id}
                to={`/watch/${item.id}`}
                className="block"
              >
                <div className="flex gap-3 p-2 rounded-xl hover:bg-[#111827]">

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-32 md:w-44 h-20 md:h-24 object-cover rounded-xl"
                  />

                  <div className="flex-1">

                    <h3 className="font-semibold text-sm">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-xs mt-2">
                      {item.category}
                    </p>

                    <p className="text-gray-500 text-xs">
                      {item.views} Views
                    </p>

                  </div>

                </div>
              </Link>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Watch;

