function Playlists() {
return ( <div className="min-h-screen bg-[#030712] text-white p-10">

  {/* Header */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

    <div>
      <h1 className="text-5xl font-bold">
        MY COLLECTIONS
      </h1>

      <p className="text-xl text-gray-400 mt-3">
        Organize your favourite videos into custom playlists
      </p>
    </div>

    <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold transition">
      + New Playlist
    </button>

  </div>

  {/* Playlist Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* Watch Later */}
    <div className="bg-[#111827] rounded-2xl p-6 border border-gray-800 hover:border-cyan-500 hover:scale-105 transition-all duration-300 cursor-pointer">

      <div className="text-5xl mb-4">
        📺
      </div>

      <h2 className="text-2xl font-bold">
        Watch Later
      </h2>

      <p className="text-gray-400 mt-3">
        Save videos and watch them anytime.
      </p>

      <p className="text-cyan-400 mt-4 font-semibold">
        0 Videos
      </p>

    </div>

    {/* Liked Videos */}
    <div className="bg-[#111827] rounded-2xl p-6 border border-gray-800 hover:border-pink-500 hover:scale-105 transition-all duration-300 cursor-pointer">

      <div className="text-5xl mb-4">
      </div>

      <h2 className="text-2xl font-bold">
        Liked Videos
      </h2>

      <p className="text-gray-400 mt-3">
        Videos you liked and enjoyed.
      </p>

      <p className="text-pink-400 mt-4 font-semibold">
        0 Videos
      </p>

    </div>

    {/* Saved Videos */}
    <div className="bg-[#111827] rounded-2xl p-6 border border-gray-800 hover:border-green-500 hover:scale-105 transition-all duration-300 cursor-pointer">

      <div className="text-5xl mb-4">

      </div>

      <h2 className="text-2xl font-bold">
        Saved Videos
      </h2>

      <p className="text-gray-400 mt-3">
        Quick access to your saved content.
      </p>

      <p className="text-green-400 mt-4 font-semibold">
        0 Videos
      </p>

    </div>

  </div>

</div>


);
}

export default Playlists;
