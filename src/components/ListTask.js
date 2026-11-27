import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/actions";
import Task from "./Task";

const filters = [
  { value: "all", label: "All" },
  { value: "notDone", label: "Not done" },
  { value: "done", label: "Done" },
];

// Reads the tasks and the filter from the store, shows the filter buttons
// and the tasks that match the filter.
function ListTask() {
  const tasks = useSelector((state) => state.tasks);
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();

  // the number of tasks in each filter, calculated from the list (not stored in the state)
  const counts = {
    all: tasks.length,
    done: tasks.filter((task) => task.isDone).length,
    notDone: tasks.filter((task) => !task.isDone).length,
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  const emptyMessages = {
    all: "No task yet. Add one above.",
    done: "No task is done yet.",
    notDone: "Everything is done!",
  };

  return (
    <section className="list">
      <div className="filters" role="group" aria-label="Filter the tasks">
        {filters.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? "filter selected" : "filter"}
            aria-pressed={filter === f.value}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label} <span className="count">{counts[f.value]}</span>
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="empty">{emptyMessages[filter]}</p>
      ) : (
        <ul className="tasks">
          {visibleTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListTask;
