import { useState } from "react";

const Timeline = () => {
  const [timelineData] = useState(() => {
    const saved = localStorage.getItem("timeline");
    return saved ? JSON.parse(saved) : [];
  });
    
  return (
    <section className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold text-green-900 mb-8">
        Timeline
      </h1>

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
          {timelineData.map((item) => (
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