
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function DailyProgressChart({ tasks }) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));

    const dateKey = date.toLocaleDateString("en-CA");

    const dailyTasks = tasks.filter((task) => {
      const taskDate = task.created_at
        ? new Date(task.created_at).toLocaleDateString("en-CA")
        : null;

      return taskDate === dateKey;
    });

    return {
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      completed: dailyTasks.filter(
        (task) => task.status === "Completed"
      ).length,
      pending: dailyTasks.filter(
        (task) => task.status !== "Completed"
      ).length,
    };
  });

  return (
    <div className="chart-card">
      <h2>Daily Task Progress</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={days}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="completed"
            stroke="#16a34a"
            strokeWidth={3}
            name="Completed"
          />

          <Line
            type="monotone"
            dataKey="pending"
            stroke="#f59e0b"
            strokeWidth={3}
            name="Pending"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DailyProgressChart;
