import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
	const router = useRouter();

	return (
		<View style={styles.container}>
			<Text style={styles.title}>TeamPlan</Text>
			<Text style={styles.subtitle}>Smart planning for student groups</Text>

			<View style={styles.buttonContainer}>
				<TouchableOpacity style={styles.buttonAdmin} onPress={() => router.push("/home")}>
					<Text style={styles.buttonText}>Continue as Admin</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.buttonMember} onPress={() => router.push("/home")}>
					<Text style={styles.buttonText}>Continue as Team Member</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#020617",
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 24,
	},
	title: {
		fontSize: 36,
		fontWeight: "bold",
		color: "white",
	},
	subtitle: {
		fontSize: 16,
		color: "#cbd5e1",
		marginTop: 8,
		marginBottom: 40,
	},
	buttonContainer: {
		width: "100%",
		gap: 16,
	},
	buttonAdmin: {
		backgroundColor: "#0ea5e9",
		paddingVertical: 14,
		borderRadius: 8,
		alignItems: "center",
	},
	buttonMember: {
		backgroundColor: "#10b981",
		paddingVertical: 14,
		borderRadius: 8,
		alignItems: "center",
	},
	buttonText: {
		color: "white",
		fontSize: 16,
		fontWeight: "600",
	},
});
