import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function ChannelDashboard() {
const [videos, setVideos] = useState([]);
const [editingVideo, setEditingVideo] = useState(null);

useEffect(() => {
fetch(
"https://api-mockforge.onrender.com/api/databases/6a11cc44d70b9238a18bc925/resources/video"
)
.then((res) => res.json())
.then((data) => {
setVideos([...data].reverse());
})
.catch((err) => console.log(err));
}, []);

const myVideos = videos.filter(
(video) => video.views === "0"
);

const editVideo = (video) => {
  setEditingVideo(video);
};

const deleteVideo = (id) => {
  const updatedVideos = videos.filter(
    (video) => video.id !== id
  );

  setVideos(updatedVideos);

  alert("Video Deleted");
};

const saveEdit = () => {
  const updatedVideos = videos.map((video) =>
    video.id === editingVideo.id
      ? editingVideo
      : video
  );

  setVideos(updatedVideos);

  setEditingVideo(null);

  alert("Video Updated");
};

return ( <div className="min-h-screen bg-[#030712] text-white p-8"> <h1 className="text-4xl font-bold mb-3">
Channel Dashboard </h1>

  <p className="text-gray-400 mb-8">
    Welcome Channel Owner
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

    <div className="bg-[#111827] p-6 rounded-2xl">
      <h2 className="text-2xl font-bold">
        🎬 My Videos
      </h2>

      <p className="text-gray-400 mt-2">
        Total Videos: {myVideos.length}
      </p>
    </div>

    <div className="bg-[#111827] p-6 rounded-2xl">
      <h2 className="text-2xl font-bold">
        📤 Upload Video
      </h2>

      <p className="text-gray-400 mt-2">
        Add new videos to your channel
      </p>

      <Link
        to="/upload"
        className="inline-block mt-4 bg-cyan-500 px-4 py-2 rounded-lg font-semibold"
      >
        Open Upload
      </Link>
    </div>

    <div className="bg-[#111827] p-6 rounded-2xl">
      <h2 className="text-2xl font-bold">
        📊 Analytics
      </h2>

      <p className="text-gray-400 mt-2">
        Total Views: {
          myVideos.reduce(
            (total, video) =>
              total + Number(video.views || 0),
            0
          )
        }
      </p>
    </div>

  </div>

  <h2 className="text-3xl font-bold mb-6">
    My Uploaded Videos
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {myVideos.map((video) => (
      <div
        key={video.id}
        className="bg-[#111827] rounded-2xl overflow-hidden"
      >
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />

        <div className="p-4">

          <h3 className="font-bold text-lg">
            {video.title}
          </h3>

          <p className="text-gray-400 mt-2">
            {video.category}
          </p>

          <p className="text-cyan-400 mt-2">
            👁 {video.views} Views
          </p>

        </div>

    <div className="flex gap-2 mt-4">

  <button
    onClick={() => editVideo(video)}
    className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg font-semibold"
  >
    Edit Video
  </button>

  <button
    onClick={() => deleteVideo(video.id)}
    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold"
  >
    Delete Video
  </button>

{editingVideo && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

    <div className="bg-[#111827] p-6 rounded-2xl w-[500px]">

      <h2 className="text-2xl font-bold mb-4">
        Edit Video
      </h2>

      <input
        type="text"
        value={editingVideo.title}
        onChange={(e) =>
          setEditingVideo({
            ...editingVideo,
            title: e.target.value,
          })
        }
        className="w-full p-3 rounded bg-gray-800 mb-3"
      />

      <input
        type="text"
        value={editingVideo.category}
        onChange={(e) =>
          setEditingVideo({
            ...editingVideo,
            category: e.target.value,
          })
        }
        className="w-full p-3 rounded bg-gray-800 mb-3"
      />

      <textarea
        value={editingVideo.description || ""}
        onChange={(e) =>
          setEditingVideo({
            ...editingVideo,
            description: e.target.value,
          })
        }
        className="w-full p-3 rounded bg-gray-800 mb-3"
        rows="4"
      />

      <div className="flex gap-3">

        <button
          onClick={saveEdit}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg"
        >
          Save
        </button>

        <button
          onClick={() => setEditingVideo(null)}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
        >
          Cancel
        </button>

      </div>

    </div>

  </div>
)}


</div>

      </div>
    ))}

  </div>
</div>

);
}

export default ChannelDashboard;
