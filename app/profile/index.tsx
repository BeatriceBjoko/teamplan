import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
	const router = useRouter();

	return (
		<View style={styles.container}>
			<Text style={styles.title}>My Profile</Text>
			<Image source={{ uri: "https://api.dicebear.com/9.x/fun-emoji/png?seed=Beatrice&size=128" }} style={styles.avatar} /> <Text style={styles.name}>Beatrice</Text>
			<Text style={styles.role}>Role: Admin</Text>
			<View style={styles.buttonContainer}>
				<TouchableOpacity style={styles.button} onPress={() => alert("Edit profile coming soon")}>
					<Text style={styles.buttonText}>Edit Profile</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.button} onPress={() => alert("Role switch coming soon")}>
					<Text style={styles.buttonText}>Change Role</Text>
				</TouchableOpacity>

				<TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={() => router.replace("/")}>
					<Text style={styles.buttonText}>Logout</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#0f172a",
		paddingHorizontal: 20,
		paddingTop: 40,
		alignItems: "center",
	},
	title: {
		color: "white",
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 30,
	},
	avatar: {
		width: 120,
		height: 120,
		borderRadius: 60,
		marginBottom: 20,
	},
	name: {
		color: "white",
		fontSize: 22,
		fontWeight: "600",
	},
	role: {
		color: "#94a3b8",
		fontSize: 16,
		marginBottom: 30,
	},
	buttonContainer: {
		width: "100%",
		gap: 14,
		marginTop: 20,
	},
	button: {
		backgroundColor: "#1e293b",
		paddingVertical: 14,
		borderRadius: 10,
		alignItems: "center",
	},
	logoutButton: {
		backgroundColor: "#ef4444",
	},
	buttonText: {
		color: "white",
		fontSize: 16,
		fontWeight: "600",
	},
});
