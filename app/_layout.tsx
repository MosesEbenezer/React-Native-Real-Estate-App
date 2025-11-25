import { SplashScreen, Stack } from "expo-router";
import "./global.css";
import { useFonts } from "expo-font"
import { useEffect } from "react";

// SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Rubik-ExtraBold": require('../assets/fonts/Rubik-ExtraBold.ttf'),
    "Rubik-Bold": require('../assets/fonts/Rubik-Bold.ttf'),
    "Rubik-SemiBold": require('../assets/fonts/Rubik-SemiBold.ttf'),
    "Rubik-Medium": require('../assets/fonts/Rubik-Medium.ttf'),
    "Rubik-Regular": require('../assets/fonts/Rubik-Regular.ttf'),
    "Rubik-Light": require('../assets/fonts/Rubik-Light.ttf')
  })

  // check if fonts have loaded and them hide the splash screen
  useEffect(() => {
    if(fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded])

  if(!fontsLoaded) return null;

  return <Stack  screenOptions={{ headerShown: false }}/>;
}
