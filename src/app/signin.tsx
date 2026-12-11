import MyButton from "@/components/MyButton";
import MyInput from "@/components/MyInput";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import {useRouter} from "expo-router";

export default function SignInScreen() {
  const router = useRouter();
  
const handleSignIn = () => {
    router.push("/(tab)/home");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <ScrollView>
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', marginTop: 40 }}>
            Welcome Back
          </Text>
          <Text style={{ fontSize: 16, color: 'gray', marginTop: 10 }}>
            Sign in to continue
          </Text>
          <View style={{ marginTop: 30 }}>
            <MyInput title="Username" placeholder="Enter username" />
            <MyInput title="Password" placeholder="Enter password" isPassword={true} />
          <MyButton title="Login In" onPress={handleSignIn} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}