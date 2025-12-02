import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Todos } from "../types";

export default function TodoIListItem({
  todo,
  onPress,
  onDelete,
}: {
  todo: Todos;
  onPress: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <View style={styles.container}>
      <Text
        style={[styles.container, todo.completed && styles.checked]}
        onPress={() => onPress(todo.id)}
      >
        {todo.text}
      </Text>
      <Pressable onPress={() => onDelete(todo.id)} style={styles.deleteBtn}>
        <Text style={{ color: "red" }}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 5,
    backgroundColor: "#f9f9f9",
    paddingBlock: 10,
    paddingInline: 5,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "space-between",
  },
  checked: {
    textDecorationLine: "line-through",
    color: "#999",
    fontStyle: "italic",
  },
  deleteBtn: {
    borderColor: "red",
    borderWidth: 1,
    paddingBlock: 5,
    paddingInline: 10,
    borderRadius: 5,
  },
});
