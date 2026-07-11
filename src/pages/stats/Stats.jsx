
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Stats = () => {
  const timeline =
    JSON.parse(localStorage.getItem("timeline")) || [];

  const callCount = timeline.filter((item) =>
    item.title.startsWith("Call")
  ).length;

  const textCount = timeline.filter((item) =>
    item.title.startsWith("Text")
  ).length;

  const videoCount = timeline.filter((item) =>
    item.title.startsWith("Video")
  ).length;

  const chartData = [
    {
      name: "Call",
      value: callCount,
    },
    {
      name: "Text",
      value: textCount,
    },
    {
      name: "Video",
      value: videoCount,
    },
  ];

  const COLORS = [
    "#1F4F46",
    "#7C3AED",
    "#22C55E",
  ];

  return (
    <section className="bg-[#F5F8FC] min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">

        <h1 className="text-5xl font-bold mb-8">
          Friendship Analytics
        </h1>

        <div className="bg-white rounded-xl shadow-md p-8">

          <h2 className="text-green-900 font-semibold mb-6">
            By Interaction Type
          </h2>

          <div className="w-full h-[400px]">

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>

                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>
            </ResponsiveContainer>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Stats;