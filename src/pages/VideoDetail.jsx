import { useParams, Link } from "react-router-dom"

export default function VideoDetail() {
  const { id } = useParams()

  const videos = [
    {
      id: 1,
      title: "Pavazha Malli Song",
      image:
        "https://i.ytimg.com/vi/b68HETiNO98/maxresdefault.jpg",
      video:
        "https://www.youtube.com/embed/b68HETiNO98?autoplay=1",
      views: "350 views",
      category: "Music",
    },

   {
  id: 2,
  title: "Oru Peru Varalaru",

  image:
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c",

  video:
    "https://www.youtube.com/embed/ip8o5hDFLhI?autoplay=1",

  views: "450 views",
  category: "Music",
},

    {
      id: 3,
      title: "Mutta Kalakki",
      image:
        "https://i.ytimg.com/vi/0a8pJ-MQx6I/maxresdefault.jpg",
      video:
        "https://www.youtube.com/embed/0a8pJ-MQx6I",
      views: "500 views",
      category: "Music",
    },

    {
      id: 4,
      title: "COMPANY BOARD",
      image:
        "https://i.ytimg.com/vi/p4rmh8Q3230/maxresdefault.jpg",
      video:
       "https://www.youtube.com/embed/p4rmh8Q3230",
      views: "550 views",
      category: "Education",
    },

    {
      id: 5,
      title: "Friends Comedy Scenes",
      image:
        "https://i.ytimg.com/vi/6ZfuNTqbHE8/maxresdefault.jpg",
      video:
        "https://www.youtube.com/embed/6ZfuNTqbHE8",
      views: "650 views",
      category: "Comedy",
    },

    {
      id: 6,
      title: "Technology Review",
      image:
        "https://i.ytimg.com/vi/RR2EI8EEOOw/maxresdefault.jpg",
      video:
         "https://www.youtube.com/embed/RR2EI8EEOOw",
      views: "750 views",
      category: "Tech",
    },

    {
      id: 7,
      title: "Car Racing Game",
      image:
        "https://i.ytimg.com/vi/8joyBfDsW6Q/maxresdefault.jpg",
      video:
        "https://www.youtube.com/embed/8joyBfDsW6Q",
      views: "700 views",
      category: "Gaming",
    },

    {
      id: 8,
      title:  "News Live Update",
      image:
       "https://i.ytimg.com/vi/8jDtWFmEgzU/maxresdefault.jpg",
      video:
        "https://www.youtube.com/embed/8jDtWFmEgzU",
      views: "800 views",
      category: "News",
    },
  ]

  const currentVideo = videos.find(
    (video) => video.id === Number(id)
  )

  return (
    <div className="bg-[#020817] min-h-screen text-white p-3 md:p-6">

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* LEFT */}
       <div className="flex-1 max-w-4xl">

          {/* Video */}
          <div className="rounded-3xl overflow-hidden border border-cyan-500/10 bg-[#081121]">

            <iframe
              width="100%"
             height="250"
              src={currentVideo.video}
              title={currentVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
             className="w-full h-[250px] md:h-[400px] lg:h-[600px]"
            ></iframe>
          </div>

          {/* Details */}
          <div className="mt-5">

           <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
              {currentVideo.title}
            </h1>

            <p className="text-gray-400 mt-2">
              {currentVideo.views} • Streaming Now
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-6">

              <button className="bg-cyan-500 hover:bg-cyan-400 transition px-6 py-3 rounded-xl font-semibold">
                👍 Like
              </button>

              <button className="bg-[#111827] hover:bg-[#1f2937] transition px-6 py-3 rounded-xl font-semibold">
                ➕ Watchlist
              </button>

              <button className="bg-[#111827] hover:bg-[#1f2937] transition px-6 py-3 rounded-xl font-semibold">
                📤 Share
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE SUGGESTIONS */}
        <div>

          <h2 className="text-2xl font-bold mb-5">
            Suggested Videos
          </h2>

          <div className="flex flex-col gap-4">

  {videos
    .filter((video) => video.id !== Number(id))
    .map((video) => (
                <Link
                  to={`/video/${video.id}`}
                  key={video.id}
                  className="bg-[#081121] rounded-2xl overflow-hidden border border-cyan-500/10 hover:border-cyan-400/40 transition"
                >

                  <img
               src={video.image}
               alt={video.title}
               className="w-full h-32 md:h-40 object-cover"
          />

                  <div className="p-4">

                    <h3 className="font-semibold line-clamp-2">
                      {video.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2">
                      {video.views}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}