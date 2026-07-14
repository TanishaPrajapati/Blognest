export default function Trending() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h3 className="text-xl font-bold mb-5">
        🔥 Trending Now
      </h3>

      <div className="space-y-5">

        {[
          "Artificial Intelligence",
          "Remote Work",
          "Travel Tips",
          "Healthy Lifestyle",
        ].map((item, index) => (

          <div
            key={index}
            className="border-b pb-4 last:border-none"
          >
            <p className="font-semibold">{item}</p>
            <span className="text-sm text-gray-500">
              {12 + index} Articles
            </span>
          </div>

        ))}

      </div>

    </div>
  );
}