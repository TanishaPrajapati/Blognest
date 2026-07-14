import { categories } from "../data/categories";

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center sm:text-left">
          Explore Categories
        </h2>

        <button className="text-purple-600 font-semibold hover:text-purple-800 transition">
          View All →
        </button>

      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">

        {categories.map((item) => (

          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-5 sm:p-6 text-center cursor-pointer hover:-translate-y-2"
          >

            <div
              className={`w-14 h-14 sm:w-16 sm:h-16 ${item.color} rounded-full flex items-center justify-center text-2xl sm:text-3xl mx-auto`}
            >
              {item.icon}
            </div>

            <h3 className="font-bold text-sm sm:text-lg mt-4">
              {item.title}
            </h3>

            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              {item.posts} Articles
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}