import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Link } from "expo-router";
import './global.css';

export default function Index() {
  return (
    <SafeAreaView>
      <View>
        <Text className="text-5xl font-bold ">Edit app/index.tsx to edit this screen.</Text>
        <Link href={"/Login"}>Login</Link>
      </View>
    </SafeAreaView>
  );
}
