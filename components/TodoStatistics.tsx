import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  completedTasks: number;
  inProgressTasks: number;
};

export default function TodoStatistics({
  completedTasks,
  inProgressTasks,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.boxTitle}>Completed Tasks</Text>
        <Text style={styles.value}>{completedTasks ?? 0}</Text>
      </View>
      <View style={styles.box}>
        <Text style={styles.boxTitle}>In Progress Tasks</Text>
        <Text style={styles.value}>{inProgressTasks ?? 0}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  box: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    minHeight: 100,
  },
  boxTitle: {
    fontSize: 13,
  },
  value: {
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 5,
    color: "#00f",
  },
});
