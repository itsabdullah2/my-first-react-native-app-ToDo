import React from "react";
import { Text, StyleSheet, ScrollView, View } from "react-native";
import TodoIListItem from "./TodoIListItem";
import { Todos } from "../types";

export default function TodoList({
  todos,
  onPress,
  onDelete,
}: {
  todos: Todos[];
  onPress: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        {todos.length ? (
          todos.map((item) => (
            <TodoIListItem
              key={item.id}
              todo={item}
              onPress={() => onPress(item.id)}
              onDelete={() => onDelete(item.id)}
            />
          ))
        ) : (
          <Text style={styles.fallbackText}>No todos available</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    flexDirection: "column",
    gap: 10,
    display: "flex",
    // maxHeight: 400,
  },
  fallbackText: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginTop: 20,
  },
});
