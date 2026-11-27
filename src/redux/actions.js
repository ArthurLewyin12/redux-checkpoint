import { ADD_TASK, EDIT_TASK, TOGGLE_TASK, DELETE_TASK, SET_FILTER } from "./actionTypes";

// Action creators: they only build the action object, the components dispatch it.

// The id is created here and not in the reducer, because the reducer has to stay a pure function
// (Date.now() gives a different value each time it's called)
export const addTask = (description) => ({
  type: ADD_TASK,
  payload: { id: Date.now(), description, isDone: false },
});

export const editTask = (id, description) => ({
  type: EDIT_TASK,
  payload: { id, description },
});

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id,
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id,
});

// filter: "all", "done" or "notDone"
export const setFilter = (filter) => ({
  type: SET_FILTER,
  payload: filter,
});
