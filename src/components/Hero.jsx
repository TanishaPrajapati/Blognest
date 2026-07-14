import { Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8">

          <Star
            size={18}
            className="text-yellow-400 fill-yellow-400"
          />

          <span className="text-sm sm:text-base md:text-lg">
            Discover. Learn. Grow.
          </span>

        </div>

        {/* Heading */}
        <h1 className="font-bold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white">

          Stories that inspire

          <br />

          curiosity & growth

        </h1>

        {/* Description */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-7 md:leading-9">

          Explore insightful articles on technology,
          design, business, travel and more.

          <br className="hidden md:block" />

          Stay inspired with fresh stories from around
          the world.

        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          <button className="bg-linear-to-r from-purple-700 to-violet-500 px-8 py-3 sm:px-10 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:scale-105 transition">

            Explore Articles

          </button>

          <button className="border border-white/40 bg-white/10 backdrop-blur-md px-8 py-3 sm:px-10 sm:py-4 rounded-xl text-base sm:text-lg hover:bg-white/20 transition">

            Learn More

          </button>

        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h2 className="text-3xl font-bold text-purple-400">
              500+
            </h2>
            <p className="mt-2 text-gray-200">
              Articles
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h2 className="text-3xl font-bold text-purple-400">
              100K+
            </h2>
            <p className="mt-2 text-gray-200">
              Readers
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
            <h2 className="text-3xl font-bold text-purple-400">
              50+
            </h2>
            <p className="mt-2 text-gray-200">
              Categories
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}