import { useLoaderData, useParams } from "react-router-dom";
import {
  Phone,
  MessageSquare,
  Video,
  Archive,
  AlarmClock,
  Trash2,
  Pencil,
} from "lucide-react";
import { toast } from "react-toastify";

const FriendDetail = () => {
  const friends = useLoaderData();
  const { id } = useParams();

  const friend = friends.find((f) => f.id === Number(id));

  if (!friend) {
    return <h1>Friend not found</h1>;
  }

  // Handle Quick Check-In
  const handleCheckIn = (type) => {
    const activity = {
      id: Date.now(),
      title: `${type} with ${friend.name}`,
      date: new Date().toLocaleDateString(),
    };

    const timeline =
      JSON.parse(localStorage.getItem("timeline")) || [];

    timeline.unshift(activity);

    localStorage.setItem(
      "timeline",
      JSON.stringify(timeline)
    );

    toast.success(`${type} Added Successfully!`);
  };

  return (
    <section className="bg-[#F5F8FC] py-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">

        {/* LEFT */}
        <div>

          <div className="bg-white rounded-xl shadow p-8 text-center">

            <img
              src={friend.picture}
              alt={friend.name}
              className="w-24 h-24 rounded-full mx-auto object-cover"
            />

            <h2 className="text-2xl font-bold mt-5">
              {friend.name}
            </h2>

            <span
              className={`px-3 py-1 rounded-full text-white text-sm ${
                friend.status === "overdue"
                  ? "bg-red-500"
                  : friend.status === "almost due"
                  ? "bg-yellow-500"
                  : "bg-green-900"
              }`}
            >
              {friend.status}
            </span>

            <div className="flex justify-center gap-2 mt-4">
              {friend.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-green-100 text-green-900 text-xs px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-6 italic text-gray-500">
              {friend.bio}
            </p>

            <p className="text-gray-600 mt-4">
              {friend.email}
            </p>

          </div>

          <button className="w-full bg-white mt-4 rounded-lg py-3 flex justify-center items-center gap-2">
            <AlarmClock size={18} />
            Snooze 2 Weeks
          </button>

          <button className="w-full bg-white mt-3 rounded-lg py-3 flex justify-center items-center gap-2">
            <Archive size={18} />
            Archive
          </button>

          <button className="w-full bg-white mt-3 rounded-lg py-3 text-red-500 flex justify-center items-center gap-2">
            <Trash2 size={18} />
            Delete
          </button>

        </div>

        {/* RIGHT */}
        <div className="lg:col-span-2">

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-4">

            <div className="bg-white rounded-xl p-6 shadow text-center">
              <h2 className="text-4xl font-bold text-green-900">
                {friend.days_since_contact}
              </h2>
              <p>Days Since Contact</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow text-center">
              <h2 className="text-4xl font-bold text-green-900">
                {friend.goal}
              </h2>
              <p>Goal (Days)</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow text-center">
              <h2 className="text-3xl font-bold text-green-900">
                {friend.next_due_date}
              </h2>
              <p>Next Due</p>
            </div>

          </div>

          {/* Goal */}
          <div className="bg-white rounded-xl shadow mt-5 p-6">

            <div className="flex justify-between">

              <h2 className="font-bold text-2xl text-green-900">
                Relationship Goal
              </h2>

              <button className="btn btn-sm">
                <Pencil size={16} />
                Edit
              </button>

            </div>

            <p className="mt-4">
              Connect every
              <span className="font-bold">
                {" "}
                {friend.goal} days
              </span>
            </p>

          </div>

          {/* Quick Check-In */}
          <div className="bg-white rounded-xl shadow mt-5 p-6">

            <h2 className="font-bold mb-4 text-green-900 text-2xl">
              Quick Check-In
            </h2>

            <div className="grid grid-cols-3 gap-4">

              <button
                onClick={() => handleCheckIn("Call")}
                className="shadow rounded-lg py-6 hover:bg-gray-100"
              >
                <Phone className="mx-auto" />
                <p>Call</p>
              </button>

              <button
                onClick={() => handleCheckIn("Text")}
                className="shadow rounded-lg py-6 hover:bg-gray-100"
              >
                <MessageSquare className="mx-auto" />
                <p>Text</p>
              </button>

              <button
                onClick={() => handleCheckIn("Video")}
                className="shadow rounded-lg py-6 hover:bg-gray-100"
              >
                <Video className="mx-auto" />
                <p>Video</p>
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default FriendDetail;