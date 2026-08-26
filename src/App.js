import Button from "./components/Button";
import ToDoList from "./components/ToDoList";

// This is the main app, which renders the Button and ToDoList components. It serves as the entry point for the application and manages the overall layout and structure of the app.
function App() {
  return (
    <div>
      <Button />
      <ToDoList />
    </div>
  );
}

export default App;
