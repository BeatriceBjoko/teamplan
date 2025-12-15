import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function AddTaskScreen() {
	const router = useRouter();

	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	// DATE
	const [date, setDate] = useState("");
	const [showDatePicker, setShowDatePicker] = useState(false);

	// TIME
	const [time, setTime] = useState("");
	const [showTimePicker, setShowTimePicker] = useState(false);

	const [assignedTo, setAssignedTo] = useState("");

	// Availability data loaded from AsyncStorage
	const [availability, setAvailability] = useState<any | null>(null);

	// ---- LOAD AVAILABILITY ONCE ----
	useEffect(() => {
		const loadAvailability = async () => {
			try {
				const stored = await AsyncStorage.getItem("availability");
				const parsed = stored ? JSON.parse(stored) : null;
				setAvailability(parsed);
			} catch (error) {
				console.log("Error loading availability:", error);
			}
		};

		loadAvailability();
	}, []);

	// ---- DATE HELPERS ----
	const formatDate = (dateObj: Date) => {
		const year = dateObj.getFullYear();
		const month = (dateObj.getMonth() + 1).toString().padStart(2, "0");
		const day = dateObj.getDate().toString().padStart(2, "0");
		return `${year}-${month}-${day}`;
	};

	const onDateChange = (_event: any, selected?: Date) => {
		setShowDatePicker(false);
		if (selected) {
			const formatted = formatDate(selected);
			setDate(formatted);
		}
	};

	// ---- TIME HELPERS ----
	const formatTime = (timeObj: Date) => {
		const hours = timeObj.getHours().toString().padStart(2, "0");
		const minutes = timeObj.getMinutes().toString().padStart(2, "0");
		return `${hours}:${minutes}`;
	};

	const onTimeChange = (_event: any, selected?: Date) => {
		setShowTimePicker(false);
		if (selected) {
			const formatted = formatTime(selected);
			setTime(formatted);
		}
	};

	const getWeekdayNameFromDate = (dateString: string | null) => {
		if (!dateString) return null;
		const d = new Date(dateString);
		if (isNaN(d.getTime())) return null;
		return WEEKDAY_NAMES[d.getDay()];
	};

	// Find next date (in the future) that matches a weekday name
	const getNextDateForWeekday = (startDateString: string, targetWeekdayName: string) => {
		const start = new Date(startDateString);
		if (isNaN(start.getTime())) return null;

		const targetIndex = WEEKDAY_NAMES.indexOf(targetWeekdayName);
		if (targetIndex === -1) return null;

		const startIndex = start.getDay();
		let diff = (targetIndex - startIndex + 7) % 7;
		if (diff === 0) diff = 7; // volgende week dezelfde dag

		const next = new Date(start);
		next.setDate(start.getDate() + diff);
		return formatDate(next);
	};

	const handleAlternativeDayPress = (weekdayName: string) => {
		if (!date) return;
		const nextDate = getNextDateForWeekday(date, weekdayName);
		if (nextDate) {
			setDate(nextDate);
		}
	};

	// SAVE TASK
	const saveTask = async () => {
		if (!title.trim()) return alert("Task title is required");
		if (!date) return alert("Please select a date");
		if (!time) return alert("Please select a time");

		const newTask = {
			id: Date.now().toString(),
			title,
			description,
			date,
			time,
			assignedTo,
			completed: false,
		};

		try {
			const stored = await AsyncStorage.getItem("tasks");
			const tasks = stored ? JSON.parse(stored) : [];
			await AsyncStorage.setItem("tasks", JSON.stringify([...tasks, newTask]));
			router.push("/tasks");
		} catch (error) {
			console.log("Error saving task:", error);
		}
	};

	// ---- AVAILABILITY LOGIC (UI) ----
	const weekdayName = getWeekdayNameFromDate(date);
	let isAvailable: boolean | null = null;
	let alternativeDays: string[] = [];

	if (availability && weekdayName && availability.hasOwnProperty(weekdayName)) {
		isAvailable = availability[weekdayName];

		// alle andere dagen die wél beschikbaar zijn
		alternativeDays = Object.keys(availability).filter((day) => day !== weekdayName && availability[day] === true);
	}

	const hasEnoughInfoForAvailability = !!date && !!assignedTo && availability !== null && weekdayName !== null;

	const roleLabel = assignedTo || "This member";

	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Add Task</Text>

			{/* TITLE */}
			<Text style={styles.label}>Task Title</Text>
			<TextInput style={styles.input} placeholder="Enter task title" placeholderTextColor="#64748b" value={title} onChangeText={setTitle} />

			{/* DESCRIPTION */}
			<Text style={styles.label}>Description</Text>
			<TextInput style={[styles.input, { height: 80 }]} placeholder="Enter description" placeholderTextColor="#64748b" multiline value={description} onChangeText={setDescription} />

			{/* DATE PICKER */}
			<Text style={styles.label}>Due Date</Text>
			<TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
				<Text style={styles.dateButtonText}>{date ? `Selected: ${date}` : "Select Date"}</Text>
			</TouchableOpacity>

			{showDatePicker && <DateTimePicker mode="date" value={new Date()} onChange={onDateChange} display={Platform.OS === "ios" ? "spinner" : "default"} />}

			{/* TIME PICKER */}
			<Text style={styles.label}>Time</Text>
			<TouchableOpacity style={styles.dateButton} onPress={() => setShowTimePicker(true)}>
				<Text style={styles.dateButtonText}>{time ? `Selected: ${time}` : "Select Time"}</Text>
			</TouchableOpacity>

			{showTimePicker && <DateTimePicker mode="time" value={new Date()} onChange={onTimeChange} display={Platform.OS === "ios" ? "spinner" : "default"} />}

			{/* ASSIGNED TO */}
			<Text style={styles.label}>Assigned To</Text>
			<TextInput style={styles.input} placeholder="Admin / Team Member" placeholderTextColor="#64748b" value={assignedTo} onChangeText={setAssignedTo} />

			{/* AVAILABILITY INFO BOX */}
			{date && (
				<View
					style={[
						styles.availabilityBox,
						isAvailable === false && hasEnoughInfoForAvailability ? styles.availabilityBoxUnavailable : isAvailable === true && hasEnoughInfoForAvailability ? styles.availabilityBoxAvailable : styles.availabilityBoxNeutral,
					]}
				>
					{!availability && <Text style={styles.availabilityText}>No availability data found yet. Set your availability in the Availability screen.</Text>}

					{availability && !weekdayName && <Text style={styles.availabilityText}>Could not read weekday for this date.</Text>}

					{availability && weekdayName && !availability.hasOwnProperty(weekdayName) && <Text style={styles.availabilityText}>No availability set for {weekdayName}.</Text>}

					{availability && weekdayName && availability.hasOwnProperty(weekdayName) && isAvailable === true && (
						<Text style={styles.availabilityText}>
							✅ {roleLabel} is available on {weekdayName}.
						</Text>
					)}

					{availability && weekdayName && availability.hasOwnProperty(weekdayName) && isAvailable === false && (
						<>
							<Text style={styles.availabilityText}>
								⚠️ {roleLabel} is NOT available on {weekdayName}.
							</Text>

							{alternativeDays.length > 0 && (
								<>
									<Text style={[styles.availabilityText, { marginTop: 8 }]}>Suggested alternative days:</Text>
									<View style={styles.alternativeRow}>
										{alternativeDays.map((day) => (
											<TouchableOpacity key={day} style={styles.alternativeChip} onPress={() => handleAlternativeDayPress(day)}>
												<Text style={styles.alternativeChipText}>{day}</Text>
											</TouchableOpacity>
										))}
									</View>
								</>
							)}
						</>
					)}
				</View>
			)}

			{/* SAVE */}
			<TouchableOpacity style={styles.saveButton} onPress={saveTask}>
				<Text style={styles.saveButtonText}>Save Task</Text>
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
		fontSize: 28,
		fontWeight: "bold",
		color: "white",
		marginBottom: 20,
	},
	label: {
		color: "#f1f5f9",
		marginBottom: 6,
		marginTop: 12,
		fontSize: 14,
	},
	input: {
		backgroundColor: "#1e293b",
		padding: 12,
		borderRadius: 8,
		color: "white",
	},
	dateButton: {
		backgroundColor: "#334155",
		padding: 12,
		borderRadius: 8,
	},
	dateButtonText: {
		color: "white",
		fontWeight: "600",
	},
	availabilityBox: {
		marginTop: 16,
		padding: 12,
		borderRadius: 10,
		backgroundColor: "#1e293b",
	},
	availabilityBoxAvailable: {
		borderWidth: 1,
		borderColor: "#10b981",
	},
	availabilityBoxUnavailable: {
		borderWidth: 1,
		borderColor: "#ef4444",
	},
	availabilityBoxNeutral: {
		borderWidth: 1,
		borderColor: "#475569",
	},
	availabilityText: {
		color: "#e2e8f0",
		fontSize: 14,
	},
	alternativeRow: {
		flexDirection: "row",
		flexWrap: "wrap",
		marginTop: 6,
		gap: 8,
	},
	alternativeChip: {
		backgroundColor: "#0f172a",
		borderRadius: 999,
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderWidth: 1,
		borderColor: "#64748b",
	},
	alternativeChipText: {
		color: "#e2e8f0",
		fontSize: 12,
	},
	saveButton: {
		backgroundColor: "#10b981",
		paddingVertical: 14,
		borderRadius: 8,
		alignItems: "center",
		marginTop: 30,
		marginBottom: 40,
	},
	saveButtonText: {
		color: "white",
		fontWeight: "600",
		fontSize: 16,
	},
});
