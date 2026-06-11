function Hero() {
  return (
   <div className="mt-8 rounded-3xl p-5 md:p-10 bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-700">
      <div className="max-w-2xl">
        <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
          Premium Streaming
        </span>

       <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-6 leading-tight text-white">
          Watch Unlimited
          <br />
          Entertainment
        </h1>

        <p className="mt-4 text-sm md:text-base text-gray-200">
          Stream trending music, gaming, movies and viral videos
          with a modern immersive experience.
        </p>

       <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold">
            ▶ Explore Now
          </button>

          <button className="border border-white px-6 py-3 rounded-xl">
            ⊞ My List
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;