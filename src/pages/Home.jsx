import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Category from "../components/Category";
import VideoCard from "../components/VideoCard";

function Home() {
const [videos, setVideos] = useState([]);
const [continueWatching, setContinueWatching] = useState([]);
const [selectedCategory, setSelectedCategory] =
useState("All");
const [searchTerm, setSearchTerm] = useState("");

useEffect(() => {
fetch(
"https://api-mockforge.onrender.com/api/databases/6a11cc44d70b9238a18bc925/resources/video"
)
.then((res) => res.json())
.then((data) => {
  setVideos([...data].reverse());

  const history =
    JSON.parse(
      localStorage.getItem("watchHistory")
    ) || [];

  setContinueWatching(
    history.slice(0, 3)
  );
})
  .catch((err) => console.log(err));


}, []);

const filteredVideos = videos.filter((video) => {
const categoryMatch =
selectedCategory === "All" ||
video.category === selectedCategory;


const searchMatch =
  video.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase()) ||

  video.category
    .toLowerCase()
    .includes(searchTerm.toLowerCase()) ||

  video.tags?.some((tag) =>
    tag
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

return categoryMatch && searchMatch;


});

return ( <div className="flex min-h-screen bg-[#030712]">

  <Sidebar />

  <div className="flex-1 p-3 md:p-6 text-white">

    <Navbar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    />

    <Hero />

    {continueWatching.length > 0 && (
      <>
        <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">
          Continue Watching
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

          {continueWatching.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
            />
          ))}

        </div>
      </>
    )}

    <Category
      selected={selectedCategory}
      setSelected={setSelectedCategory}
    />

    <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4">
      Total Videos: {filteredVideos.length}
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {filteredVideos.length > 0 ? (
        filteredVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))
      ) : (
        <div className="col-span-full text-center py-10">

          <h2 className="text-2xl font-bold text-gray-400">
            No videos found
          </h2>

          <p className="text-gray-500 mt-2">
            Try searching with another keyword.
          </p>

        </div>
      )}

    </div>

  </div>

</div>


);
}

export default Home;
