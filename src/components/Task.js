import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Edit2, Trash } from "iconsax-reactjs";
import { editTask, toggleTask, deleteTask } from "../redux/actions";

// One task of the list. It can be shown normally or in edit mode.
function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);
  const dispatch = useDispatch();

  const startEditing = () => {
    setNewDescription(task.description);
    setIsEditing(true);
  };

  const save = (e) => {
    e.preventDefault();
    // an empty description is not saved, the old one is kept
    if (newDescription.trim() !== "") {
      dispatch(editTask(task.id, newDescription.trim()));
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="task">
        <form className="edit-form" onSubmit={save}>
          <input
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setIsEditing(false)}
            aria-label="Edit the task"
            autoFocus
            onFocus={(e) => e.target.select()}
          />
          <button type="submit" className="button small">
            Save
          </button>
          <button type="button" className="button small secondary" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className={task.isDone ? "task done" : "task"}>
      <label className="task-label">
        <input type="checkbox" checked={task.isDone} onChange={() => dispatch(toggleTask(task.id))} />
        <span className="description">{task.description}</span>
      </label>
      <div className="actions">
        <button className="icon-button" onClick={startEditing} aria-label={`Edit "${task.description}"`}>
          <Edit2 size={18} color="currentColor" variant="Linear" />
        </button>
        <button
          className="icon-button delete"
          onClick={() => dispatch(deleteTask(task.id))}
          aria-label={`Delete "${task.description}"`}
        >
          <Trash size={18} color="currentColor" variant="Linear" />
        </button>
      </div>
    </li>
  );
}

export default Task;
