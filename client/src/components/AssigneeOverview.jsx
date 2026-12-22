
function AssigneeOverview({ tasks }) {
  const people = tasks.reduce((result, task) => {
    const name = task.assigned_to?.trim() || "Unassigned";
    const key = name.toLowerCase();

    if (!result[key]) {
      result[key] = {
        name,
        total: 0,
        completed: 0,
        pending: 0,
        inProgress: 0,
      };
    }

    result[key].total++;

    if (task.status === "Completed") {
      result[key].completed++;
    } else if (task.status === "Pending") {
      result[key].pending++;
    } else if (task.status === "In Progress") {
      result[key].inProgress++;
    }

    return result;
  }, {});

  const teamMembers = Object.values(people);

  return (
    <section className="assignee-overview">
      <h2>Team Task Overview</h2>

      {teamMembers.length === 0 ? (
        <p>No assigned tasks yet.</p>
      ) : (
        <div className="assignee-grid">
          {teamMembers.map((person) => (
            <article className="assignee-card" key={person.name}>
              <h3>{person.name}</h3>

              <h2>{person.total}</h2>
              <p>Total Tasks</p>

              <div className="assignee-stats">
                <span>Completed: {person.completed}</span>
                <span>Pending: {person.pending}</span>
                <span>In Progress: {person.inProgress}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AssigneeOverview;
