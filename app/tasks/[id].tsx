import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TaskDetailScreen() {
	const { id } = useLocalSearchParams(); // haal dynamic ID uit URL
	const router = useRouter();

	const [task, setTask] = useState(null);

	// Load the selected task
	const loadTask = async () => {
		try {
			const stored = await AsyncStorage.getItem("tasks");
			const tasks = stored ? JSON.parse(stored) : [];

			const found = tasks.find((t) => t.id === id);

			setTask(found || null);
		} catch (error) {
			console.log("Error loading task:", error);
		}
	};

	useEffect(() => {
		loadTask();
	}, []);

	if (!task) {
		return (
			<View style={styles.container}>
				<Text style={styles.error}>Task not found.</Text>
			</View>
		);
	}

	// Toggle completed state
	const toggleCompleted = async () => {
		try {
			const stored = await AsyncStorage.getItem("tasks");
			const tasks = stored ? JSON.parse(stored) : [];

			const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));

			await AsyncStorage.setItem("tasks", JSON.stringify(updated));

			setTask((prev) => ({ ...prev, completed: !prev.completed }));
		} catch (error) {
			console.log("Error updating task:", error);
		}
	};

	// Delete task
	const deleteTask = () => {
		Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
			{ text: "Cancel", style: "cancel" },
			{
				text: "Delete",
				style: "destructive",
				onPress: async () => {
					try {
						const stored = await AsyncStorage.getItem("tasks");
						const tasks = stored ? JSON.parse(stored) : [];

						const filtered = tasks.filter((t) => t.id !== id);

						await AsyncStorage.setItem("tasks", JSON.stringify(filtered));

						router.push("/tasks"); // terug naar lijst
					} catch (error) {
						console.log("Error deleting task:", error);
					}
				},
			},
		]);
	};

	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>{task.title}</Text>

			<View style={[styles.statusBadge, task.completed ? styles.badgeDone : styles.badgeNotDone]}>
				<Text style={styles.statusText}>{task.completed ? "Completed" : "Not Completed"}</Text>
			</View>

			<View style={styles.block}>
				<Text style={styles.label}>Description</Text>
				<Text style={styles.text}>{task.description || "No description provided"}</Text>
			</View>

			<View style={styles.block}>
				<Text style={styles.label}>Due Date</Text>
				<Text style={styles.text}>{task.date || "No date set"}</Text>
			</View>

			<View style={styles.block}>
				<Text style={styles.label}>Time</Text>
				<Text style={styles.text}>{task.time || "No time set"}</Text>
			</View>

			<View style={styles.block}>
				<Text style={styles.label}>Assigned To</Text>
				<Text style={styles.text}>{task.assignedTo || "Not assigned"}</Text>
			</View>

			{/* Toggle completed */}
			<TouchableOpacity style={[styles.actionButton, task.completed ? styles.undoButton : styles.doneButton]} onPress={toggleCompleted}>
				<Text style={styles.actionButtonText}>{task.completed ? "Mark as Not Done" : "Mark as Done"}</Text>
			</TouchableOpacity>

			{/* Delete button */}
			<TouchableOpacity style={styles.deleteButton} onPress={deleteTask}>
				<Text style={styles.deleteButtonText}>Delete Task</Text>
			</TouchableOpacity>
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
		marginBottom: 10,
	},
	statusBadge: {
		alignSelf: "flex-start",
		paddingVertical: 6,
		paddingHorizontal: 12,
		borderRadius: 8,
		marginBottom: 20,
	},
	badgeDone: {
		backgroundColor: "#10b981",
	},
	badgeNotDone: {
		backgroundColor: "#ef4444",
	},
	statusText: {
		color: "white",
		fontWeight: "600",
	},
	block: {
		marginBottom: 20,
		backgroundColor: "#1e293b",
		padding: 16,
		borderRadius: 12,
	},
	label: {
		color: "#94a3b8",
		fontSize: 14,
		marginBottom: 6,
	},
	text: {
		color: "white",
		fontSize: 16,
	},
	actionButton: {
		paddingVertical: 14,
		borderRadius: 8,
		alignItems: "center",
		marginBottom: 16,
	},
	doneButton: {
		backgroundColor: "#10b981",
	},
	undoButton: {
		backgroundColor: "#3b82f6",
	},
	actionButtonText: {
		color: "white",
		fontWeight: "600",
		fontSize: 16,
	},
	deleteButton: {
		backgroundColor: "#ef4444",
		paddingVertical: 14,
		borderRadius: 8,
		alignItems: "center",
		marginBottom: 40,
	},
	deleteButtonText: {
		color: "white",
		fontWeight: "600",
		fontSize: 16,
	},
	error: {
		color: "white",
		textAlign: "center",
		marginTop: 40,
		fontSize: 18,
	},
});
