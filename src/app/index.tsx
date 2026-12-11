import MyButton from "@/components/MyButton";
import MyInput from "@/components/MyInput";
import { myStyles } from "@/styles/main";
import { ComponentType, useEffect, useState } from "react";
import { Alert, Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {useRouter} from "expo-router";

const MyInputComponent = MyInput as unknown as ComponentType<{
  title: string;
  placeholder: string;
  isPassword?: boolean;
}>;

export default function HomeScreen() {
  const router = useRouter();

  const handleCard = () => Alert.alert("Card pressed");
  const [showSplash, setShowSplash] = useState(false);
  const handleSignIn = () => {
    router.push("/signin");
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={require("@/assets/images/login-top.png.jpg")}
          style={myStyles.imag}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView>
        <Image
          source={require("@/assets/images/login-top.png.jpg")}
          style={{
            width: "100%",
            height: 220,
            borderBottomLeftRadius: 15,
            borderBottomRightRadius: 15,
          }}
          resizeMode="cover"
        />

        <Text
          style={{
            fontSize: 32,
            fontWeight: "medium",
            color: "#5F54E6",
            marginLeft: 20,
            marginTop: 20,
            marginBottom: 20,
          }}
        >
          Login
        </Text>

        <MyInputComponent title="Username" placeholder="Username" />
        <MyInputComponent
          title="Password"
          placeholder="Password"
          isPassword={true}
        />

        <MyButton title="Sign In" onPress={handleSignIn} />
      </ScrollView>
    </SafeAreaView>
  );
}
