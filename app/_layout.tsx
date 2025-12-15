import { Stack } from "expo-router";

export default function RootLayout() {
	return (
		<Stack
			screenOptions={{
				headerStyle: { backgroundColor: "#020617" },
				headerTintColor: "#ffffff",
				headerTitleStyle: { fontSize: 18 },
			}}
		>
			{/* Login screen (root) */}
			<Stack.Screen
				name="index"
				options={{ headerShown: false }} // geen header op login
			/>

			{/* De rest van je schermen krijgen voorlopig default opties.
          Expo Router herkent ze automatisch op basis van de mapstructuur. */}
		</Stack>
	);
}
