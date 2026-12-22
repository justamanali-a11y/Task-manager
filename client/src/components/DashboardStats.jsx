
import { ListTodo, Clock, Pencil, CheckCircle2 } from "lucide-react";
import Stat from "./Stat";

function DashboardStats({ tasks }) {
  const count = (status) => {
    return status === "All"
      ? tasks.length
      : tasks.filter((task) => task.status === status).length;
  };

  return (
    <section className="stats">
      <Stat title="Total Tasks" value={count("All")} icon={<ListTodo />} />
      <Stat title="Pending" value={count("Pending")} icon={<Clock />} />
      <Stat title="In Progress" value={count("In Progress")} icon={<Pencil />} />
      <Stat title="Completed" value={count("Completed")} icon={<CheckCircle2 />} />
    </section>
  );
}

export default DashboardStats;
