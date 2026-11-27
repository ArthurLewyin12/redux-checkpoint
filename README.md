# Redux Checkpoint - To Do App

This is my Redux checkpoint (Front End Development - Redux). It's a to do app where the tasks and the filter are in a Redux store instead of the state of a component. You can add a task, edit it, mark it as done and filter the list.

## How to run it

```bash
npm install
npm start
```

Then open http://localhost:3000 in the browser.

## What the app does

- **Add a task**: write it in the input at the top and click "Add" (or press Enter). If the input is empty, an error message appears and nothing is added.
- **Mark a task as done**: click the checkbox (or the text). A done task is crossed out.
- **Edit a task**: click the pencil. The text becomes an input with "Save" and "Cancel". Enter saves, Escape cancels. If you empty the input and save, the old text is kept.
- **Filter**: "All", "Not done" or "Done", with the number of tasks in each one
- **Delete a task**: click the bin (I added it, it was not asked)

Each task has an `id`, a `description` and `isDone`, like in the instructions. Three example tasks are there when the app starts.

## Files

- `src/redux/actionTypes.js`: the names of the actions in constants (`ADD_TASK`, `EDIT_TASK`, `TOGGLE_TASK`, `DELETE_TASK`, `SET_FILTER`)
- `src/redux/actions.js`: the action creators. They only return the action object, with a `type` and a `payload`.
- `src/redux/reducer.js`: the reducer, with the initial state (`tasks` and `filter`) and a `switch` on the type of the action
- `src/redux/store.js`: creates the store with `createStore` and connects it to the Redux DevTools extension
- `src/index.js`: wraps `App` in the `Provider` of react-redux, so every component can use the store
- `src/components/AddTask.js`: the form to add a task
- `src/components/ListTask.js`: the filter buttons and the list of tasks
- `src/components/Task.js`: one task, with the checkbox, the edit mode and the buttons

## How Redux is used

- the components read the store with `useSelector` and send actions with `useDispatch`, so I didn't need `connect`, `mapStateToProps` or `mapDispatchToProps`
- the reducer never changes the old state. It always returns a new object, with `...state` and a new array made with `map`, `filter` or the spread operator.
- for an action it doesn't know, the reducer returns the same state (never `undefined`)
- the `id` of a new task is made with `Date.now()` in the action creator and not in the reducer, because a reducer has to be a pure function
- the filter is in the store too, not only the tasks
- the text being typed in `AddTask` and the edit mode of a `Task` stay in a local `useState`, because no other component needs them
- the number of tasks in each filter is calculated from the list at each render, it's not stored in the state

## Design

- the Zilla Slab font for the title and Nunito Sans for the rest (Google Fonts)
- a paper-colored background, a thick line under the title, blue buttons, green checkboxes and red when you hover the bin
- icons from Iconsax (`iconsax-reactjs`): plus, pencil and bin
- on a phone, the edit input takes the whole width and the buttons go under it
