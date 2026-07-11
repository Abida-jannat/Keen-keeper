import { use } from "react";
import { Link } from "react-router-dom";

const Friends = ({ friendPromise }) => {
  const friends = use(friendPromise);

  console.log(friends);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Your Friends
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {friends.map((friend) => (
          <Link
            key={friend.id}
            to={`/friends/${friend.id}`}
            className="block"
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 text-center cursor-pointer">

              {/* Profile Picture */}
              <img
                src={friend.picture}
                alt={friend.name}
                className="w-20 h-20 rounded-full mx-auto object-cover"
              />

              {/* Name */}
              <h3 className="mt-4 text-lg font-bold text-gray-800">
                {friend.name}
              </h3>

              {/* Days Since Contact */}
              <p className="text-sm text-gray-500 mt-1">
                {friend.days_since_contact} days ago
              </p>

              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {friend.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Status */}
              <div className="mt-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                    friend.status === "overdue"
                      ? "bg-red-500"
                      : friend.status === "almost due"
                      ? "bg-yellow-500"
                      : "bg-green-700"
                  }`}
                >
                  {friend.status.charAt(0).toUpperCase() +
                    friend.status.slice(1)}
                </span>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Friends;