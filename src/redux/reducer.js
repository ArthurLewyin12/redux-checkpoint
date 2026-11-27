import { ADD_TASK, EDIT_TASK, TOGGLE_TASK, DELETE_TASK, SET_FILTER } from "./actionTypes";

// The global state of the app: the list of tasks and the filter that is selected
const initialState = {
  tasks: [
    { id: 1, description: "Read the Redux course again", isDone: true },
    { id: 2, description: "Finish the Redux checkpoint", isDone: false },
    { id: 3, description: "Push the project on GitHub", isDone: false },
  ],
  filter: "all",
};

// The reducer receives the current state and an action, and returns the new state.
// It never changes the old state: it always returns a new object and a new array.
function todoReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TASK:
      return { ...state, tasks: [...state.tasks, action.payload] };

    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, description: action.payload.description } : task
        ),
      };

    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) => (task.id === action.payload ? { ...task, isDone: !task.isDone } : task)),
      };

    case DELETE_TASK:
      return { ...state, tasks: state.tasks.filter((task) => task.id !== action.payload) };

    case SET_FILTER:
      return { ...state, filter: action.payload };

    // for any other action, we give back the same state (never undefined)
    default:
      return state;
  }
}

export default todoReducer;
