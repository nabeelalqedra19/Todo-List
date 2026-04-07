import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// Components
import Todo from "./Todo";

// OTHERS
import { v4 as uuidv4 } from "uuid";
import { useState, useContext, useEffect } from "react";
import { TodosContext } from "../contexts/todosContext";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [tittleInput, setTittleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");

  // filteration arrays

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);

  let todosToBeRendered = todos;

  if (displayedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }
  const todosJsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  function changeDisplayType(e) {
    setDisplayedTodosType(e.target.value);
  }

  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      tittle: tittleInput,
      details: "",
      isCompleted: false,
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTittleInput("");
  }
  return (
    <Container maxWidth="sm">
      <Card
        sx={{ minWidth: 275 }}
        style={{ maxHeight: "85vh", overflow: "scroll" }}
      >
        <CardContent>
          <Typography
            gutterBottom
            variant="h2"
            style={{ margin: "0", fontWeight: "bold" }}
          >
            مهامي
          </Typography>
          <Divider />
          {/* FILTER BUTTONS */}
          <ToggleButtonGroup
            value={displayedTodosType}
            onChange={changeDisplayType}
            exclusive
            aria-label="text alignment"
            style={{ marginTop: "30px", direction: "ltr" }}
            color="primary"
          >
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/* FILTER BUTTONS */}
          {/* ALL TODOS */}
          {todosJsx}
          {/* ALL TODOS */}
          {/* INPUT + ADD BUTTUN */}
          <Grid container spacing={2} style={{ marginTop: "20px" }}>
            <Grid size={8}>
              <TextField
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                style={{ width: "100%" }}
                value={tittleInput}
                onChange={(e) => {
                  setTittleInput(e.target.value);
                }}
              />
            </Grid>
            <Grid size={4}>
              <Button
                onClick={() => {
                  handleAddClick();
                }}
                style={{ width: "100%", height: "100%" }}
                variant="contained"
                disabled={tittleInput == 0}
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
          {/* INPUT + ADD BUTTUN */}
        </CardContent>
      </Card>
    </Container>
  );
}
