import logo from "./logo.svg";
import "./App.css";
import TodoList from "./Components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { TodosContext } from "./contexts/todosContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },

  palette: {
    primary: {
      main: "#dd2c00"
    }
  }
});

const initialTodos = [
  {
    id: uuidv4(),
    tittle: "قراءة كتاب",
    details: "قراء الكتب مفيدة جدا ",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    tittle: "قراءة كتاب",
    details: "قراء الكتب مفيدة جدا ",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    tittle: "قراءة كتاب",
    details: "قراء الكتب مفيدة جدا ",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);
  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#191b1f",
          direction: "rtl",
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
