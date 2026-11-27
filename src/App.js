import React from "react";
import { useSelector } from "react-redux";
import "./App.css";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  // just to show how many tasks are left in the header
  const left = useSelector((state) => state.tasks.filter((task) => !task.isDone).length);

  return (
    <main className="page">
      <header className="header">
        <h1>To do</h1>
        <p>{left === 0 ? "Nothing left, well done." : `${left} ${left === 1 ? "task" : "tasks"} left`}</p>
      </header>
      <AddTask />
      <ListTask />
    </main>
  );
}

export default App;
