import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TaskListScreen() {
	const router = useRouter();
	const [tasks, setTasks] = useState([]);

	const loadTasks = async () => {
		try {
			const stored = await AsyncStorage.getItem("tasks");
			const parsed = stored ? JSON.parse(stored) : [];
			setTasks(parsed);
		} catch (error) {
			console.log("Error loading tasks", error);
		}
	};

	// Load tasks each time the screen becomes active
	useFocusEffect(
		useCallback(() => {
			loadTasks();
		}, [])
	);

	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Tasks</Text>

			<TouchableOpacity style={styles.addButton} onPress={() => router.push("/tasks/add")}>
				<Text style={styles.addButtonText}>+ Add Task</Text>
			</TouchableOpacity>

			{tasks.length === 0 && (
				<View style={styles.card}>
					<Text style={styles.cardTitle}>No tasks available</Text>
					<Text style={styles.cardText}>Create your first task</Text>
				</View>
			)}

			{tasks.map((task) => (
				<View key={task.id} style={styles.card}>
					<Text style={styles.cardTitle}>{task.title}</Text>

					{task.description ? <Text style={styles.cardText}>{task.description}</Text> : <Text style={styles.cardTextMuted}>No description</Text>}

					<Text style={styles.cardDate}>
						{task.date || "No date"} · {task.time || "No time"}
					</Text>

					<TouchableOpacity style={styles.detailButton} onPress={() => router.push(`/tasks/${task.id}`)}>
						<Text style={styles.detailButtonText}>View Details</Text>
					</TouchableOpacity>
				</View>
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#0f172a",
		paddingHorizontal: 20,
		paddingTop: 20,
	},
	title: {
		fontSize: 32,
		fontWeight: "bold",
		color: "white",
		marginBottom: 20,
	},
	addButton: {
		backgroundColor: "#0ea5e9",
		paddingVertical: 12,
		borderRadius: 8,
		alignItems: "center",
		marginBottom: 20,
	},
	addButtonText: {
		color: "white",
		fontSize: 16,
		fontWeight: "600",
	},
	card: {
		backgroundColor: "#1e293b",
		padding: 16,
		borderRadius: 12,
		marginBottom: 16,
	},
	cardTitle: {
		color: "white",
		fontSize: 18,
		fontWeight: "600",
	},
	cardText: {
		color: "#cbd5e1",
		marginTop: 4,
	},
	cardTextMuted: {
		color: "#64748b",
		marginTop: 4,
		fontStyle: "italic",
	},
	cardDate: {
		color: "#94a3b8",
		marginTop: 8,
		fontSize: 13,
	},
	detailButton: {
		marginTop: 12,
		backgroundColor: "#334155",
		paddingVertical: 8,
		borderRadius: 8,
		alignItems: "center",
	},
	detailButtonText: {
		color: "white",
		fontWeight: "600",
	},
});
