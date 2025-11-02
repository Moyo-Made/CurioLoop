import { useEffect } from "react";
import { View, Text, Image } from "react-native";

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
	useEffect(() => {
		const timer = setTimeout(() => {
			onFinish();
		}, 2000);

		return () => clearTimeout(timer);
	}, []);

	return (
		<View className="flex-1 items-center justify-center bg-blue-600">
			{/* Logo will go here */}
			<Text className="text-5xl font-bold text-white mb-4">CurioLoop</Text>

			{/* Tagline */}
			<Text className="text-lg text-blue-100">Your tagline here</Text>
		</View>
	);
}
