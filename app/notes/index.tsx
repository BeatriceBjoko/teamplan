import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function NotesScreen() {
	const router = useRouter();

	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Notes</Text>

			<TouchableOpacity style={styles.addButton} onPress={() => router.push("/notes/add")}>
				<Text style={styles.addButtonText}>+ Add Note</Text>
			</TouchableOpacity>

			<View style={styles.card}>
				<Text style={styles.cardTitle}>No notes yet</Text>
				<Text style={styles.cardText}>Write your first note!</Text>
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
});
