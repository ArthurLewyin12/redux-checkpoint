import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Add } from "iconsax-reactjs";
import { addTask } from "../redux/actions";

// Form to add a new task. The text of the input stays in a local state
// (only this component needs it), the new task goes in the Redux store.
function AddTask() {
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim() === "") {
      setError("Write something before adding the task.");
      return;
    }
    dispatch(addTask(description.trim()));
    setDescription("");
  };

  return (
    <form className="add-task" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-task">New task</label>
      <div className="add-row">
        <input
          id="new-task"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (error) setError("");
          }}
          placeholder="What do you have to do?"
          aria-invalid={Boolean(error)}
        />
        <button type="submit" className="button">
          <Add size={20} color="currentColor" variant="Linear" />
          Add
        </button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default AddTask;
