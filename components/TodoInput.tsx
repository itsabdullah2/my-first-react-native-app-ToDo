import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  todoText: string;
  setTodoText: React.Dispatch<React.SetStateAction<string>>;
  addTodo: () => void;
};

export default function TodoInput({ todoText, setTodoText, addTodo }: Props) {
  return (
    <View style={{ flexDirection: "column", gap: 10, marginBottom: 20 }}>
      <Text style={{ fontSize: 15, fontWeight: "medium" }}>
        Enter your task:
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter new todo"
          value={todoText}
          onChangeText={setTodoText}
        />
        <Pressable style={styles.button} onPress={addTodo}>
          <Text style={{ color: "#fff" }}>Add Todo</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    paddingBlock: 10,
    paddingInline: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  button: {
    paddingBlock: 10,
    borderRadius: 5,
    backgroundColor: "#00f",
    paddingInline: 15,
  },
});
