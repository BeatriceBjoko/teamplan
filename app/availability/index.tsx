import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AvailabilityScreen() {
	const [availability, setAvailability] = useState({
		Monday: true,
		Tuesday: false,
		Wednesday: true,
		Thursday: false,
		Friday: true,
		Saturday: false,
		Sunday: false,
	});

	// Load availability from storage
	useEffect(() => {
		const loadAvailability = async () => {
			try {
				const stored = await AsyncStorage.getItem("availability");
				if (stored) {
					setAvailability(JSON.parse(stored));
				}
			} catch (err) {
				console.log("Error loading availability:", err);
			}
		};

		loadAvailability();
	}, []);

	// Save availability after toggle
	const toggleDay = async (day) => {
		try {
			const updated = {
				...availability,
				[day]: !availability[day],
			};

			setAvailability(updated);

			await AsyncStorage.setItem("availability", JSON.stringify(updated));
		} catch (err) {
			console.log("Error saving availability:", err);
		}
	};

	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Availability</Text>

			{Object.keys(availability).map((day) => (
				<View key={day} style={styles.dayRow}>
					<Text style={styles.dayText}>{day}</Text>

					<TouchableOpacity style={[styles.toggleButton, availability[day] ? styles.available : styles.unavailable]} onPress={() => toggleDay(day)}>
						<Text style={styles.toggleText}>{availability[day] ? "Available" : "Not Available"}</Text>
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
	dayRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#1e293b",
		paddingVertical: 14,
		paddingHorizontal: 16,
		borderRadius: 10,
		marginBottom: 12,
	},
	dayText: {
		color: "white",
		fontSize: 18,
		fontWeight: "500",
	},
	toggleButton: {
		paddingVertical: 8,
		paddingHorizontal: 14,
		borderRadius: 8,
	},
	available: {
		backgroundColor: "#10b981",
	},
	unavailable: {
		backgroundColor: "#ef4444",
	},
	toggleText: {
		color: "white",
		fontWeight: "600",
	},
});
