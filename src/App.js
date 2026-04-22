import Button from "./components/Button";
import { TodoList } from "./components/todoList";
import { AddTodo } from "./components/add-todo";
import { ThemeSwitcher } from "./components/theme-switcher/index";
import { ThemeProvider } from "./contexts/theme";

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <h1>Тестовый сайт</h1>
        <Button />

        <ThemeSwitcher />

        <AddTodo />
        <TodoList />
      </div>
    </ThemeProvider>
  );
}

export default App;
