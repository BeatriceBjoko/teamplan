import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const router = useRouter();

export default function HomeScreen() {
	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Home</Text>
			<View style={{ marginBottom: 20 }}>
				<TouchableOpacity style={styles.navButton} onPress={() => router.push("/calendar")}>
					<Text style={styles.navButtonText}>Go to Calendar</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.navButton} onPress={() => router.push("/tasks")}>
					<Text style={styles.navButtonText}>Go to Tasks</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.navButton} onPress={() => router.push("/notes")}>
					<Text style={styles.navButtonText}>Go to Notes</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.navButton} onPress={() => router.push("/profile")}>
					<Text style={styles.navButtonText}>Go to Profile</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.navButton} onPress={() => router.push("/availability")}>
					<Text style={styles.navButtonText}>Go to Availability</Text>
				</TouchableOpacity>
			</View>

			{/* Tasks for Today */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Tasks for Today</Text>
				<View style={styles.card}>
					<Text style={styles.cardText}>No tasks yet</Text>
				</View>
			</View>

			{/* Upcoming Reminders */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Upcoming Reminders</Text>
				<View style={styles.card}>
					<Text style={styles.cardText}>No reminders</Text>
				</View>
			</View>

			{/* Latest Notes */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Latest Notes</Text>
				<View style={styles.card}>
					<Text style={styles.cardText}>No notes added</Text>
				</View>
			</View>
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
	section: {
		marginBottom: 28,
	},
	sectionTitle: {
		fontSize: 20,
		fontWeight: "600",
		color: "#f1f5f9",
		marginBottom: 12,
	},
	card: {
		backgroundColor: "#1e293b",
		padding: 16,
		borderRadius: 12,
	},
	cardText: {
		color: "#cbd5e1",
		fontSize: 14,
	},
	navButton: {
		backgroundColor: "#334155",
		paddingVertical: 12,
		borderRadius: 8,
		marginBottom: 10,
		alignItems: "center",
	},
	navButtonText: {
		color: "white",
		fontSize: 14,
		fontWeight: "500",
	},
});
