import { useState } from "react";

const Timeline = () => {
  const [timelineData] = useState(() => {
    const saved = localStorage.getItem("timeline");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Filter by interaction type
  const filteredTimeline =
    filter === "All"
      ? timelineData
      : timelineData.filter((item) =>
          item.title.startsWith(filter)
        );

  // Search by friend name or interaction
  const searchedTimeline = filteredTimeline.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
    );
    
    console.log(timelineData);

  return (
    <section className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold text-green-900 mb-8">
        Timeline
      </h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by friend or interaction..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full md:w-96"
        />
      </div>

      {/* Filter */}
      <div className="mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-72 border border-gray-300 rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-green-700"
        >
          <option value="All">Filter Timeline</option>
          <option value="Call">Call</option>
          <option value="Text">Text</option>
          <option value="Video">Video</option>
        </select>
      </div>

      {timelineData.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-500">
            No Timeline Activity Yet
          </h2>

          <p className="text-gray-400 mt-2">
            Call, Text, or Video a friend to create your first activity.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {searchedTimeline.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-900"
            >
              <h2 className="text-xl font-bold text-gray-800">
                {item.title}
              </h2>

              <p className="text-gray-500 mt-2">
                📅 {item.date}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Timeline;