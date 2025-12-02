import { StyleSheet, View, Text } from "react-native";
import TodoList from "./components/TodoList";
import TodoStatistics from "./components/TodoStatistics";
import TodoInput from "./components/TodoInput";
import { useState, useMemo } from "react";
import { Todos } from "./types";

export default function App() {
  const [todoText, setTodoText] = useState("");
  const [todos, setTodos] = useState<Todos[]>([]);

  // Get Completed, Cancelled, and In Progress Tasks
  const completedTasks =
    useMemo(() => todos.filter?.((todo) => todo.completed).length, [todos]) ||
    0;
  const inProgressTasks =
    useMemo(() => todos.filter?.((todo) => !todo.completed).length, [todos]) ||
    0;

  const addTodo = () => {
    if (todoText.trim() === "") return;

    const newTodo: Todos = {
      id: Date.now(),
      text: todoText.trim(),
      completed: false,
    };

    setTodos((prevTodo) => [newTodo, ...prevTodo]);
    setTodoText("");
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  return (
    <View style={styles.layout}>
      <Text style={styles.header}>Todo App</Text>
      <View style={styles.container}>
        <TodoStatistics
          completedTasks={completedTasks}
          inProgressTasks={inProgressTasks}
        />
        <TodoInput
          todoText={todoText}
          setTodoText={setTodoText}
          addTodo={addTodo}
        />
        <TodoList todos={todos} onPress={toggleTodo} onDelete={deleteTodo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
  container: {
    flex: 1,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    flexDirection: "column",
    gap: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});
