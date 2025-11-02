import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import "./global.css"

export default function App() {
	return (
		<View className="flex-1 items-center justify-center bg-slate-50">
			<View className="bg-white rounded-2xl p-8 shadow-lg">
				<Text className="text-3xl font-bold text-blue-600 mb-2">CurioLoop</Text>
				<Text className="text-gray-600 text-center">
					NativeWind is working! 🎉
				</Text>
			</View>
			<StatusBar style="auto" />
		</View>
	);
}
