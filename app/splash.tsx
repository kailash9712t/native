import { View } from "react-native";
import Logo from "../assets/Svg/logo.svg";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/user_link");  // or /home or /user_link
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      style={{
        backgroundColor: "black",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Logo width={120} height={120} />
    </View>
  );
}
