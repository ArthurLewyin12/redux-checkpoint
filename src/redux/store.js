import { createStore } from "redux";
import todoReducer from "./reducer";

// The store keeps the global state. The second argument connects it to the
// Redux DevTools extension of the browser, if it is installed.
const store = createStore(
  todoReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
