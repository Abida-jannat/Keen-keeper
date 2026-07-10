import { use } from "react";

const Friends = ({ friendPromise }) => {
    const friends = use(friendPromise);
     console.log(friends);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Your Friends
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-6 text-center hover:shadow-lg transition"
          >
            {/* Profile Picture */}
            <img
              src={friend.picture}
              alt={friend.name}
              className="w-20 h-20 rounded-full mx-auto object-cover"
            />

            {/* Name */}
            <h3 className="text-xl font-bold mt-4 text-gray-800">
              {friend.name}
            </h3>

            {/* Days */}
            <p className="text-gray-400 text-sm mt-1">
              {friend.days_since_contact} days ago
            </p>

            {/* Tags */}
            <div className="flex justify-center flex-wrap gap-2 mt-4">
              {friend.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Status */}
            <div className="mt-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                  friend.status === "overdue"
                    ? "bg-red-500"
                    : friend.status === "almost due"
                    ? "bg-yellow-500"
                    : "bg-green-600"
                }`}
              >
                {friend.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Friends;