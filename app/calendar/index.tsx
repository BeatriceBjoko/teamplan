import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Calendar } from "react-native-calendars";

export default function CalendarScreen() {
	const router = useRouter();
	const [selectedDate, setSelectedDate] = useState("");
	const [tasks, setTasks] = useState([]);
 
	// Load tasks from storage
	const loadTasks = async () => {
		try {
			const stored = await AsyncStorage.getItem("tasks");
			const parsed = stored ? JSON.parse(stored) : [];
			setTasks(parsed);
		} catch (error) {
			console.log("Error loading tasks:", error);
		}
	};

	useFocusEffect(
		useCallback(() => {
			loadTasks();
		}, [])
	);

	// --- BUILD MARKED DATES BASED ON TASKS ---
	const markedDates = {};

	// 1) Group tasks per date
	const tasksByDate = {};
	tasks.forEach((task) => {
		if (!task.date) return;

		if (!tasksByDate[task.date]) tasksByDate[task.date] = [];

		tasksByDate[task.date].push(task);
	});

	// 2) Build dots for each date
	Object.keys(tasksByDate).forEach((date) => {
		const dots = [];

		tasksByDate[date].forEach((task) => {
			if (task.assignedTo?.toLowerCase().includes("admin")) {
				dots.push({ color: "#0ea5e9" }); // Admin = blue
			} else if (task.assignedTo?.toLowerCase().includes("team")) {
				dots.push({ color: "#10b981" }); // Team Member = green
			} else {
				dots.push({ color: "#94a3b8" }); // fallback = gray
			}
		});

		markedDates[date] = {
			dots,
			marked: true,
		};
	});

	// 3) Highlight selected date (without removing dots)
	if (selectedDate) {
		markedDates[selectedDate] = {
			...markedDates[selectedDate],
			selected: true,
			selectedColor: "#0ea5e9",
		};
	}

	// Filter tasks for selected day
	const tasksForSelectedDate = tasks.filter((t) => t.date === selectedDate);

	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Calendar</Text>

			<Calendar
				markingType={"multi-dot"}
				markedDates={markedDates}
				onDayPress={(day) => setSelectedDate(day.dateString)}
				theme={{
					backgroundColor: "#0f172a",
					calendarBackground: "#1e293b",
					dayTextColor: "#e2e8f0",
					monthTextColor: "white",
					arrowColor: "#0ea5e9",
					todayTextColor: "#38bdf8",
					selectedDayBackgroundColor: "#0ea5e9",
				}}
			/>

			<View style={styles.tasksSection}>
				<Text style={styles.sectionTitle}>{selectedDate ? `Tasks for ${selectedDate}` : "Select a day"}</Text>

				{!selectedDate && <Text style={styles.noDateText}>Tap a day to view tasks.</Text>}

				{selectedDate && tasksForSelectedDate.length === 0 && (
					<View style={styles.card}>
						<Text style={styles.cardText}>No tasks for this day.</Text>
					</View>
				)}

				{tasksForSelectedDate.map((task) => (
					<View key={task.id} style={styles.card}>
						<Text style={styles.cardTitle}>{task.title}</Text>
						<Text style={styles.cardText}>
							{task.time ? task.time : "No time"} — {task.assignedTo || "Unassigned"}
						</Text>

						<TouchableOpacity style={styles.detailButton} onPress={() => router.push(`/tasks/${task.id}`)}>
							<Text style={styles.detailButtonText}>View Details</Text>
						</TouchableOpacity>
					</View>
				))}
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#0f172a",
	},
	title: {
		fontSize: 32,
		color: "white",
		fontWeight: "bold",
		marginTop: 20,
		marginLeft: 20,
		marginBottom: 10,
	},
	tasksSection: {
		paddingHorizontal: 20,
		paddingTop: 20,
	},
	sectionTitle: {
		fontSize: 20,
		color: "white",
		marginBottom: 12,
		fontWeight: "600",
	},
	noDateText: {
		color: "#94a3b8",
		fontStyle: "italic",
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
