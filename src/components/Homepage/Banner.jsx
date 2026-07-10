import { UserPlus } from "lucide-react";

const Banner = () => {
  return (
    <section className="bg-[#F7F9FC] max-w-7xl mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto px-4 text-center">

        {/* Heading */}
        <h1 className="text-5xl font-bold text-[#1F2937]">
          Friends to keep close in your life
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-gray-500 max-w-xl mx-auto leading-7">
          Your personal shelf of meaningful connections. Browse, tend,
          and nurture the relationships that matter most.
        </p>

        {/* Button */}
        <button className="btn bg-[#1F5C46] hover:bg-[#174A38] text-white border-none mt-8 rounded-lg">
          <UserPlus size={18} />
          Add a Friend
        </button>

        {/*  Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 py-8">
            <h2 className="text-4xl font-bold text-[#1F5C46]">10</h2>
            <p className="mt-3 text-gray-500">Total Friends</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 py-8">
            <h2 className="text-4xl font-bold text-[#1F5C46]">3</h2>
            <p className="mt-3 text-gray-500">On Track</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 py-8">
            <h2 className="text-4xl font-bold text-[#1F5C46]">6</h2>
            <p className="mt-3 text-gray-500">Need Attention</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 py-8">
            <h2 className="text-4xl font-bold text-[#1F5C46]">12</h2>
            <p className="mt-3 text-gray-500">Interactions This Month</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Banner;