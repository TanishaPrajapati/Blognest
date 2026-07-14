export default function Newsletter() {
  return (
    <div className="bg-linear-to-r from-purple-600 to-indigo-500 rounded-2xl p-6 text-white mt-6">

      <h3 className="text-2xl font-bold">
        Stay Updated
      </h3>

      <p className="mt-3 text-white">
        Subscribe to receive our latest articles.
      </p>

      <input
        type="email"
        placeholder="Your email"
        className="w-full mt-5 p-3 rounded-lg text-black outline-none"
      />

      <button className="mt-4 w-full bg-white text-purple-700 py-3 rounded-lg font-semibold">
        Subscribe
      </button>

    </div>
  );
}