import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-4xl font-bold text-primary mb-5">Le Dev Absolu</Text>
      <Link href="/onboarding">Get Started</Link>
    </View>
  );
}
